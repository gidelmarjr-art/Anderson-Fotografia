import type { Metadata } from "next";
import { Cabecalho } from "@/components/layout/cabecalho";
import { Rodape } from "@/components/layout/rodape";
import { MuralProjetos } from "@/components/ui/mural-projetos";
import { projetos, tipos } from "@/lib/projetos";

export const metadata: Metadata = {
  title: "Biblioteca de projetos - Anderson Luciano, Fotógrafo",
  description: "Casamentos, ensaios, eventos e outros trabalhos de Anderson Luciano, com a história e as fotos de cada um.",
};

export default function Biblioteca() {
  return (
    <>
      <Cabecalho pagina="biblioteca" />
      <main className="bb">
        <div className="bb-topo">
          <h1 className="titulo">Biblioteca <em>de projetos.</em></h1>
          <p>Cada trabalho com a sua história e as suas fotos. Escolha um tipo ou entre em um projeto.</p>
        </div>
        <MuralProjetos
          tipos={tipos}
          projetos={projetos.map((p) => ({
            slug: p.slug,
            titulo: p.titulo,
            tipo: p.tipo,
            total: p.fotos.length,
            foco: p.foco,
            fotos: p.fotos.slice(0, 6).map((f, i) => ({ src: i ? f.pequena : f.grande, cor: f.cor })),
          }))}
        />
      </main>
      <Rodape pagina="biblioteca" />
    </>
  );
}
