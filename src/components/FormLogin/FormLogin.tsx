"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { SyntheticEvent, useState } from "react"
import { sessionSchema } from "@/app/schemas/session-schema"
import { toast } from "sonner"
import { login } from "@/services/auth-services"

export default function FormLogin() {

    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const [erroEmail, setErroEmail] = useState("")
    const [erroPassword, setErroPassword] = useState("")

    function limpaCamposErro() {
        setErroEmail("")
        setErroPassword("")
    }

    async function handleSubmit (e: React.SyntheticEvent) {
        e.preventDefault()

        const result = sessionSchema.safeParse({
            email, password
        })

        if (!result.success) {
            limpaCamposErro()

            const erro = result.error.issues[0]
            const campo = erro.path[0]

            if (campo === "email")setErroEmail(erro.message)
            if (campo === "password") setErroPassword(erro.message)

            return
        }

        limpaCamposErro()

        try {
            const {token, user} = await login(result.data)
            localStorage.setItem("token", token)
            setEmail("")
            setPassword("")
            // Guarda o nome para o Header e o Dashboard mostrarem ("Olá, Theo")
            localStorage.setItem("usuario", user.name)
            toast.success("Login Realizado!")
            router.push("/")
            router.refresh()
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Usuário e/ou senha inválidos!")
        }

    }


    return (
        <form onSubmit={handleSubmit} className="w-[80%] rounded-2xl p-5 border-none border max-w-120 m-auto">
            <h1>Entrar</h1>
            <p className="text-muted">Use seu usuário e senha para acessar o sistema..</p>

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

            <button type="submit" className="btn-primary w-full h-12 rounded-lg cursor-pointer hover:brightness-110 transition duration-300 hover:scale-[1.01]">Entrar</button>
            <p className="text-center mt-2 text-muted">Ainda não tem conta? <Link href="/createUser" className="underline">Criar conta</Link></p>
        </form>
    )
}