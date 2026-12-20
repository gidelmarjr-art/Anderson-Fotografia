import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Simbolo } from "@/components/ui/logo";
import { enderecoDoMenu, linkOrcamento, menu, servicos, site, type Pagina } from "@/lib/site";

const externo = { target: "_blank", rel: "noopener noreferrer" };

export function Rodape({ pagina = "inicio" }: { pagina?: Pagina }) {
  return (
    <footer className="rp">
      <div className="rp-topo">
        <nav aria-label="Rodapé" className="rp-site">
          <h2>O site</h2>
          {menu.map((m) => <Link key={m.href} href={enderecoDoMenu(m.href, pagina)}>{m.texto}</Link>)}
        </nav>
        <div className="rp-faz">
          <h2>O que eu fotografo</h2>
          <p>{servicos.slice(0, -1).join(", ")} e {servicos.at(-1)}.</p>
        </div>
        <div className="rp-fale">
          <h2>Fale comigo</h2>
          <a href={linkOrcamento} {...externo}><span>WhatsApp <span className="rp-longo">{site.whatsappVisivel}</span></span> <ArrowUpRight aria-hidden /></a>
          <a href={site.instagram} {...externo} aria-label={`Instagram ${site.instagramVisivel}`}><span className="rp-longo">{site.instagramVisivel}</span><span className="rp-curto">Instagram</span> <ArrowUpRight aria-hidden /></a>
        </div>
        <div className="rp-cliente">
          <h2>Já é cliente?</h2>
          <a href={site.galeria} {...externo} className="rp-btn">Acesse sua foto <ArrowUpRight aria-hidden /></a>
        </div>
      </div>
      <p className="rp-nome" aria-hidden><Simbolo /><span>Anderson <em>Luciano</em></span></p>
      <div className="rp-base">
        <p>© 2026 Anderson Luciano<span className="rp-longo"> Fotografia</span></p>
        <a href="#">Voltar ao início <ArrowUp aria-hidden /></a>
      </div>
    </footer>
  );
}
