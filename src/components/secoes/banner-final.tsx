"use client";

import { MotionConfig, motion } from "motion/react";
import { CampoVento } from "@/components/ui/campo-vento";
import { sobe } from "@/components/ui/editorial-collage";

/* Câmera PROVISÓRIA, recortada de uma foto do Unsplash. Trocar em public/imagens/banner/camera.webp (fundo transparente). */
export function BannerFinal() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bf">
        <CampoVento objeto="/imagens/banner/camera.webp" proporcao={1200 / 1015} descricao="Câmera fotográfica pousada na grama, sob um céu azul" className="bf-campo" />
        <motion.h2
          className="titulo bf-frase"
          variants={{ fora: {}, dentro: { transition: { staggerChildren: 0.14 } } }}
          initial="fora"
          whileInView="dentro"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.span variants={sobe}>Fotografando momentos </motion.span>
          <motion.em variants={sobe}>e marcando histórias</motion.em>
        </motion.h2>
      </section>
    </MotionConfig>
  );
}
