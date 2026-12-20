"use client";

import { useEffect, useRef } from "react";

export interface FotoDoMural {
  src: string;
  /** Largura dividida pela altura. */
  proporcao: number;
}

export interface WorkWallProps {
  fotos: FotoDoMural[];
  /** Graus por segundo. */
  velocidade?: number;
}

/** Tamanhos em relação ao raio do cilindro. */
const ALTURA = 0.34;
const VAO = 0.03;
/** Distância do observador ao eixo: quanto menor, maiores as fotos das pontas. */
const RECUO = 0.3;

const limitar = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Mural curvo em 3D: fotos pequenas no meio e grandes nas pontas, com arraste e inércia.
 * Inspirado em work-wall-hero, de Kedhareswer Naidu (21st.dev).
 */
export function WorkWall({ fotos, velocidade = 2.4 }: WorkWallProps) {
  const raiz = useRef<HTMLDivElement>(null);
  const cartoes = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = raiz.current!;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Posição de cada foto ao longo do arco, em radianos.
    let soma = 0;
    const lugar = fotos.map((f, i) => {
      const w = ALTURA * (i % 2 ? 1 : 0.8) * f.proporcao;
      const c = soma + w / 2;
      soma += w + VAO;
      return c;
    });
    const volta = soma;

    let raio = 1, giro = 0, impulso = 0, abre = parado ? 1 : 0;
    let raf = 0, antes = 0;
    let toque: null | { x: number; t: number } = null;

    const medir = () => {
      const L = el.clientWidth;
      const base = L < 1024 ? (L < 640 ? Math.min(1500, el.clientHeight * 9) : 1350) : Math.max(1000, Math.min(L, window.innerHeight * 2));
      const p = base * 0.42;
      raio = p * 1.6;
      el.style.perspective = `${p}px`;
      el.style.setProperty("--r", `${raio}px`);
    };
    const desenhar = () => {
      if (!raiz.current) return; // a página está sendo trocada
      const p = raio / 1.6;
      const e = 1 - (1 - abre) ** 4;
      lugar.forEach((c, i) => {
        let a = (((c - giro) % volta) + volta) % volta;
        if (a > volta / 2) a -= volta;
        const t = a * e;
        const o = limitar((1.5 - Math.abs(a)) / 0.22) * limitar(abre * 4);
        const s = cartoes.current[i]!.style;
        s.visibility = o > 0 ? "visible" : "hidden";
        s.opacity = o.toFixed(3);
        s.transform = `translate3d(${(raio * Math.sin(t)).toFixed(1)}px,0,${(p - raio * (RECUO + Math.cos(t))).toFixed(1)}px) rotateY(${(-t).toFixed(4)}rad)`;
      });
    };
    const quadro = (agora: number) => {
      const dt = Math.min(agora - antes, 64) / 1000;
      antes = agora;
      abre = Math.min(1, abre + dt / 1.7);
      if (!toque) {
        giro += ((velocidade * Math.PI) / 180 + impulso) * dt;
        impulso *= Math.exp(-dt * 2.4);
      }
      desenhar();
      raf = requestAnimationFrame(quadro);
    };

    medir();
    desenhar();
    const ro = new ResizeObserver(() => { medir(); desenhar(); });
    ro.observe(el);
    const io = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(raf);
      // Abre quando o mural entra de verdade na tela; depois só pausa ao sair.
      if (parado || !x.isIntersecting || (!abre && x.intersectionRatio < 0.5)) return;
      antes = performance.now();
      raf = requestAnimationFrame(quadro);
    }, { threshold: [0, 0.5] });
    io.observe(el);

    const pegar = (ev: PointerEvent) => {
      if (ev.button !== 0) return;
      toque = { x: ev.clientX, t: ev.timeStamp };
      impulso = 0;
      el.setPointerCapture(ev.pointerId);
    };
    const arrastar = (ev: PointerEvent) => {
      if (!toque) return;
      // No meio do mural, a foto acompanha o dedo.
      const d = (-(ev.clientX - toque.x) * 1.6 * (1 + RECUO)) / raio;
      giro += d;
      impulso = impulso * 0.6 + (d / Math.max(1, ev.timeStamp - toque.t)) * 400;
      toque = { x: ev.clientX, t: ev.timeStamp };
      if (parado) desenhar();
    };
    const soltar = () => { toque = null; };
    el.addEventListener("pointerdown", pegar);
    el.addEventListener("pointermove", arrastar);
    el.addEventListener("pointerup", soltar);
    el.addEventListener("pointercancel", soltar);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", pegar);
      el.removeEventListener("pointermove", arrastar);
      el.removeEventListener("pointerup", soltar);
      el.removeEventListener("pointercancel", soltar);
    };
  }, [fotos, velocidade]);

  return (
    <div ref={raiz} aria-hidden className="mu">
      {fotos.map((f, i) => {
        const h = ALTURA * (i % 2 ? 1 : 0.8);
        return (
          <div
            key={f.src}
            ref={(n) => { cartoes.current[i] = n; }}
            className="mu-foto"
            style={{ width: `calc(var(--r) * ${(h * f.proporcao).toFixed(4)})`, height: `calc(var(--r) * ${h.toFixed(4)})` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt="" loading="lazy" draggable={false} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt="" loading="lazy" draggable={false} className="mu-reflexo" />
          </div>
        );
      })}
    </div>
  );
}
