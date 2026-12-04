"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";
import { toast } from "sonner";
import { getJogadores } from "@/services/jogadores-service";
import { Jogador } from "@/tipos/jogador";
import { totalDeGols, totalDeTimes } from "@/utils/estatisticas";

export default function Dashboard() {
  const [jogadores, setJogadores] = useState<Jogador[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  // Nome do usuário salvo no login (mesmo hook do Header)
  const usuario = useUsuarioLogado();

  // Quando a página abre, busca os jogadores no back
  useEffect(() => {
    getJogadores()
      .then((lista) => setJogadores(lista))
      .catch((error: Error) => {
        setErro(error.message);
        toast.error(error.message);
      })
      .finally(() => setCarregando(false));
  }, []);

  // "ana.silva" ou "Ana Silva" vira "ANA" no título
  const primeiroNome = usuario.split(/[\s.]/)[0];

  return (
    <main className="container-page flex flex-col gap-8 px-5 py-8 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>{primeiroNome ? `Olá, ${primeiroNome}` : "Olá!"}</h1>
          <p className="mt-1 text-muted">Veja como está o campeonato dos seus jogadores.</p>
        </div>

        <Link href="/jogadores/novo" className="btn btn-primary hover:text-on-green">
          Cadastrar jogador
        </Link>
      </div>

      {/* Estado de carregamento */}
      {carregando && <p className="text-muted">Carregando jogadores...</p>}

      {/* Estado de erro (ex.: back-end desligado ou sem login) */}
      {!carregando && erro && (
        <div className="card">
          <p className="text-error">{erro}</p>
          <p className="mt-2 text-sm text-muted">
            Confira se o back-end está rodando e se você fez <Link href="/login">login</Link>.
          </p>
        </div>
      )}

      {/* Cards com os números */}
      {!carregando && !erro && (
        <div className="grid gap-5 md:grid-cols-3">
          <div className="card">
            <p className="text-sm text-muted">Jogadores cadastrados</p>
            <p className="stat">{jogadores.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-muted">Times</p>
            <p className="stat">{totalDeTimes(jogadores)}</p>
          </div>
          <div className="card">
            <p className="text-sm text-muted">Gols registrados</p>
            <p className="stat">{totalDeGols(jogadores)}</p>
          </div>
        </div>
      )}
    </main>
  );
}
