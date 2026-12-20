"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { EdgeBlurMarquee } from "@/components/ui/edge-blur-marquee";
import { sobe } from "@/components/ui/editorial-collage";
import { ancora, tipos } from "@/lib/projetos";

/* Fotos PROVISÓRIAS, do Unsplash (640x480). Trocar os arquivos em public/imagens/biblioteca. */
const fotos = Array.from({ length: 12 }, (_, i) => `/imagens/biblioteca/${String(i + 1).padStart(2, "0")}.webp`);

/** Entrada da biblioteca na página inicial. */
export function ChamadaBiblioteca() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="biblioteca" className="ch">
        <EdgeBlurMarquee fotos={fotos} className="ch-fotos" />
        <div aria-hidden className="ch-veu" />
        <motion.div
          className="ch-texto"
          variants={{ fora: {}, dentro: { transition: { staggerChildren: 0.1 } } }}
          initial="fora"
          whileInView="dentro"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 variants={sobe} className="titulo">Veja cada projeto <em>por dentro.</em></motion.h2>
          <motion.p variants={sobe}>Uma biblioteca com a história e as fotos de cada trabalho.</motion.p>
          <motion.div variants={sobe}>
            <Link href="/biblioteca" className="ch-btn">Abrir a biblioteca <ArrowRight aria-hidden /></Link>
          </motion.div>
          <motion.ul variants={sobe} aria-label="Ir direto para um tipo de projeto" className="ch-tipos">
            {tipos.map((t) => <li key={t}><Link href={`/biblioteca#${ancora(t)}`}>{t}</Link></li>)}
          </motion.ul>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
