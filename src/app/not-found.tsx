import Link from "next/link";
import { Cabecalho } from "@/components/layout/cabecalho";

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho pagina="outra" />
      <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <h1 className="titulo">Essa página <em>não existe.</em></h1>
        <p className="mt-6 text-[18px] text-[#3f3e3b]">O endereço mudou ou foi digitado errado.</p>
        <Link href="/biblioteca" className="pj-btn">Ver a biblioteca</Link>
      </main>
    </>
  );
}
