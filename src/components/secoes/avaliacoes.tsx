interface Avaliacao {
  nome: string;
  trabalho: string;
  texto: string;
  /** Foto redonda (um trabalho daquele tipo). Sem ela, aparece a inicial do nome. */
  foto?: string;
  estrelas?: number;
}

/* As duas com estrelas são avaliações reais, publicadas no perfil dele na Banlek. */
const reais: Avaliacao[] = [
  { nome: "Arthur", trabalho: "Avaliação na Banlek", texto: "excelente fotógrafo!", estrelas: 5 },
  { nome: "Alexa Carla", trabalho: "Avaliação na Banlek", texto: "Muito bom!!", estrelas: 5 },
];

/* ESPAÇOS RESERVADOS: trocar nome e texto por depoimentos de clientes de verdade antes de publicar. */
const espaco = (trabalho: string, foto: string, texto: string): Avaliacao => ({ nome: "Nome do cliente", trabalho, foto: `/imagens/trabalhos/${foto}.webp`, texto });
const reservados: Avaliacao[] = [
  espaco("Casamento", "casamento", "Aqui entra a palavra de um casal: como foi o dia e o que sentiram ao ver as fotos pela primeira vez."),
  espaco("Ensaio", "ensaio", "Aqui entra quem tinha vergonha da câmera e conta como foi se soltar durante o ensaio."),
  espaco("Esportes", "esportes", "Aqui entra um atleta, ou a família dele, falando do lance que ficou guardado na foto."),
  espaco("Infantil", "infantil", "Aqui entra uma mãe ou um pai contando como o Anderson lidou com a energia das crianças."),
  espaco("15 anos", "quinze-anos", "Aqui entra a debutante, ou a família, lembrando a festa e as fotos que mais marcaram."),
  espaco("Corporativo", "corporativo", "Aqui entra uma empresa falando de pontualidade, entrega e do resultado das fotos."),
  espaco("Evento", "evento", "Aqui entra quem organizou a festa e recebeu as fotos de cada detalhe dela."),
  espaco("Cerimônia", "cerimonia", "Aqui entra um momento da cerimônia que o casal só descobriu quando viu as fotos."),
  espaco("Ensaio externo", "ensaio-rua", "Aqui entra a experiência de fotografar ao ar livre: o lugar, a luz e a direção."),
  espaco("Campeonato", "esportes", "Aqui entra o organizador de um campeonato contando como foi a cobertura dos jogos."),
];

const fileiras = [
  [reservados[0], reais[0], reservados[1], reservados[2]],
  [reservados[3], reservados[4], reais[1], reservados[5]],
  [reservados[6], reservados[7], reservados[8], reservados[9]],
];
const COPIAS = 4;

/** Três fileiras que deslizam sem fim. Inspirado em testimonials-with-marquee, de scrollxui (21st.dev). */
export function Avaliacoes() {
  return (
    <section id="avaliacoes" className="av">
      <h2 className="titulo">O que dizem <em>sobre as fotos.</em></h2>
      <div className="av-fileiras">
        {fileiras.map((fileira, f) => (
          <div key={f} className="av-fileira">
            {Array.from({ length: COPIAS }, (_, c) => (
              <ul key={c} aria-hidden={c > 0 || undefined}>
                {fileira.map((a) => (
                  <li key={a.nome + a.trabalho}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {a.foto ? <img src={a.foto} alt="" loading="lazy" /> : <span aria-hidden className="av-letra">{a.nome[0]}</span>}
                    <div>
                      <p className="av-nome"><b>{a.nome}</b> {a.trabalho}</p>
                      {a.estrelas && <p className="av-estrelas" role="img" aria-label={`${a.estrelas} de 5 estrelas`}>{"★".repeat(a.estrelas)}</p>}
                      <p>{a.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
