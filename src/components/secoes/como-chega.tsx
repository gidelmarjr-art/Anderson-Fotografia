"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { ObjetoDaEtapa } from "@/components/ui/isometrico";
import { site } from "@/lib/site";

const etapas = [
  { titulo: "A conversa", texto: "Você me chama no WhatsApp e conta o que imagina: a data, o lugar e quem vai estar na foto." },
  { titulo: "O plano", texto: "Combinamos horário, luz, roupas e os momentos que não podem faltar." },
  { titulo: "O clique", texto: "No dia, eu cuido da direção e da luz. Você só precisa viver o momento." },
  { titulo: "A edição", texto: "Escolho as melhores e trato uma por uma: cor, contraste e acabamento." },
  { titulo: "A entrega", texto: "Suas fotos ficam na minha galeria online. Procure pelo álbum ou tire uma selfie para se encontrar.", link: { texto: "Acesse sua foto", href: site.galeria } },
];

const FOTO = "/imagens/hero/casamento-p.webp";

/**
 * A tela fica parada e a rolagem só troca a etapa: a mesma foto vira ideia, enquadramento,
 * clique, edição e entrega, e o texto muda no mesmo lugar.
 */
export function ComoChega() {
  const [etapa, setEtapa] = useState(0);
  const trilho = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const ler = () => {
      raf = 0;
      if (!trilho.current) return; // a página está sendo trocada
      const r = trilho.current.getBoundingClientRect();
      const andou = -r.top / Math.max(1, r.height - window.innerHeight);
      setEtapa(Math.min(etapas.length - 1, Math.max(0, Math.floor(andou * etapas.length))));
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

  /** Leva a rolagem até o meio da etapa escolhida. */
  const ir = (i: number) => {
    const r = trilho.current!.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + ((i + 0.5) / etapas.length) * (r.height - window.innerHeight) });
  };

  return (
    <section ref={trilho} id="como-funciona" className="cc">
      <div className="cc-tela">
        <h2 className="titulo">Como a foto chega <em>até você.</em></h2>
        <div className="cc-palco" aria-hidden>
          <div className="cc-visor" data-etapa={etapa}>
            <div className="cc-foto" style={{ backgroundImage: `url(${FOTO})` }} />
            <div className="cc-foto cc-pronta" style={{ backgroundImage: `url(${FOTO})` }} />
            <div className="cc-grade"><i /><i /><i /><i /></div>
            <div className="cc-conversa">
              <p>Oi, Anderson! Vou casar e quero você lá.</p>
              <p>Que alegria! Me conta: que dia e onde?</p>
              <p>Em um jardim, com chuva de pétalas.</p>
            </div>
            {etapa === 2 && <span className="cc-flash" />}
            <span className="cc-baixar"><Download />Salvar foto</span>
          </div>
        </div>
        <ol className="cc-textos">
          {etapas.map((e, i) => (
            <li key={e.titulo} data-ativa={i === etapa || undefined} inert={i !== etapa}>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
              {e.link && (
                <a href={e.link.href} target="_blank" rel="noopener noreferrer">{e.link.texto}<ArrowUpRight aria-hidden /></a>
              )}
            </li>
          ))}
        </ol>
        <p className="cc-desce" data-fim={etapa === etapas.length - 1 || undefined}><i aria-hidden />Role para ver as etapas</p>
        <nav aria-label="Etapas" className="cc-passos">
          {etapas.map((e, i) => (
            <button key={e.titulo} type="button" aria-current={i === etapa ? "step" : undefined} data-feita={i <= etapa || undefined} onClick={() => ir(i)}>
              <ObjetoDaEtapa etapa={i} />
              <span>{e.titulo}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
