import { HeroGaleria, type FotoDaHero } from "@/components/ui/hero-galeria";
import { linkOrcamento } from "@/lib/site";

/*
 * Fotos PROVISÓRIAS, do Unsplash. Para trocar, substitua em public/imagens/hero:
 * nome.webp (1920x1200, vai ao centro) e nome-p.webp (pequena, até 760px de largura).
 */
const foto = (nome: string, dados: Omit<FotoDaHero, "id" | "grande" | "pequena">): FotoDaHero => ({
  id: nome, grande: `/imagens/hero/${nome}.webp`, pequena: `/imagens/hero/${nome}-p.webp`, ...dados,
});

const fotos: FotoDaHero[] = [
  foto("casamento", { categoria: "Casamentos", alt: "Beijo dos noivos sob chuva de pétalas", foco: "50% 40%" }),
  foto("retrato", { categoria: "Ensaios", alt: "Retrato de uma mulher em estúdio", foco: "50% 32%" }),
  foto("evento", { categoria: "Eventos", alt: "Mesa de festa com flores coloridas", foco: "55% 50%" }),
  foto("ensaio", { categoria: "Ensaios", alt: "Casal abraçado na praia", foco: "50% 45%" }),
  foto("corporativo", { categoria: "Corporativo", alt: "Retrato profissional de um homem", foco: "50% 18%" }),
  foto("festa", { categoria: "Eventos", alt: "Chuva de papel picado sobre o público", foco: "60% 50%" }),
];

export function Hero() {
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
