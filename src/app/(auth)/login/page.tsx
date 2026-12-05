import FormLogin from "@/components/FormLogin/FormLogin";
import Logo from "@/components/Logo/Logo";

export default function Login() {
    return (
        <main className="lg:grid lg:grid-cols-2 lg:min-h-screen">
            <section className="relative p-8 overflow-hidden flex flex-col gap-5 lg:min-h-screen lg:justify-between lg:pb-25 lg:px-15">
                <img src="./campo-login.png" alt="Imagem de um campo de futebol" className="absolute inset-0 w-full h-full object-cover -z-10"/>
                <Logo />
                <div className="flex flex-col gap-6">
                <h1 className=" w-full max-w-100 leading-[1.05] [word-spacing:-0.08em] lg:text-6xl">Todos os craques <span className="text-yellow">num só lugar.</span></h1>
                <p className="w-100 invisible md:visible">Cadastre jogadores, acompanhe gols por time e divisão e monte seu ranking de artilheiros.</p>
                </div>
            </section>
            <FormLogin />
        </main>
    )

}