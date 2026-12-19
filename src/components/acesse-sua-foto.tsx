import { ArrowUpRight } from "lucide-react";
import { WorkWall, type FotoDoMural } from "@/components/ui/work-wall";
import { site } from "@/lib/site";

/* Fotos PROVISÓRIAS, do Unsplash. Trocar em public/acesso: ímpares 560x520, pares 420x620. */
const fotos: FotoDoMural[] = Array.from({ length: 16 }, (_, i) => ({
  src: `/acesso/${String(i + 1).padStart(2, "0")}.webp`,
  proporcao: i % 2 ? 420 / 620 : 560 / 520,
}));

export function AcesseSuaFoto() {
  return (
    <section id="acesse-sua-foto" className="as">
      <h2 className="titulo">Acesse <em>a sua foto.</em></h2>
      <WorkWall fotos={fotos} />
      <div className="as-base">
        <p>Todos os álbuns estão na minha galeria. Procure pelo evento ou tire uma selfie para se encontrar.</p>
        <a href={site.galeria} target="_blank" rel="noopener noreferrer" className="as-btn">Acessar minha foto <ArrowUpRight aria-hidden /></a>
      </div>
    </section>
  );
}
