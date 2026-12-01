"use client"

import { useState } from "react"

interface JogadorAvatarProps {
    nome: string
    fotoUrl?: string | null
    className?: string
}

// "Ronaldo" => "RONALDO"
// "Renan Lodi" => "RENAN L."
// se o nome tiver mais de 2 palavras, pega a primeira letra da ultima e abrevia (ex.: Paulo Henrique Ganso => PAULO G.)
function abreviaNome(nome: string) {
    const palavras = nome.trim().split(/\s+/)
    const primeiro = palavras[0].slice(0, 6)

    if (palavras.length === 1) return primeiro.toUpperCase()

    return (primeiro + " " + palavras[palavras.length - 1][0] + ".").toUpperCase()
}

export function JogadorAvatar({ nome, fotoUrl, className = "" }: JogadorAvatarProps) {
    
    const [fotoComErro, setFotoComErro] = useState<string | null>(null)
    const mostrarFoto = Boolean(fotoUrl) && fotoUrl !== fotoComErro

    return (
        <span
            className={`avatar shrink-0 overflow-hidden text-center text-[10px] leading-tight font-bold ${className}`}
            aria-hidden="true"
        >
            {mostrarFoto ? (
                <img
                    src={fotoUrl!}
                    alt=""
                    className="h-full w-full object-cover object-top"
                    onError={() => setFotoComErro(fotoUrl!)}
                />
            ) : (
                <span className="px-1">{abreviaNome(nome)}</span>
            )}
        </span>
    )
}