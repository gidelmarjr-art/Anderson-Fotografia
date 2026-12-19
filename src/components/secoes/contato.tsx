"use client";

import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { EdgeBlurMarquee } from "@/components/ui/edge-blur-marquee";
import { sobe } from "@/components/ui/editorial-collage";
import { linkOrcamento, site } from "@/lib/site";

/* Fotos PROVISÓRIAS, do Unsplash (640x480). Trocar os arquivos em public/imagens/contato. */
const fotos = Array.from({ length: 12 }, (_, i) => `/imagens/contato/${String(i + 1).padStart(2, "0")}.webp`);

const WhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const Instagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.3" />
    <path d="M17.3 6.7h.01" strokeWidth="2.6" />
  </svg>
);

export function Contato() {
  const canais = [
    { nome: "WhatsApp", valor: site.whatsappVisivel, href: linkOrcamento, Icone: WhatsApp, classe: "ct-cheio" },
    { nome: "Instagram", valor: site.instagramVisivel, href: site.instagram, Icone: Instagram, classe: "" },
  ];
  return (
    <MotionConfig reducedMotion="user">
      <section id="contato" className="ct">
        <EdgeBlurMarquee fotos={fotos} className="ct-fotos" />
        <div aria-hidden className="ct-veu" />
        <motion.div
          className="ct-texto"
          variants={{ fora: {}, dentro: { transition: { staggerChildren: 0.1 } } }}
          initial="fora"
          whileInView="dentro"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 variants={sobe} className="titulo">Vamos fotografar <em>a sua história?</em></motion.h2>
          <motion.p variants={sobe}>Me conte a data, o lugar e a ideia.</motion.p>
          <motion.div variants={sobe} className="ct-canais">
            {canais.map(({ nome, valor, href, Icone, classe }) => (
              <a key={nome} href={href} target="_blank" rel="noopener noreferrer" className={classe}>
                <Icone />
                <span><b>{nome}</b>{valor}</span>
                <ArrowUpRight className="ct-seta" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
