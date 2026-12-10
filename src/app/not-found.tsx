import Image from "next/image"
import Link from "next/link"

export default function NotFound() {
    return (
        <main className="relative flex flex-col items-center gap-4 min-h-screen px-4">
            <img
                src="/campo-login.png"
                alt=""
                className="absolute left-1/2 top-1/2 z-[-1] h-[100vw] w-svh max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 object-cover opacity-35 md:inset-0 md:h-full md:w-full md:max-w-full md:translate-x-0 md:translate-y-0 md:rotate-0"
            />
            <h1 className="flex gap-2 text-9xl text-yellow mt-10 max-w-120">
                4
                <Image src="./bola-cheia-icone.svg" alt="Ícone bola cheia" width={100} height={100}/>
                4
            </h1>
            <span className="text-muted max-w-120">ERRO 404</span>
            <h2 className="text-5xl text-center max-w-120">Página não encontrada</h2>
            <p className="text-muted text-center max-w-120">O endereço que você tentou abrir não existe ou foi movido. Volte para o início e continue a partida.</p>
                <Link href="/" className="btn-primary w-full h-12 p-3 rounded-lg cursor-pointer hover:brightness-110 transition duration-300 hover:scale-[1.01] text-center max-w-120">Voltar ao início</Link>                
                <Link href="/jogadores" className="btn-secondary border w-full p-3 h-12 rounded-lg cursor-pointer hover:brightness-110 transition duration-300 hover:scale-[1.01] text-center max-w-120">Ver jogadores</Link>
        </main>
    )
}