/** Dados do site. Troque aqui e a página inteira acompanha. */
export const site = {
  nome: "Anderson Fotografia",
  marca: "Anderson Luciano",
  profissao: "Fotógrafo",
  /** Só números, com DDI e DDD. Ex.: "5511999999999". Vazio = botão leva para #contato. */
  whatsapp: "556181210103",
  whatsappVisivel: "(61) 8121-0103",
  instagram: "https://www.instagram.com/andersonlucianofotografia/",
  instagramVisivel: "@andersonlucianofotografia",
  /** Plataforma onde os clientes encontram e baixam as fotos. */
  galeria: "https://banlek.com/andersonlucianofotografia",
};

export const linkOrcamento = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Oi, Anderson! Quero pedir um orçamento.")}`
  : "#contato";

export const servicos = ["Ensaios", "Eventos", "Casamentos", "15 anos", "Infantil", "Corporativo", "Esportes"];

/** Itens do menu e do rodapé, na ordem da página. */
export const menu = [
  { texto: "Sobre", href: "#sobre" },
  { texto: "Contato", href: "#contato" },
  { texto: "Trabalhos", href: "#trabalhos" },
  { texto: "Como funciona", href: "#como-funciona" },
  { texto: "Avaliações", href: "#avaliacoes" },
  { texto: "Dúvidas", href: "#perguntas" },
];
