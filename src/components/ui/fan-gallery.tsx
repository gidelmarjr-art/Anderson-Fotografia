"use client";

import { useEffect, useRef, useState, type PointerEvent as PointerDoReact } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface FotoDoLeque {
  src: string;
  alt: string;
  titulo: string;
  etiquetas: string[];
}

export interface FanGalleryProps {
  id?: string;
  titulo: [string, string];
  fotos: FotoDoLeque[];
}

const PASSO = 15; // graus entre as fotos do leque
const VOLTAS = 1.6; // voltas que cada foto dá na descida
const ATRASO = 0.08; // distância entre uma foto e a próxima na espiral
const RAD = Math.PI / 180;

const LAMINAS = 9; // lâminas do diafragma ao fundo

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const misturar = (a: number, b: number, t: number) => a + (b - a) * t;
const suavizar = (a: number, b: number, v: number) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * As fotos descem em espiral conforme a rolagem e montam um leque, que vira carrossel:
 * dá para arrastar, clicar, usar as setas ou o teclado.
 * Leque inspirado em fan-gallery, de Sajad Entesari (21st.dev).
 */
export function FanGallery({ id, titulo, fotos }: FanGalleryProps) {
  const n = fotos.length;
  const trilho = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const diafragma = useRef<SVGSVGElement>(null);
  const laminas = useRef<SVGPathElement>(null);
  const nome = useRef<HTMLHeadingElement>(null);
  const cartoes = useRef<(HTMLDivElement | null)[]>([]);
  const painel = useRef<HTMLDivElement>(null);
  const [centro, setCentro] = useState(0);
  const [anunciar, setAnunciar] = useState(false);
  /** Tudo que muda a cada quadro fica fora do estado do React. */
  const m = useRef({ pos: 0, alvo: 0, q: 0, largura: 0, montado: false, sobre: false, mexeu: false, arrasto: null as null | { x: number; pos: number; ux: number; ut: number; v: number; andou: boolean } });

  useEffect(() => {
    const el = trilho.current!;
    const base = palco.current!;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let antes = 0;
    let ultimoCentro = 0;
    let proximaTroca = 0;
    let trocas = 0;

    const quadro = (agora: number) => {
      if (!trilho.current) return; // a página está sendo trocada
      const dt = Math.min(agora - antes, 64);
      antes = agora;
      const e = m.current;
      const W = base.clientWidth;
      const H = base.clientHeight;

      // 0 = nada apareceu; 1 = leque montado.
      const curso = el.offsetHeight - H;
      const topo = el.getBoundingClientRect().top;
      const qAlvo = parado || curso < 8 ? 1 : limitar((H * 0.75 - topo) / (H * 0.75 + curso * 0.8));
      e.q += (qAlvo - e.q) * (parado ? 1 : 1 - Math.exp(-dt / 110));
      if (Math.abs(qAlvo - e.q) < 0.0004) e.q = qAlvo;
      const q = e.q;
      e.montado = q > 0.985;
      base.toggleAttribute("data-montado", e.montado);
      painel.current!.inert = !e.montado;

      // Passa sozinho uma volta, até alguém mexer.
      if (e.montado && !parado && !e.mexeu && !e.sobre && trocas < n) {
        if (!proximaTroca) proximaTroca = agora + 2600;
        else if (agora > proximaTroca) { e.alvo += 1; trocas++; proximaTroca = agora + 3000; }
      } else proximaTroca = 0;
      if (!e.arrasto) e.pos += (e.alvo - e.pos) * (parado ? 1 : 1 - Math.exp(-dt / 150));

      const emPe = W < H;
      const cw = Math.min(H * (emPe ? 0.3 : 0.255), W * 0.56, 330);
      const ch = cw * 1.29;
      const R = (cw * 1.17) / (PASSO * RAD);
      e.largura = cw * 1.17;
      base.style.setProperty("--cw", `${cw.toFixed(1)}px`);
      // Em telas altas, o leque desce para o meio do espaço entre o título e a legenda.
      const topoLeque = Math.max(H * 0.29, emPe ? H * 0.51 - ch * 0.62 : 0);
      const centroY = topoLeque + ch / 2 - H / 2;
      const raio = Math.min(W * 0.36, H * 0.5);

      // Ao fundo, o diafragma de uma lente abre enquanto as fotos descem.
      const visivel = 1 - suavizar(0.66, 0.84, q);
      diafragma.current!.style.opacity = visivel.toFixed(3);
      if (visivel > 0) {
        const furo = misturar(46, 330, suavizar(0, 0.8, q));
        const giro = q * 1.5;
        let d = "";
        for (let i = 0; i < LAMINAS; i++) {
          const a = giro + (i / LAMINAS) * 2 * Math.PI;
          const b = a + (2 * Math.PI) / LAMINAS;
          const [x, y] = [Math.cos(a) * furo, Math.sin(a) * furo];
          const [dx, dy] = [Math.cos(b) * furo - x, Math.sin(b) * furo - y];
          // Do vértice do furo, passando pelo vizinho, até a borda da lente.
          const c = dx * dx + dy * dy;
          const meio = x * dx + y * dy;
          const k = (-meio + Math.sqrt(meio * meio - c * (furo * furo - 400 * 400))) / c;
          d += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + dx * k).toFixed(1)} ${(y + dy * k).toFixed(1)}`;
        }
        laminas.current!.setAttribute("d", d);
      }

      // O título surge junto com o leque, sem disputar com a espiral.
      const t = suavizar(0.74, 0.96, q);
      nome.current!.style.opacity = t.toFixed(3);
      nome.current!.style.transform = `translateY(${((1 - t) * 30).toFixed(1)}px)`;

      for (let i = 0; i < n; i++) {
        const c = cartoes.current[i];
        if (!c) continue;
        let d = (((i - e.pos) % n) + n) % n;
        if (d > n / 2) d -= n;
        const ordem = d + (n - 1) / 2; // da esquerda para a direita
        const u = limitar(q * (1 + ATRASO * (n - 1)) - ATRASO * ordem);
        const b = suavizar(0.66, 1, u);

        const ang = d * PASSO * RAD;
        const fx = R * Math.sin(ang);
        const fy = centroY + R * (1 - Math.cos(ang));

        const volta = VOLTAS * 2 * Math.PI * (1 - u);
        const r = raio * (1 - suavizar(0.72, 1, u));
        const x = Math.sin(volta) * r + fx * b;
        const y = misturar(misturar(-0.74 * H, 0.36 * H, u / 0.86), fy, b);
        const z = Math.cos(volta) * r * (1 - b) + (12 - Math.abs(d) * 2) * b;
        const gy = ((volta / RAD) % 360);
        const gz = misturar(-9, d * PASSO, b);

        c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateZ(${gz.toFixed(2)}deg) rotateY(${gy.toFixed(2)}deg) scale(${misturar(emPe ? 0.6 : 0.88, 1, b).toFixed(3)})`;
        const borda = 1 - suavizar(3, 3.7, Math.abs(d));
        // Some perto do topo do palco, para não cobrir a seção de cima.
        const o = suavizar(-0.64 * H, -0.44 * H, y) * misturar(1, borda, b);
        c.style.opacity = o.toFixed(3);
        c.style.visibility = o < 0.01 ? "hidden" : "visible";
      }

      const atual = ((Math.round(e.pos) % n) + n) % n;
      if (atual !== ultimoCentro) { ultimoCentro = atual; setCentro(atual); }
      raf = requestAnimationFrame(quadro);
    };

    const io = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(raf);
      if (x.isIntersecting) { antes = performance.now(); raf = requestAnimationFrame(quadro); }
    }, { rootMargin: "20% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n]);

  const assumir = () => { m.current.mexeu = true; setAnunciar(true); };
  const andar = (passo: number) => { assumir(); m.current.alvo = Math.round(m.current.alvo) + passo; };

  const pegar = (ev: PointerDoReact) => {
    const e = m.current;
    if (!e.montado || ev.button !== 0) return;
    assumir();
    e.arrasto = { x: ev.clientX, pos: e.pos, ux: ev.clientX, ut: ev.timeStamp, v: 0, andou: false };
  };
  const arrastar = (ev: PointerDoReact) => {
    const a = m.current.arrasto;
    if (!a) return;
    const dx = ev.clientX - a.x;
    if (!a.andou && Math.abs(dx) > 5) {
      a.andou = true;
      ev.currentTarget.setPointerCapture(ev.pointerId);
    }
    const dt = Math.max(1, ev.timeStamp - a.ut);
    a.v = a.v * 0.6 + ((ev.clientX - a.ux) / dt) * 0.4;
    a.ux = ev.clientX;
    a.ut = ev.timeStamp;
    if (a.andou) m.current.pos = a.pos - dx / m.current.largura;
  };
  const soltar = (ev: PointerDoReact) => {
    const e = m.current;
    const a = e.arrasto;
    if (!a) return;
    e.arrasto = null;
    if (a.andou) {
      const impulso = ev.timeStamp - a.ut > 90 ? 0 : (a.v * 170) / e.largura;
      e.alvo = Math.round(e.pos - impulso);
      return;
    }
    // Toque simples: a foto escolhida vai para o centro.
    const alvo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest<HTMLElement>("[data-foto]");
    if (!alvo) return;
    let d = (((Number(alvo.dataset.foto) - e.alvo) % n) + n) % n;
    if (d > n / 2) d -= n;
    e.alvo += d;
  };

  const foto = fotos[centro];
  return (
    <section ref={trilho} className="lq" aria-label={titulo.join(" ")}>
      {/* O link do menu cai no ponto em que o leque já está montado. */}
      <span id={id} className="lq-ancora" aria-hidden />
      <div
        ref={palco}
        className="lq-palco"
        onPointerDown={pegar}
        onPointerMove={arrastar}
        onPointerUp={soltar}
        onPointerCancel={() => { const e = m.current; if (e.arrasto) { e.arrasto = null; e.alvo = Math.round(e.pos); } }}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") m.current.sobre = true; }}
        onPointerLeave={() => { m.current.sobre = false; }}
      >
        <svg ref={diafragma} viewBox="-500 -500 1000 1000" className="lq-diafragma" aria-hidden>
          <circle r="400" />
          <circle r="412" />
          <circle r="490" />
          <circle r="446" className="lq-escala" pathLength={360} />
          <path ref={laminas} />
          <path id="lq-volta" d="M0 -462A462 462 0 1 1 -.1 -462" stroke="none" />
          <text><textPath href="#lq-volta" startOffset="3%">Anderson Luciano Fotografia</textPath></text>
          <text><textPath href="#lq-volta" startOffset="53%">Anderson Luciano Fotografia</textPath></text>
        </svg>
        <div className="lq-cena">
          <h2 ref={nome} className="lq-titulo">{titulo[0]} <em>{titulo[1]}</em></h2>
          {fotos.map((f, i) => (
            <div key={f.src} ref={(el) => { cartoes.current[i] = el; }} data-foto={i} className="lq-foto" style={{ opacity: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} width={620} height={800} loading="lazy" draggable={false} />
              {/* O verso repete a foto, para ela aparecer o giro inteiro sem ficar espelhada. */}
              <span aria-hidden className="lq-verso" style={{ backgroundImage: `url(${f.src})` }} />
            </div>
          ))}
        </div>

        <div
          ref={painel}
          className="lq-painel"
          onPointerDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") andar(-1);
            if (e.key === "ArrowRight") andar(1);
          }}
        >
          <button type="button" aria-label="Foto anterior" onClick={() => andar(-1)}><ArrowLeft /></button>
          <div className="lq-legenda" aria-live={anunciar ? "polite" : "off"}>
            <p key={centro}>{foto.titulo}</p>
            <ul>{foto.etiquetas.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <button type="button" aria-label="Próxima foto" className="lq-cheio" onClick={() => andar(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
