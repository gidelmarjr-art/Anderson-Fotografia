"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Images } from "lucide-react";
import { Simbolo } from "@/components/ui/logo";
import { linkOrcamento, menu, site } from "@/lib/site";

/** Menu fixo: no topo ocupa a largura toda; ao rolar, vira uma barra compacta que acompanha a página. */
export function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [ativo, setAtivo] = useState("");
  const [aberto, setAberto] = useState(false);
  const raiz = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const ler = () => {
      raf = 0;
      setRolou(window.scrollY > 60);
      // Seção que está no meio da tela. O #trabalhos é uma âncora dentro da própria seção.
      const meio = window.innerHeight * 0.45;
      const atual = menu.find(({ href }) => {
        const r = document.querySelector(href)?.closest("section")?.getBoundingClientRect();
        return r && r.top <= meio && r.bottom > meio;
      });
      setAtivo(atual?.href ?? "");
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

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { setAberto(false); botao.current?.focus(); } };
    const fora = (e: PointerEvent) => { if (!raiz.current!.contains(e.target as Node)) setAberto(false); };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fora);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fora);
    };
  }, [aberto]);

  return (
    <header ref={raiz} className="cb" data-rolou={rolou || undefined} data-aberto={aberto || undefined}>
      <div className="cb-barra">
        <a href="#" className="cb-logo" aria-label={`${site.marca}, ${site.profissao}: voltar ao início`}><Simbolo /><span>{site.marca} <small><i>- </i>{site.profissao}</small></span></a>
        <nav id="menu" aria-label="Principal" className="cb-menu">
          {menu.map((m) => (
            <a key={m.href} href={m.href} aria-current={ativo === m.href ? "location" : undefined} onClick={() => setAberto(false)}>{m.texto}</a>
          ))}
          <a href={linkOrcamento} target="_blank" rel="noopener noreferrer" className="cb-so-celular" onClick={() => setAberto(false)}>Fale comigo <ArrowUpRight /></a>
        </nav>
        <div className="cb-acoes">
          <a href={site.galeria} target="_blank" rel="noopener noreferrer" className="cb-btn cb-galeria"><Images /> Acesse sua foto</a>
          <a href={linkOrcamento} target="_blank" rel="noopener noreferrer" className="cb-btn cb-falar">Fale comigo <ArrowUpRight /></a>
          <button ref={botao} type="button" className="cb-abrir" aria-controls="menu" aria-expanded={aberto} aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto((v) => !v)}><i /><i /></button>
        </div>
      </div>
    </header>
  );
}
