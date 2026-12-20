import { FanGallery, type FotoDoLeque } from "@/components/ui/fan-gallery";

/* Fotos dos trabalhos do Anderson (620x800), em public/imagens/trabalhos. */
const fotos: FotoDoLeque[] = [
  { src: "/imagens/trabalhos/casamento.webp", alt: "Noiva sorrindo, sentada em um sofá branco", titulo: "Casamentos", etiquetas: ["Making of", "Retrato"] },
  { src: "/imagens/trabalhos/infantil.webp", alt: "Bebê de roupa de explorador na piscina de bolinhas", titulo: "Infantil", etiquetas: ["Aniversário", "Brincadeiras"] },
  { src: "/imagens/trabalhos/esportes.webp", alt: "Jogadoras disputando a bola na rede de vôlei", titulo: "Esportes", etiquetas: ["Vôlei", "Ação"] },
  { src: "/imagens/trabalhos/ensaio.webp", alt: "Estudante de Odontologia de jaleco, no estúdio", titulo: "Ensaios", etiquetas: ["Formandos", "Estúdio"] },
  { src: "/imagens/trabalhos/evento.webp", alt: "Mulheres dançando durante um encontro", titulo: "Eventos", etiquetas: ["Encontro", "Dança"] },
  { src: "/imagens/trabalhos/corporativo.webp", alt: "Duas pessoas fantasiadas dançando na pista iluminada", titulo: "Corporativo", etiquetas: ["Confraternização", "Fantasia"] },
  { src: "/imagens/trabalhos/quinze-anos.webp", alt: "Debutante de vestido azul e coroa", titulo: "15 anos", etiquetas: ["Ensaio", "Festa"] },
  { src: "/imagens/trabalhos/ensaio-rua.webp", alt: "Casal diante de uma parede de madeira azul", titulo: "Pré-wedding", etiquetas: ["Ao ar livre", "Cores"] },
  { src: "/imagens/trabalhos/cerimonia.webp", alt: "Noiva assinando a certidão de casamento", titulo: "Casamentos", etiquetas: ["Civil", "Cerimônia"] },
];

export function Trabalhos() {
  return <FanGallery id="trabalhos" titulo={["Últimos", "trabalhos."]} fotos={fotos} />;
}
