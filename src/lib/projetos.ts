import medidas from "./projetos-fotos.json";

/*
 * Os projetos da biblioteca, na ordem em que aparecem.
 *
 * Para incluir um: 1) crie materiais/projetos/<slug>/ e ponha as fotos lá; 2) rode npm run fotos;
 * 3) escreva os dados dele aqui. A primeira foto da pasta é a capa.
 *
 * Fotos (Unsplash), títulos e textos PROVISÓRIOS. "Local", "Data" e "Cobertura" são espaços reservados.
 */
interface Dados {
  slug: string;
  titulo: string;
  /** Vira o filtro da biblioteca. */
  tipo: string;
  texto: string[];
  /** Quantas linhas quiser: local, data, duração, equipe... */
  detalhes: [nome: string, valor: string][];
  /** Ponto da capa que não pode ser cortado. Padrão: "50% 35%". */
  foco?: string;
}

const dados: Dados[] = [
  {
    slug: "casamento-ao-ar-livre",
    titulo: "Casamento ao ar livre",
    tipo: "Casamentos",
    texto: ["Da decoração ainda vazia até a chuva de pétalas na saída. Aqui entra a história do casal: como se conheceram, por que escolheram o lugar e o que marcou o dia."],
    detalhes: [["Local", "Nome do lugar, cidade"], ["Data", "Mês e ano"], ["Cobertura", "Cerimônia, festa e fotos do casal"]],
    foco: "50% 38%",
  },
  {
    slug: "retratos-em-estudio",
    titulo: "Retratos em estúdio",
    tipo: "Ensaios",
    texto: ["Fundo liso, luz controlada e atenção toda no rosto. Aqui entra o objetivo do ensaio e como foi dirigir cada pessoa."],
    detalhes: [["Local", "Nome do estúdio"], ["Data", "Mês e ano"], ["Cobertura", "Ensaio individual"]],
    foco: "50% 30%",
  },
  {
    slug: "infancia",
    titulo: "Infância",
    tipo: "Infantil",
    texto: ["Tinta no rosto, pulo na grama, brincadeira em casa. Aqui entra a história da família e o que as crianças aprontaram no dia."],
    detalhes: [["Local", "Parque ou casa da família"], ["Data", "Mês e ano"], ["Cobertura", "Ensaio infantil"]],
    foco: "50% 30%",
  },
  {
    slug: "noite-de-show",
    titulo: "Noite de show",
    tipo: "Eventos",
    texto: ["Luz que muda a cada segundo e público em movimento. Aqui entra o nome do evento e o momento mais difícil de fotografar."],
    detalhes: [["Local", "Nome da casa, cidade"], ["Data", "Mês e ano"], ["Cobertura", "Palco, público e bastidores"]],
    foco: "60% 50%",
  },
  {
    slug: "dia-de-prova",
    titulo: "Dia de prova",
    tipo: "Esportes",
    texto: ["Ciclismo, corrida e futebol, sempre esperando pelo segundo certo. Aqui entra o nome do campeonato e o lance que valeu o dia."],
    detalhes: [["Local", "Nome da arena ou circuito"], ["Data", "Mês e ano"], ["Cobertura", "Competição completa"]],
    foco: "50% 40%",
  },
  {
    slug: "ensaio-na-rua",
    titulo: "Ensaio na rua",
    tipo: "Ensaios",
    texto: ["Paredes coloridas, luz do dia e roupa de sempre. Aqui entra a ideia do ensaio e o caminho que vocês fizeram pela cidade."],
    detalhes: [["Local", "Bairro, cidade"], ["Data", "Mês e ano"], ["Cobertura", "Ensaio externo"]],
    foco: "50% 30%",
  },
  {
    slug: "festa-de-15-anos",
    titulo: "Festa de 15 anos",
    tipo: "15 anos",
    texto: ["Os detalhes antes de os convidados chegarem: o sapato, as mesas, os balões. Aqui entra a história da debutante e os momentos da festa."],
    detalhes: [["Local", "Nome do salão, cidade"], ["Data", "Mês e ano"], ["Cobertura", "Making of e festa"]],
    foco: "50% 70%",
  },
  {
    slug: "palestra-e-equipe",
    titulo: "Palestra e equipe",
    tipo: "Corporativo",
    texto: ["Quem fala, quem ouve e o que acontece entre uma coisa e outra. Aqui entra o nome da empresa e para que as fotos foram usadas."],
    detalhes: [["Local", "Nome da empresa, cidade"], ["Data", "Mês e ano"], ["Cobertura", "Evento interno"]],
    foco: "40% 45%",
  },
];

export interface FotoDoProjeto {
  grande: string;
  pequena: string;
  largura: number;
  altura: number;
  /** Cor média, para o espaço não ficar vazio enquanto a foto carrega. */
  cor: string;
}
export interface Projeto extends Dados {
  foco: string;
  fotos: FotoDoProjeto[];
}

const porPasta: Record<string, { nome: string; largura: number; altura: number; cor: string }[]> = medidas;

/** Só entram os projetos que já têm fotos preparadas. */
export const projetos: Projeto[] = dados
  .filter((d) => porPasta[d.slug]?.length)
  .map((d) => ({
    foco: "50% 35%",
    ...d,
    fotos: porPasta[d.slug].map(({ nome, ...medida }) => ({
      grande: `/imagens/projetos/${d.slug}/${nome}.webp`,
      pequena: `/imagens/projetos/${d.slug}/${nome}-p.webp`,
      ...medida,
    })),
  }));

/** "15 anos" vira "15-anos": usado no endereço, como em /biblioteca#15-anos. */
export const ancora = (tipo: string) => tipo.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "-");

export const tipos = [...new Set(projetos.map((p) => p.tipo))];
