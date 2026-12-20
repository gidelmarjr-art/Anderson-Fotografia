"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

export interface FotoDaHero {
  id: string;
  /** Versão grande (16:10), usada no centro. */
  grande: string;
  /** Versão pequena, usada nas laterais. */
  pequena: string;
  alt: string;
  categoria: string;
  /** Ponto da foto que não pode ser cortado (object-position). */
  foco?: string;
}

export interface HeroGaleriaProps {
  linkContato: string;
  /** Duas linhas: a segunda sai em itálico. */
  titulo: [string, string];
  subtitulo: string;
  /** Quem é e o que faz, para buscadores e leitores de tela. */
  tituloAcessivel: string;
  /** A primeira começa no centro; as outras cinco, nas laterais. */
  fotos: FotoDaHero[];
}

/** Ordem em que a câmera dispara sozinha, para mostrar que as fotos são clicáveis. */
const ROTEIRO = [1, 3, 5, 2, 4];
const GIRO = [-3, 6, -8, 5, -5, 8];

export function HeroGaleria({
  linkContato, titulo, subtitulo, tituloAcessivel, fotos,
}: HeroGaleriaProps) {
  const raiz = useRef<HTMLElement>(null);
  const ocupado = useRef(false);
  const [estado, setEstado] = useState({ ordem: fotos.map((_, i) => i), anterior: null as number | null, tiro: 0 });
  /** Lugar que a câmera vai fotografar sozinha em seguida. */
  const [vez, setVez] = useState<number | null>(null);

  /** Dispara: a foto daquele lugar vai para o centro e a do centro ocupa o lugar dela. */
  const fotografar = useCallback(async (lugar: number, ordem: number[]) => {
    if (ocupado.current) return;
    ocupado.current = true;
    const img = new Image();
    img.src = fotos[ordem[lugar]].grande;
    await img.decode().catch(() => {});
    setEstado((e) => {
      const nova = [...e.ordem];
      [nova[0], nova[lugar]] = [nova[lugar], nova[0]];
      return { ordem: nova, anterior: e.ordem[0], tiro: e.tiro + 1 };
    });
    window.setTimeout(() => { ocupado.current = false; }, 450);
  }, [fotos]);

  // Depois da abertura, a câmera fotografa sozinha uma vez por cada foto e para. Qualquer interação encerra.
  const ordemAtual = useRef(estado.ordem);
  useEffect(() => { ordemAtual.current = estado.ordem; }, [estado.ordem]);
  const automatico = useRef(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    let passo = 0;
    const livre = () => !document.hidden && (raiz.current?.getBoundingClientRect().bottom ?? 0) > window.innerHeight * 0.5;
    const mirar = () => {
      if (!automatico.current || passo >= ROTEIRO.length) return;
      if (!livre()) { t = window.setTimeout(mirar, 1500); return; }
      const lugar = ROTEIRO[passo++];
      setVez(lugar);
      t = window.setTimeout(async () => {
        if (!automatico.current) return;
        if (livre()) await fotografar(lugar, ordemAtual.current);
        setVez(null);
        t = window.setTimeout(mirar, 2800);
      }, 600);
    };
    t = window.setTimeout(mirar, 4600);
    return () => window.clearTimeout(t);
  }, [fotografar]);

  const assumir = () => {
    automatico.current = false;
    setVez(null);
  };

  const atual = fotos[estado.ordem[0]];
  const anterior = estado.anterior === null ? null : fotos[estado.anterior];

  return (
    <section ref={raiz} className="hv">
      <div className="hv-palco">
        <div className="hv-texto">
          <h1>
            <span className="sr-only">{tituloAcessivel}: </span>
            <span className="hv-l1">{titulo[0]} </span>
            <span className="hv-l2">{titulo[1]}</span>
          </h1>
          <p>{subtitulo}</p>
          <div className="hv-botoes">
            <a href={linkContato} target="_blank" rel="noopener noreferrer" className="hv-btn hv-cheio">Pedir orçamento <ArrowRight /></a>
            <a href="#sobre" className="hv-btn hv-claro">Quem fotografa</a>
          </div>
        </div>

        {estado.ordem.slice(1).map((f, i) => {
          const lugar = i + 1;
          return (
            <div key={lugar} className={`hv-foto hv-f${lugar}`} style={{ "--i": i, "--giro": `${GIRO[lugar]}deg` } as CSSProperties}>
              <button
                type="button"
                data-lugar={lugar}
                data-vez={vez === lugar || undefined}
                aria-label={`Ver em destaque: ${fotos[f].alt}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && assumir()}
                onFocus={assumir}
                onClick={() => {
                  assumir();
                  void fotografar(lugar, estado.ordem);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={f} src={fotos[f].pequena} alt="" style={{ objectPosition: fotos[f].foco }} fetchPriority="high" draggable={false} className={estado.tiro ? "hv-revela" : undefined} />
              </button>
            </div>
          );
        })}

        <div className="hv-centro">
          <div className="hv-quadro">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {anterior && <img src={anterior.grande} alt="" />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={atual.id} src={atual.grande} alt={atual.alt} fetchPriority="high" className={estado.tiro ? "hv-revela" : undefined} />
            {estado.tiro > 0 && <span key={estado.tiro} aria-hidden className="hv-flash" />}
          </div>
        </div>

        <a href="#sobre" className="hv-desce"><i aria-hidden />Role para descer</a>
      </div>
    </section>
  );
}
