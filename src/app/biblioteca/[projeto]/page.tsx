import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Cabecalho } from "@/components/layout/cabecalho";
import { Rodape } from "@/components/layout/rodape";
import { GaleriaProjeto } from "@/components/ui/galeria-projeto";
import { projetos } from "@/lib/projetos";
import { linkWhatsApp } from "@/lib/site";

type Props = PageProps<"/biblioteca/[projeto]">;

export const generateStaticParams = () => projetos.map((p) => ({ projeto: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projeto: slug } = await params;
  const p = projetos.find((x) => x.slug === slug);
  return p ? { title: `${p.titulo} - Anderson Luciano, Fotógrafo`, description: p.texto[0] } : {};
}

export default async function PaginaDoProjeto({ params }: Props) {
  const { projeto: slug } = await params;
  const i = projetos.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projetos[i];
  const proximo = projetos[(i + 1) % projetos.length];

  return (
    <>
      <Cabecalho pagina="biblioteca" />
      <main className="pj">
        <GaleriaProjeto titulo={p.titulo} fotos={p.fotos} foco={p.foco}>
          <Link href="/biblioteca" className="pj-volta"><ArrowLeft aria-hidden /> Biblioteca</Link>
          <h1 className="titulo">{p.titulo}</h1>
          {p.texto.map((t) => <p key={t}>{t}</p>)}
          <dl>
            {[["Tipo", p.tipo], ...p.detalhes].map(([nome, valor]) => (
              <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>
            ))}
          </dl>
        </GaleriaProjeto>
        <div className="pj-fim">
          <div>
            <h2 className="titulo">Quer fotos <em>assim?</em></h2>
            <a href={linkWhatsApp(`Oi, Anderson! Vi o projeto "${p.titulo}" no site e quero algo assim.`)} target="_blank" rel="noopener noreferrer" className="pj-btn">Falar no WhatsApp <ArrowUpRight aria-hidden /></a>
          </div>
          {proximo !== p && (
            <Link href={`/biblioteca/${proximo.slug}`} className="pj-proximo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={proximo.fotos[0].pequena} alt="" loading="lazy" style={{ objectPosition: proximo.foco, backgroundColor: proximo.fotos[0].cor }} />
              <span>Próximo projeto <b>{proximo.titulo}</b></span>
              <ArrowRight aria-hidden />
            </Link>
          )}
        </div>
      </main>
      <Rodape pagina="biblioteca" />
    </>
  );
}
