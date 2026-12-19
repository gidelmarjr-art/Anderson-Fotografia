import { ArrowUpRight } from "lucide-react";
import { WorkWall, type FotoDoMural } from "@/components/ui/work-wall";
import { ObjetoDoCaminho } from "@/components/ui/isometrico";
import { site } from "@/lib/site";

/* Fotos PROVISÓRIAS, do Unsplash. Trocar em public/imagens/acesso: ímpares 560x520, pares 420x620. */
const fotos: FotoDoMural[] = Array.from({ length: 16 }, (_, i) => ({
  src: `/imagens/acesso/${String(i + 1).padStart(2, "0")}.webp`,
  proporcao: i % 2 ? 420 / 620 : 560 / 520,
}));

const caminhos = [
  { qual: "evento", titulo: "Pelo evento", texto: "Procure pelo nome ou pela data." },
  { qual: "selfie", titulo: "Por selfie", texto: "A galeria encontra as fotos em que você aparece." },
  { qual: "fotos", titulo: "Escolha as suas", texto: "Veja tudo com calma e fique com as que mais gostar." },
] as const;

export function AcesseSuaFoto() {
  return (
    <section id="acesse-sua-foto" className="as">
      <h2 className="titulo">Acesse <em>a sua foto.</em></h2>
      <p className="as-frase">Fotografei você? As suas fotos esperam na minha galeria online.</p>
      <WorkWall fotos={fotos} />
      <ul className="as-caminhos">
        {caminhos.map((c) => (
          <li key={c.qual}>
            <ObjetoDoCaminho qual={c.qual} />
            <div><h3>{c.titulo}</h3><p>{c.texto}</p></div>
          </li>
        ))}
      </ul>
      <a href={site.galeria} target="_blank" rel="noopener noreferrer" className="as-btn">Acessar minha foto <ArrowUpRight aria-hidden /></a>
    </section>
  );
}
