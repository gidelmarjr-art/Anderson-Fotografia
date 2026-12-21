import { Suspense } from "react";
import { io } from "next/cache";
import { HeroGaleria, type FotoDaHero } from "@/components/ui/hero-galeria";
import { linkOrcamento } from "@/lib/site";
import { sortearFotosDaHero } from "@/lib/rodizio";

function Galeria({ fotos }: { fotos: FotoDaHero[] }) {
  return (
    <HeroGaleria
      linkContato={linkOrcamento}
      titulo={["Revelando emoções", "e guardando memórias"]}
      subtitulo="Anderson Luciano, fotógrafo de casamentos, ensaios e eventos."
      tituloAcessivel="Anderson Luciano, fotógrafo profissional"
      fotos={fotos}
    />
  );
}

/** Sorteia, a cada visita, 6 das 36 fotos do rodízio (src/lib/rodizio.ts). */
async function HeroSorteada() {
  await io();
  return <Galeria fotos={sortearFotosDaHero()} />;
}

export function Hero() {
  return (
    <Suspense fallback={<section className="hv" aria-hidden><div className="hv-palco" /></section>}>
      <HeroSorteada />
    </Suspense>
  );
}
