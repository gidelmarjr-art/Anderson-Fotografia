import { AcesseSuaFoto } from "@/components/secoes/acesse-sua-foto";
import { Avaliacoes } from "@/components/secoes/avaliacoes";
import { BannerFinal } from "@/components/secoes/banner-final";
import { Cabecalho } from "@/components/layout/cabecalho";
import { ChamadaBiblioteca } from "@/components/secoes/chamada-biblioteca";
import { ComoChega } from "@/components/secoes/como-chega";
import { Hero } from "@/components/secoes/hero";
import { Perguntas } from "@/components/secoes/perguntas";
import { QuemSouEu } from "@/components/secoes/quem-sou-eu";
import { Rodape } from "@/components/layout/rodape";
import { Trabalhos } from "@/components/secoes/trabalhos";

export default function Home() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <QuemSouEu />
        <ChamadaBiblioteca />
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
