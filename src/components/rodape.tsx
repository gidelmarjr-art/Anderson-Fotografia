import { ArrowUp, ArrowUpRight } from "lucide-react";
import { linkOrcamento, menu, servicos, site } from "@/lib/site";

const externo = { target: "_blank", rel: "noopener noreferrer" };

export function Rodape() {
  return (
    <footer className="rp">
      <div className="rp-topo">
        <nav aria-label="Rodapé">
          <h2>O site</h2>
          {menu.map((m) => <a key={m.href} href={m.href}>{m.texto}</a>)}
        </nav>
        <div>
          <h2>O que eu fotografo</h2>
          <p>{servicos.slice(0, -1).join(", ")} e {servicos.at(-1)}.</p>
        </div>
        <div>
          <h2>Fale comigo</h2>
          <a href={linkOrcamento} {...externo}>WhatsApp {site.whatsappVisivel} <ArrowUpRight aria-hidden /></a>
          <a href={site.instagram} {...externo}>{site.instagramVisivel} <ArrowUpRight aria-hidden /></a>
        </div>
        <div>
          <h2>Já é cliente?</h2>
          <a href={site.galeria} {...externo} className="rp-btn">Acesse sua foto <ArrowUpRight aria-hidden /></a>
        </div>
      </div>
      <p className="rp-nome" aria-hidden>Anderson <em>Luciano</em></p>
      <div className="rp-base">
        <p>© 2026 Anderson Luciano Fotografia</p>
        <a href="#">Voltar ao início <ArrowUp aria-hidden /></a>
      </div>
    </footer>
  );
}
