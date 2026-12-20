import medidas from "./projetos-fotos.json";

/*
 * Os projetos da biblioteca, na ordem em que aparecem.
 *
 * Para incluir um: 1) crie materiais/projetos/<slug>/ e ponha as fotos lá; 2) rode npm run fotos;
 * 3) escreva os dados dele aqui. A primeira foto da pasta é a capa.
 *
 * Fotos do Anderson, de 2026. As datas vêm das próprias fotos. Textos para ele revisar.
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
    slug: "casamento-vanessa-e-lucas",
    titulo: "Vanessa e Lucas",
    tipo: "Casamentos",
    texto: ["A maquiagem, a entrada na igreja cheia e os votos ditos olho no olho. No fim, o abraço apertado em quem veio ver tudo de perto."],
    detalhes: [["Data", "Agosto de 2026"], ["Cobertura", "Making of, cerimônia e família"]],
    foco: "62% 45%",
  },
  {
    slug: "show-no-festival-de-musica",
    titulo: "Débora Cristina no festival",
    tipo: "Shows",
    texto: ["A cantora Débora Cristina no palco do 17º Festival de Música da Rádio Nacional. Flores acesas no telão, luz mudando a cada verso e uma roupa roxa que não deixa ninguém olhar para outro lado."],
    detalhes: [["Evento", "17º Festival de Música Rádio Nacional"], ["Data", "Dezembro de 2026"], ["Cobertura", "Apresentação no palco"]],
    foco: "50% 40%",
  },
  {
    slug: "safari-de-um-ano",
    titulo: "Safari de um ano",
    tipo: "Infantil",
    texto: ["Zebra, leão, girafa e um explorador de uniforme. O primeiro aniversário teve piscina de bolinhas, cama elástica e um bolo listrado de zebra."],
    detalhes: [["Data", "Fevereiro de 2026"], ["Cobertura", "Decoração, brincadeiras e parabéns"]],
    foco: "54% 45%",
  },
  {
    slug: "pre-wedding-arthur-e-mari",
    titulo: "Arthur e Mari",
    tipo: "Pré-wedding",
    texto: ["Um dia inteiro em Brasília: a Torre de TV com sol alto, o parque no fim da tarde e a roda-gigante acesa à noite."],
    detalhes: [["Local", "Brasília"], ["Data", "Julho de 2026"], ["Cobertura", "Ensaio do casal, do dia à noite"]],
    foco: "45% 45%",
  },
  {
    slug: "turma-de-odontologia",
    titulo: "Turma de Odontologia",
    tipo: "Ensaios",
    texto: ["Ensaio de meio de curso de uma turma de Odontologia: jaleco, fundo de estúdio, consultório e biblioteca. Um retrato para cada aluno e algumas fotos em dupla."],
    detalhes: [["Data", "Julho de 2026"], ["Cobertura", "Retratos individuais e em dupla"]],
    foco: "50% 45%",
  },
  {
    slug: "copa-feminina-de-volei",
    titulo: "Copa feminina de vôlei",
    tipo: "Esportes",
    texto: ["O time Venus em quadra, do saque ao bloqueio. Fotos feitas no ponto mais alto do salto, com a bola ainda no ar."],
    detalhes: [["Local", "Centro Olímpico e Paralímpico do Gama"], ["Data", "Setembro de 2026"], ["Cobertura", "Jogos e equipe"]],
    foco: "50% 4%",
  },
  {
    slug: "bodas-de-prata",
    titulo: "Bodas de 25 anos",
    tipo: "Bodas",
    texto: ["Vinte e cinco anos de casados comemorados com cerimônia, palco, damas de vinho e a família inteira de pé."],
    detalhes: [["Data", "Julho de 2026"], ["Cobertura", "Recepção, cerimônia e família"]],
    foco: "50% 45%",
  },
  {
    slug: "quinze-anos-em-azul",
    titulo: "Quinze anos em azul",
    tipo: "15 anos",
    texto: ["Dois vestidos, uma coroa e a festa toda em azul e prata. As fotos começam antes dos convidados e vão até a chuva de papel na hora do bolo."],
    detalhes: [["Data", "Março de 2026"], ["Cobertura", "Ensaio, decoração e festa"]],
    foco: "50% 35%",
  },
  {
    slug: "gestante-no-por-do-sol",
    titulo: "À espera, no pôr do sol",
    tipo: "Gestante",
    texto: ["Ipê florido, caminhada de mãos dadas e o céu laranja na beira do lago. A pequena da família participou de quase tudo."],
    detalhes: [["Data", "Agosto de 2026"], ["Cobertura", "Ensaio da família ao ar livre"]],
    foco: "50% 45%",
  },
  {
    slug: "confraternizacao-a-fantasia",
    titulo: "Confraternização à fantasia",
    tipo: "Corporativo",
    texto: ["A festa de fim de ano da equipe, com fantasia obrigatória. Teve painel prateado, pista iluminada e coreografia ensaiada."],
    detalhes: [["Data", "Novembro de 2026"], ["Cobertura", "Retratos no painel e festa"]],
    foco: "50% 45%",
  },
  {
    slug: "encontro-da-gratidao",
    titulo: "Encontro da Gratidão",
    tipo: "Eventos",
    texto: ["O encontro de fim de ano do Divas Dance: conversa, risada e todo mundo de pé para dançar. Muita gente na sala e atenção ao rosto de cada uma."],
    detalhes: [["Evento", "Divas Dance"], ["Data", "Dezembro de 2026"], ["Cobertura", "Palestra, público e dança"]],
    foco: "42% 45%",
  },
  {
    slug: "casamento-abner-e-lorena",
    titulo: "Abner e Lorena",
    tipo: "Casamentos",
    texto: ["Casamento civil para poucos convidados: o beijo na mão, a assinatura, as alianças à mostra e o bolo com as iniciais dos dois."],
    detalhes: [["Data", "Agosto de 2026"], ["Cobertura", "Cerimônia civil e almoço"]],
    foco: "50% 40%",
  },
  {
    slug: "noventa-anos-de-natalicia",
    titulo: "Os 90 anos de Natalícia",
    tipo: "Aniversários",
    texto: ["Balões azuis e prata, bolo na mesa e a aniversariante fazendo pose. Os netos, as amigas e a vizinhança vieram comemorar."],
    detalhes: [["Data", "Julho de 2026"], ["Cobertura", "Decoração, família e convidados"]],
    foco: "55% 40%",
  },
  {
    slug: "batismo-na-capela",
    titulo: "Batismo na capela",
    tipo: "Batizados",
    texto: ["Luz clara, família de branco e uma bebê curiosa com tudo. Da chegada à pia batismal, e depois a mesa posta para a comemoração."],
    detalhes: [["Data", "Novembro de 2026"], ["Cobertura", "Cerimônia e recepção"]],
    foco: "50% 45%",
  },
  {
    slug: "campanha-da-corrida",
    titulo: "9ª Corrida De Olho na Saúde",
    tipo: "Publicidade",
    texto: ["Fotos para divulgar a camiseta oficial da corrida: um corredor no parque, céu de nuvens e o produto em detalhe."],
    detalhes: [["Data", "Abril de 2026"], ["Cobertura", "Modelo e produto"]],
    foco: "50% 35%",
  },
  {
    slug: "pre-wedding-dani-e-lucas",
    titulo: "Dani e Lucas",
    tipo: "Pré-wedding",
    texto: ["Paredes de madeira amarela, azul, vermelha e rosa, janelas abertas e um piquenique com bolo na grama. Cada cor virou um cenário do ensaio."],
    detalhes: [["Data", "Junho de 2026"], ["Cobertura", "Ensaio do casal ao ar livre"]],
    foco: "50% 50%",
  },
  {
    slug: "formatura-do-abc",
    titulo: "Formatura do ABC",
    tipo: "Formaturas",
    texto: ["Beca azul, capelo e canudo na mão. Depois da cerimônia, a pose séria acabou e a noite terminou no carrinho bate-bate."],
    detalhes: [["Data", "Dezembro de 2026"], ["Cobertura", "Cerimônia, família e festa"]],
    foco: "50% 40%",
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
