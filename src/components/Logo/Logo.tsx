import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-[0.04em] text-text hover:text-text"
    >
        <Image src="./bola-cheia-icone.svg" alt="Ícone Bola Cheia" width={40} height={40}/>
      Bola Cheia
    </Link>
  );
}