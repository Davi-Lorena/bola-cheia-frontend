"use client"

import { useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export function AuthGuard({ children }: { children: ReactNode }) {
    const router = useRouter()
    const [autorizado, setAutorizado] = useState(false)

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            router.replace("/login")
            return
        }

        setAutorizado(true)
    }, [router])

    if (!autorizado) {
        return <p role="status" className="p-8 text-muted">Verificando sessão...</p>
    }

    return children
}