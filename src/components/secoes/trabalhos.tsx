import { Suspense } from "react";
import { io } from "next/cache";
import { FanGallery, type FotoDoLeque } from "@/components/ui/fan-gallery";
import { sortearTrabalhos, trabalhosPadrao } from "@/lib/rodizio";

const Leque = ({ fotos }: { fotos: FotoDoLeque[] }) => <FanGallery id="trabalhos" titulo={["Últimos", "trabalhos."]} fotos={fotos} />;

/** Sorteia, a cada visita, 9 das 36 fotos do rodízio (src/lib/rodizio.ts). */
async function TrabalhosSorteados() {
  await io();
  return <Leque fotos={sortearTrabalhos()} />;
}

export function Trabalhos() {
  return (
    <Suspense fallback={<Leque fotos={trabalhosPadrao} />}>
      <TrabalhosSorteados />
    </Suspense>
  );
}
