"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { FotoDoProjeto } from "@/lib/projetos";

/**
 * Divide as fotos em fileiras da mesma altura, sem cortar nenhuma, e devolve a largura de cada uma.
 * `alvo` é a soma das proporções (largura / altura) que uma fileira deve ter; abaixo de `minimo`, a
 * fileira fica mais estreita que a tela, para não ficar alta demais.
 */
function fileiras(proporcoes: number[], alvo: number, minimo: number) {
  const linhas: number[][] = [];
  let linha: number[] = [], soma = 0;
  for (const r of proporcoes) {
    if (linha.length && soma + r - alvo > alvo - soma) {
      linhas.push(linha);
      linha = [];
      soma = 0;
    }
    linha.push(r);
    soma += r;
  }
  // Uma sobra pequena ficaria gigante sozinha: vai para a fileira de cima.
  if (linhas.length && soma < alvo * 0.55) linhas.at(-1)!.push(...linha);
  else linhas.push(linha);
  return linhas.flatMap((l) => {
    const total = Math.max(l.reduce((a, b) => a + b, 0), minimo);
    return l.map((r) => `calc((100% - var(--vao) * ${l.length - 1}) * ${(r / total).toFixed(5)} - .1px)`);
  });
}

interface Props {
  titulo: string;
  fotos: FotoDoProjeto[];
  foco: string;
  /** Texto de abertura, ao lado da capa. */
  children: ReactNode;
}

/** Capa, fotos em fileiras e o visor em tela cheia, com setas, teclado e deslize. */
export function GaleriaProjeto({ titulo, fotos, foco, children }: Props) {
  const [aberta, setAberta] = useState<number | null>(null);
  const [capa, ...resto] = fotos;
  const proporcoes = resto.map((f) => f.largura / f.altura);
  const largas = fileiras(proporcoes, 2.9, 1.8);
  const estreitas = fileiras(proporcoes, 1.4, 0.66);
  const alt = (i: number) => `${titulo}, foto ${i + 1} de ${fotos.length}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="pj-topo">
        <div className="pj-texto">{children}</div>
        <button type="button" className="pj-capa" style={{ backgroundColor: capa.cor }} onClick={() => setAberta(0)} aria-label={`Ampliar: ${alt(0)}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={capa.grande} alt="" width={capa.largura} height={capa.altura} fetchPriority="high" style={{ objectPosition: foco }} />
        </button>
      </div>
      <ul className="pj-fotos">
        {resto.map((f, i) => (
          <motion.li
            key={f.grande}
            style={{ "--larga": largas[i], "--estreita": estreitas[i], aspectRatio: `${f.largura}/${f.altura}`, backgroundColor: f.cor } as CSSProperties}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button type="button" onClick={() => setAberta(i + 1)} aria-label={`Ampliar: ${alt(i + 1)}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.pequena} srcSet={`${f.pequena} ${Math.round(f.largura * Math.min(1, 900 / Math.max(f.largura, f.altura)))}w, ${f.grande} ${f.largura}w`} sizes="(max-width:700px) 100vw, 50vw" alt="" width={f.largura} height={f.altura} loading="lazy" />
            </button>
          </motion.li>
        ))}
      </ul>
      {aberta !== null && <Visor fotos={fotos} titulo={titulo} alt={alt} inicio={aberta} fechar={() => setAberta(null)} />}
    </MotionConfig>
  );
}

function Visor({ fotos, titulo, alt, inicio, fechar }: { fotos: FotoDoProjeto[]; titulo: string; alt: (i: number) => string; inicio: number; fechar: () => void }) {
  const caixa = useRef<HTMLDialogElement>(null);
  const tira = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const [vez, setVez] = useState(inicio);
  const n = fotos.length;
  const andar = (d: number) => setVez((v) => (v + d + n) % n);
  const f = fotos[vez];

  // "Layout" para fechar antes de o diálogo sair da página: é isso que devolve o foco à foto.
  useLayoutEffect(() => {
    const d = caixa.current!;
    d.showModal();
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = antes;
      d.close();
    };
  }, []);

  useEffect(() => {
    // Miniatura da vez no centro, e as vizinhas já baixando.
    const t = tira.current!, m = t.children[vez] as HTMLElement;
    t.scrollTo({ left: m.offsetLeft - (t.clientWidth - m.clientWidth) / 2, behavior: "smooth" });
    for (const d of [1, n - 1]) new Image().src = fotos[(vez + d) % n].grande;
  }, [vez, n, fotos]);

  return (
    <dialog
      ref={caixa}
      className="vz"
      aria-label={`Fotos de ${titulo}`}
      onCancel={(e) => { e.preventDefault(); fechar(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") andar(1);
        else if (e.key === "ArrowLeft") andar(-1);
      }}
    >
      <div className="vz-barra">
        <p aria-live="polite">{titulo} <span>{vez + 1} de {n}</span></p>
        <button type="button" onClick={fechar} aria-label="Fechar"><X aria-hidden /></button>
      </div>
      <div
        className="vz-palco"
        onPointerDown={(e) => { toque.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => {
          const t = toque.current;
          toque.current = null;
          if (!t) return;
          const dx = e.clientX - t.x, dy = e.clientY - t.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) andar(dx < 0 ? 1 : -1);
          else if (Math.hypot(dx, dy) < 8 && e.target === e.currentTarget) fechar();
        }}
        onPointerCancel={() => { toque.current = null; }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={f.grande} src={f.grande} alt={alt(vez)} width={f.largura} height={f.altura} draggable={false} />
      </div>
      {n > 1 && (
        <>
          <button type="button" className="vz-seta vz-antes" onClick={() => andar(-1)} aria-label="Foto anterior"><ChevronLeft aria-hidden /></button>
          <button type="button" className="vz-seta vz-depois" onClick={() => andar(1)} aria-label="Próxima foto"><ChevronRight aria-hidden /></button>
        </>
      )}
      <div ref={tira} className="vz-tira">
        {fotos.map((x, i) => (
          <button key={x.pequena} type="button" onClick={() => setVez(i)} aria-label={`Ver foto ${i + 1}`} aria-current={i === vez || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.pequena} alt="" loading="lazy" style={{ backgroundColor: x.cor }} />
          </button>
        ))}
      </div>
    </dialog>
  );
}
