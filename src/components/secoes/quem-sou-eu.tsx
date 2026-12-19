"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { EditorialCollage, sobe } from "@/components/ui/editorial-collage";
import { linkOrcamento, servicos } from "@/lib/site";

const detalhes = [
  ["No dia", "Duas câmeras, para não perder nenhum momento."],
  ["Meu jeito", "Direção leve, luz natural e fotos espontâneas."],
  ["Depois", "Edição foto por foto e galeria online."],
];

export function QuemSouEu() {
  return (
    <EditorialCollage
      id="sobre"
      chamada="Quem sou eu"
      titulo={["Me chamo", "Anderson Luciano."]}
      fotoPrincipal={{ src: "/imagens/sobre/retrato.webp", alt: "Anderson de terno, à noite, com as luzes da cidade ao fundo", largura: 920, altura: 1150 }}
      fotoExtra={{ src: "/imagens/sobre/sorrindo.webp", alt: "Anderson sorrindo, com uma câmera desenhada no rosto", largura: 544, altura: 680 }}
      fotoMenor={{ src: "/imagens/sobre/camera.webp", alt: "Anderson fotografando com a câmera e o flash diante do rosto", largura: 724, altura: 672 }}
      fundo="/imagens/sobre/fundo.webp"
    >
      <motion.p variants={sobe} className="mt-7 text-balance text-[21px] leading-[1.4] tracking-[-0.01em] lg:text-[23px]">
        Fotógrafo profissional há mais de 8&nbsp;anos, em Brasília e região.
      </motion.p>
      {/* História e detalhes FICTÍCIOS: o Anderson precisa trocar pelos dele. */}
      <motion.div variants={sobe} className="mt-5 max-w-[33em] space-y-4 text-[17.5px] leading-[1.6] text-[#3f3e3b]">
        <p>Comecei fotografando as festas da minha família com uma câmera emprestada. Dali vieram os casamentos, os ensaios e as quadras, onde aprendi a esperar pelo segundo certo.</p>
        <p>Gosto de trabalhar perto das pessoas e sem pressa. Primeiro a gente conversa, depois eu levanto a câmera. É assim que as fotos saem com a cara de quem está nelas.</p>
      </motion.div>
      <motion.dl variants={sobe} className="mt-7 grid max-w-[33em] gap-x-8 gap-y-4 text-[16px] leading-[1.45] sm:grid-cols-3">
        {detalhes.map(([nome, valor]) => (
          <div key={nome}>
            <dt className="font-semibold tracking-[-0.01em]">{nome}</dt>
            <dd className="mt-1 text-[#4c4b48]">{valor}</dd>
          </div>
        ))}
      </motion.dl>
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
