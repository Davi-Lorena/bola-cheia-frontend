import type { ReactNode } from "react"
import { AuthGuard } from "@/components/AuthGuard/AuthGuard"

export default function JogadoresLayout({ children }: { children: ReactNode }) {
    return <AuthGuard>{children}</AuthGuard>
}