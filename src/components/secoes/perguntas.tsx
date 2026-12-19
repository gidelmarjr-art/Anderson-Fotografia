import { Plus } from "lucide-react";
import { CameraAbre } from "@/components/secoes/camera-abre";
import { linkOrcamento, site } from "@/lib/site";

const perguntas = [
  { p: "Já fui fotografado. Onde estão as minhas fotos?", r: "Na minha galeria online. Procure pelo nome do evento ou pela data, ou tire uma selfie para achar as fotos em que você aparece.", link: { texto: "Acesse sua foto", href: site.galeria } },
  { p: "Que tipo de trabalho você fotografa?", r: "Ensaios, eventos, casamentos, 15 anos, infantil, corporativo e esportes. Se a sua ideia não está na lista, me chame mesmo assim." },
  { p: "Como peço um orçamento?", r: "Pelo WhatsApp. Me diga a data, o lugar, o tipo de evento e quantas horas imagina. Com isso eu já consigo montar uma proposta." },
  { p: "Não sei posar. E agora?", r: "Não precisa saber. Eu oriento durante todo o ensaio, e as melhores fotos costumam sair entre uma pose e outra." },
  { p: "Com quanta antecedência devo reservar?", r: "Quanto antes, melhor, principalmente para casamentos e 15 anos. Me mande a data e eu confirmo se está livre." },
  { p: "Em quanto tempo recebo as fotos?", r: "Depende do tipo de trabalho e da quantidade de fotos. O prazo é combinado com você antes de fechar." },
  { p: "E se chover no dia do ensaio?", r: "Para fotos ao ar livre, combinamos antes um plano B: outro horário, outra data ou um lugar coberto." },
  { p: "Você atende em outras cidades?", r: "Me diga onde vai ser e eu confirmo a disponibilidade e o deslocamento no orçamento." },
];

export function Perguntas() {
  return (
    <section id="perguntas" className="pf">
      <div className="pf-lado">
        <h2 className="titulo">Antes de você <em>perguntar.</em></h2>
        <p>Ficou alguma dúvida? <a href={linkOrcamento} target="_blank" rel="noopener noreferrer">Fale comigo no WhatsApp</a>.</p>
        <CameraAbre />
      </div>
      <div className="pf-lista">
        {perguntas.map(({ p, r, link }, i) => (
          <details key={p} name="perguntas" open={i === 0}>
            <summary>{p}<Plus aria-hidden /></summary>
            <p>{r}{link && <> <a href={link.href} target="_blank" rel="noopener noreferrer">{link.texto}</a></>}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
