import { CreateUserDTO } from "@/tipos/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function createUser({name, email, password}: CreateUserDTO): Promise<void> {
    const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({name, email, password})
    })

    if (!res.ok) {
    const erro = await res.json().catch(() => null)
    throw new Error(erro?.message ?? "Erro ao criar usuário(a)!")
}
}