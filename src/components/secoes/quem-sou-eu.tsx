"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { EditorialCollage, sobe } from "@/components/ui/editorial-collage";
import { linkOrcamento, servicos } from "@/lib/site";

export function QuemSouEu() {
  return (
    <EditorialCollage
      id="sobre"
      chamada="Quem sou eu"
      titulo={["Me chamo", "Anderson Luciano."]}
      fotoPrincipal={{ src: "/imagens/sobre/retrato.webp", alt: "Anderson de terno, à noite, com as luzes da cidade ao fundo", largura: 920, altura: 1150 }}
      fotoExtra={{ src: "/imagens/sobre/jaqueta.webp", alt: "Anderson sorrindo, de jaqueta jeans, diante de um fundo verde", largura: 512, altura: 640 }}
      fotoMenor={{ src: "/imagens/sobre/camera.webp", alt: "Anderson fotografando com a câmera e o flash diante do rosto", largura: 724, altura: 672 }}
      fundo="/imagens/sobre/fundo.webp"
    >
      <motion.p variants={sobe} className="mt-7 text-balance text-[21px] leading-[1.4] tracking-[-0.01em] lg:text-[23px]">
        Fotógrafo profissional há 11&nbsp;anos, em Brasília e região.
      </motion.p>
      <motion.div variants={sobe} className="mt-5 max-w-[33em] space-y-4 text-[17.5px] leading-[1.6] text-[#3f3e3b]">
        <p>Comecei comprando minha primeira câmera, enquanto trabalhava como professor em escola integral. Lá eu registrava os eventos, até que me elogiaram tanto que começaram a perguntar por que eu não trabalhava com isso também.</p>
        <p>E, desde lá, aqui estou.</p>
      </motion.div>
      <motion.ul variants={sobe} id="servicos" aria-label="Serviços" className="mt-8 flex max-w-[520px] scroll-mt-40 flex-wrap gap-2">
        {servicos.map((s) => (
          <li key={s} className="rounded-full bg-[#fdfdfc] px-4 py-2 text-[15px] font-medium tracking-[-0.01em] shadow-[inset_0_0_0_1px_#e4e2dc]">
            {s}
          </li>
        ))}
      </motion.ul>
      <motion.div variants={sobe} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href={linkOrcamento} target="_blank" rel="noopener noreferrer" className="group flex h-12 items-center gap-2 rounded-full bg-[#141414] px-6 text-[15.5px] font-medium text-white transition-transform active:scale-[.97]">
          Pedir orçamento
          <ArrowRight className="size-[15px] transition-transform group-hover:translate-x-1" />
        </a>
        <a href="#trabalhos" className="py-3 text-[15.5px] font-medium underline-offset-4 hover:underline">Ver trabalhos</a>
      </motion.div>
    </EditorialCollage>
  );
}
