"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { MotionConfig, motion, useScroll, useTransform, type Variants } from "motion/react";

type Foto = { src: string; alt: string; largura: number; altura: number };

export interface EditorialCollageProps {
  id?: string;
  chamada: string;
  titulo: [string, string];
  children: ReactNode;
  fotoPrincipal: Foto;
  fotoMenor: Foto;
  /** Terceira foto, pequena, no canto esquerdo. */
  fotoExtra?: Foto;
  /** Imagem já desfocada que tinge o fundo. */
  fundo: string;
}

const suave = [0.2, 0.8, 0.2, 1] as const;
const grupo: Variants = { fora: {}, dentro: { transition: { staggerChildren: 0.09 } } };
export const sobe: Variants = {
  fora: { opacity: 0, y: 26 },
  dentro: { opacity: 1, y: 0, transition: { duration: 0.9, ease: suave } },
};

/** Texto com serifa ao lado de duas fotos sobrepostas. Adaptado de hero-04, de felipemenezes098 (21st.dev). */
export function EditorialCollage({ id, chamada, titulo, children, fotoPrincipal, fotoMenor, fotoExtra, fundo }: EditorialCollageProps) {
  const raiz = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: raiz, offset: ["start end", "end start"] });
  const yPrincipal = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const yMenor = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const yExtra = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={raiz} id={id} className="relative isolate overflow-hidden py-24 lg:py-36">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-30 [mask-image:radial-gradient(62%_49%_at_62%_50%,#000,transparent)]"
          style={{ backgroundImage: `url(${fundo})` }}
        />
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <motion.div variants={grupo} initial="fora" whileInView="dentro" viewport={{ once: true, amount: 0.35 }}>
            <motion.p variants={sobe} className="text-[17px] text-[#6f6e6b]">{chamada}</motion.p>
            <h2 className="mt-4 font-heading text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.95] [font-variation-settings:'opsz'_72]">
              <motion.span variants={sobe} className="block font-medium tracking-[-0.06em]">{titulo[0]} </motion.span>
              <motion.span variants={sobe} className="block whitespace-nowrap pr-2 italic tracking-[-0.055em]">{titulo[1]}</motion.span>
            </h2>
            {children}
          </motion.div>

          <div className="relative mx-auto w-full max-w-[540px] pr-[12%] pb-[16%] lg:mr-0">
            <motion.div style={{ y: yPrincipal }}>
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.2, ease: suave }}
                className="overflow-hidden rounded-[20px] shadow-[0_40px_70px_-40px_rgba(40,35,25,.45)]"
              >
                <Image src={fotoPrincipal.src} alt={fotoPrincipal.alt} width={fotoPrincipal.largura} height={fotoPrincipal.altura} unoptimized className="h-auto w-full" />
              </motion.div>
            </motion.div>

            {fotoExtra && (
              <motion.div style={{ y: yExtra }} className="absolute bottom-[4%] -left-[4%] w-[34%] lg:-left-[13%]">
                <motion.div
                  initial={{ opacity: 0, x: -50, y: 40, rotate: -14, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: -5, scale: 1 }}
                  whileHover={{ rotate: 0, scale: 1.06, transition: { duration: 0.5, ease: suave } }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.1, ease: suave, delay: 0.45 }}
                  className="overflow-hidden rounded-2xl border-[6px] border-[#fdfdfc] shadow-[0_30px_50px_-24px_rgba(40,35,25,.5)]"
                >
                  <Image src={fotoExtra.src} alt={fotoExtra.alt} width={fotoExtra.largura} height={fotoExtra.altura} unoptimized className="h-auto w-full" />
                </motion.div>
              </motion.div>
            )}

            <motion.div style={{ y: yMenor }} className="absolute right-0 bottom-0 w-[52%]">
              <motion.div
                initial={{ opacity: 0, x: 70, y: 40, rotate: 14, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 4, scale: 1 }}
                whileHover={{ rotate: 0, scale: 1.04, transition: { duration: 0.5, ease: suave } }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: suave, delay: 0.3 }}
                className="relative overflow-hidden rounded-2xl border-[6px] border-[#fdfdfc] shadow-[0_30px_50px_-24px_rgba(40,35,25,.5)]"
              >
                <Image src={fotoMenor.src} alt={fotoMenor.alt} width={fotoMenor.largura} height={fotoMenor.altura} unoptimized className="h-auto w-full" />
                {/* O flash da câmera dispara uma vez, quando a foto assenta. */}
                <motion.span
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: [0, 0.9, 0] }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, times: [0, 0.18, 1], delay: 1.25 }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_46%_12%,#fff_18%,rgba(255,255,255,.55)_60%,rgba(255,255,255,.2))] motion-reduce:hidden"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
