"use client";

import { useEffect, useRef } from "react";
import { CameraDesmontada } from "@/components/ui/isometrico";

/** A câmera começa desmontada e as peças se encaixam com a rolagem, até a câmera inteira do banner final. */
export function CameraAbre() {
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caixa.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const secao = el.closest("section")!;
    let raf = 0;
    const ler = () => {
      raf = 0;
      const H = window.innerHeight;
      let a: number;
      if (window.innerWidth < 1024) {
        const r = el.getBoundingClientRect();
        a = (r.top + r.height / 2 - H * 0.3) / (H * 0.4);
      } else {
        // Espera a seção ocupar a tela e termina de montar quando o banner já aparece embaixo.
        const r = secao.getBoundingClientRect();
        const fim = H * 0.66;
        a = (r.bottom - fim) / Math.max(1, r.height - fim);
      }
      a = Math.min(1, Math.max(0, a));
      el.style.setProperty("--aberta", (a * a * (3 - 2 * a)).toFixed(3));
    };
    const pedir = () => { raf ||= requestAnimationFrame(ler); };
    ler();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return <div ref={caixa} className="pf-camera"><CameraDesmontada /></div>;
}
