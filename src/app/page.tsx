import { AcesseSuaFoto } from "@/components/acesse-sua-foto";
import { Avaliacoes } from "@/components/avaliacoes";
import { BannerFinal } from "@/components/banner-final";
import { Cabecalho } from "@/components/cabecalho";
import { ComoChega } from "@/components/como-chega";
import { Contato } from "@/components/contato";
import { Hero } from "@/components/hero";
import { Perguntas } from "@/components/perguntas";
import { QuemSouEu } from "@/components/quem-sou-eu";
import { Rodape } from "@/components/rodape";
import { Trabalhos } from "@/components/trabalhos";

export default function Home() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <QuemSouEu />
        <Contato />
        <AcesseSuaFoto />
        <Trabalhos />
        <ComoChega />
        <Avaliacoes />
        <Perguntas />
        <BannerFinal />
      </main>
      <Rodape />
    </>
  );
}
