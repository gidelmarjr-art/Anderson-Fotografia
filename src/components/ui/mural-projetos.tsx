"use client";

import { useState, useSyncExternalStore, type PointerEvent } from "react";
import Link from "next/link";
import { ancora } from "@/lib/projetos";

export interface ProjetoDoMural {
  slug: string;
  titulo: string;
  tipo: string;
  total: number;
  foco: string;
  /** As primeiras fotos: a capa e as que aparecem ao passar o mouse. */
  fotos: { src: string; cor: string }[];
}

const ouvir = (avisar: () => void) => {
  window.addEventListener("hashchange", avisar);
  return () => window.removeEventListener("hashchange", avisar);
};

/** Capas em fileiras desiguais. O filtro fica no endereço, então pode ser enviado como link. */
export function MuralProjetos({ projetos, tipos }: { projetos: ProjetoDoMural[]; tipos: string[] }) {
  const hash = useSyncExternalStore(ouvir, () => window.location.hash.slice(1), () => "");
  const atual = tipos.find((t) => ancora(t) === hash);
  const visiveis = atual ? projetos.filter((p) => p.tipo === atual) : projetos;

  const filtrar = (tipo?: string) => {
    window.history.replaceState(window.history.state, "", tipo ? `#${ancora(tipo)}` : window.location.pathname);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return (
    <>
      <div role="group" aria-label="Filtrar por tipo" className="bb-filtros">
        {[undefined, ...tipos].map((t) => (
          <button key={t ?? "todos"} type="button" aria-pressed={atual === t} onClick={() => filtrar(t)}>{t ?? "Todos"}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{visiveis.length} {visiveis.length === 1 ? "projeto" : "projetos"}</p>
      <ul key={atual ?? "todos"} className="bb-mural">
        {visiveis.map((p, i) => <Capa key={p.slug} projeto={p} urgente={i < 2} />)}
      </ul>
    </>
  );
}

/** Passar o mouse de um lado ao outro folheia as fotos do projeto. */
function Capa({ projeto: p, urgente }: { projeto: ProjetoDoMural; urgente: boolean }) {
  const [vez, setVez] = useState(0);
  const [folheou, setFolheou] = useState(false);

  const folhear = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setFolheou(true);
    setVez(Math.min(p.fotos.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * p.fotos.length))));
  };

  return (
    <li>
      <Link href={`/biblioteca/${p.slug}`} onPointerMove={folhear} onPointerLeave={() => setVez(0)}>
        <div className="bb-capa" style={{ backgroundColor: p.fotos[0].cor }}>
          {(folheou ? p.fotos : p.fotos.slice(0, 1)).map((f, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f.src} src={f.src} alt="" loading={urgente || i ? "eager" : "lazy"} data-vez={i === vez || undefined} style={i ? undefined : { objectPosition: p.foco }} />
          ))}
          <span aria-hidden className="bb-marcas">{p.fotos.map((f, i) => <i key={f.src} data-vez={i === vez || undefined} />)}</span>
        </div>
        <h2>{p.titulo}</h2>
        <p>{p.tipo}, {p.total} {p.total === 1 ? "foto" : "fotos"}</p>
      </Link>
    </li>
  );
}
