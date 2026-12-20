import { HeroGaleria, type FotoDaHero } from "@/components/ui/hero-galeria";
import { linkOrcamento } from "@/lib/site";

/*
 * Fotos dos trabalhos do Anderson, em public/imagens/hero:
 * nome.webp (1920x1200, vai ao centro) e nome-p.webp (pequena, até 760px de largura).
 */
const foto = (nome: string, dados: Omit<FotoDaHero, "id" | "grande" | "pequena">): FotoDaHero => ({
  id: nome, grande: `/imagens/hero/${nome}.webp`, pequena: `/imagens/hero/${nome}-p.webp`, ...dados,
});

const fotos: FotoDaHero[] = [
  foto("casamento", { categoria: "Casamentos", alt: "Noiva colocando a aliança no noivo diante do altar", foco: "60% 45%" }),
  foto("ensaio", { categoria: "Pré-wedding", alt: "Casal se beijando na janela de uma casa de madeira amarela", foco: "50% 50%" }),
  foto("show", { categoria: "Shows", alt: "Cantora de roxo no palco, diante de flores iluminadas", foco: "50% 50%" }),
  foto("gestante", { categoria: "Gestante", alt: "Casal abraçado dentro do lago, ao pôr do sol", foco: "45% 50%" }),
  foto("bodas", { categoria: "Bodas", alt: "Casal comemorando 25 anos de casados diante do telão", foco: "50% 45%" }),
  foto("quinze", { categoria: "15 anos", alt: "Debutante cortando o bolo sob chuva de papel prateado", foco: "55% 50%" }),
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
