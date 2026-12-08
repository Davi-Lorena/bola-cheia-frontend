"use client"

import { useRouter } from "next/navigation"
import { SyntheticEvent, useState } from "react"
import { createUserSchema } from "@/app/schemas/create-user-schema"
import { toast } from "sonner"
import { createUser } from "@/services/auth-services"

export default function FormCreateUser() {

    const router = useRouter()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confPassword, setConfPassword] = useState("")

    const [erroName, setErroName] = useState("")
    const [erroEmail, setErroEmail] = useState("")
    const [erroPassword, setErroPassword] = useState("")
    const [erroConfPassword, setErroConfPassword] = useState("")

    function limpaCamposErro() {
        setErroName("")
        setErroEmail("")
        setErroPassword("")
        setErroConfPassword("")
    }

    function limpaCampos() {
        setName("")
        setEmail("")
        setPassword("")
        setConfPassword("")
    }

    async function handleSubmit (e: SyntheticEvent) {
        e.preventDefault()

        const result = createUserSchema.safeParse({
            name, email, password, confPassword
        })

        if (!result.success) {
            limpaCamposErro()

            const erro = result.error.issues[0]
            const campo = erro.path[0]

            if (campo === "name") setErroName(erro.message)
            if (campo === "email") setErroEmail(erro.message)
            if (campo === "password") setErroPassword(erro.message)
            if (campo === "confPassword") setErroConfPassword(erro.message)

            return
        }

        limpaCamposErro()

        try {
            await createUser(result.data)
            limpaCampos()
            toast.success("Usuário criado com sucesso!")
            router.push("/login")
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao criar usuário(a)!")
        }


    }


    return (
        <form onSubmit={handleSubmit} className="w-[80%] rounded-2xl bg-surface my-7 p-5 border-[#25382c] border max-w-120">
            <h1>Criar Conta</h1>
            <p className="text-muted">Preencha todos os campos para se cadastrar.</p>

            {/* Usuário */}
            <div className="flex flex-col my-6">
                <label htmlFor="name" className="label">Usuário</label>
                <input type="text" name="name" id="name" className="input" placeholder="Nome de Usuario" aria-label="Nome de Usuario" onChange={(e) => {setName(e.target.value); setErroName("")}} aria-invalid={Boolean(erroName)} value={name}/>
                {erroName && <p className="field-error">{erroName}</p>}
            </div>

            {/* E-mail */}
            <div className="flex flex-col my-6">
                <label htmlFor="email" className="label">E-mail</label>
                <input type="email" name="email" id="email" className="input" placeholder="E-mail" aria-label="E-mail"onChange={(e) => {setEmail(e.target.value); setErroEmail("")}} aria-invalid={Boolean(erroEmail)} value={email}/>
                {erroEmail && <p className="field-error">{erroEmail}</p>}
            </div>

            {/* Senha */}
            <div className="flex flex-col my-6">
                <label htmlFor="password" className="label">Senha</label>
                <input type="password" name="password" id="password" className="input" placeholder="Senha" aria-label="Senha"onChange={(e) => {setPassword(e.target.value); setErroPassword("")}} aria-invalid={Boolean(erroPassword)} value={password}/>
                {erroPassword && <p className="field-error">{erroPassword}</p>}
            </div>

            <div className="flex flex-col my-6">
                <label htmlFor="confPassword" className="label">Confirmação de senha</label>
                <input type="password" name="confPassword" id="confPassword" className="input" placeholder="Confirmar senha" aria-label="Confirmar senha"onChange={(e) => {setConfPassword(e.target.value); setErroConfPassword("")}} aria-invalid={Boolean(erroConfPassword)} value={confPassword}/>
                {erroConfPassword && <p className="field-error">{erroConfPassword}</p>}
            </div>

            <button type="submit" className="btn-primary w-full h-12 rounded-lg cursor-pointer hover:brightness-110 transition duration-300 hover:scale-[1.01]">Cadastrar</button>
        </form>
    )
}