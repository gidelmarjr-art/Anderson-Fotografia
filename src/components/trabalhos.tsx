import { FanGallery, type FotoDoLeque } from "@/components/ui/fan-gallery";

/* Fotos PROVISÓRIAS, do Unsplash (620x800). Trocar os arquivos em public/galeria pelos trabalhos do Anderson. */
const fotos: FotoDoLeque[] = [
  { src: "/galeria/casamento.webp", alt: "Noivos caminhando ao entardecer", titulo: "Casamentos", etiquetas: ["Externas", "Fim de tarde"] },
  { src: "/galeria/infantil.webp", alt: "Menina sorrindo com o rosto pintado", titulo: "Infantil", etiquetas: ["Ao ar livre", "Espontâneas"] },
  { src: "/galeria/esportes.webp", alt: "Pelotão de ciclistas em prova de rua", titulo: "Esportes", etiquetas: ["Provas", "Ação"] },
  { src: "/galeria/ensaio.webp", alt: "Retrato de uma mulher ruiva", titulo: "Ensaios", etiquetas: ["Retrato", "Luz natural"] },
  { src: "/galeria/evento.webp", alt: "Pista de dança com luzes rosas", titulo: "Eventos", etiquetas: ["Festa", "Pista"] },
  { src: "/galeria/corporativo.webp", alt: "Apresentação para uma equipe no escritório", titulo: "Corporativo", etiquetas: ["Palestras", "Equipes"] },
  { src: "/galeria/quinze-anos.webp", alt: "Sapatos brilhantes de festa", titulo: "15 anos", etiquetas: ["Detalhes", "Making of"] },
  { src: "/galeria/ensaio-rua.webp", alt: "Jovem rindo diante de uma parede azul", titulo: "Ensaios", etiquetas: ["Na rua", "Cores"] },
  { src: "/galeria/cerimonia.webp", alt: "Arranjos de flores no corredor da cerimônia", titulo: "Casamentos", etiquetas: ["Cerimônia", "Decoração"] },
];

export function Trabalhos() {
  return <FanGallery id="trabalhos" titulo={["Últimos", "trabalhos."]} fotos={fotos} />;
}
