import type { FotoDaHero } from "@/components/ui/hero-galeria";
import type { FotoDoLeque } from "@/components/ui/fan-gallery";

/*
 * Rodízio de fotos: a cada visita a Hero sorteia 6 destas 36 e os Últimos trabalhos sorteiam 9 destas 36.
 * Hero em public/imagens/hero: NN.webp (1920x1200, centro) e NN-p.webp (800x500, laterais).
 * Trabalhos em public/imagens/trabalhos: NN.webp (620x800).
 * Todas saem das fotos dos projetos da biblioteca.
 */

const hero = (categoria: string, alt: string, foco = "50% 45%") => ({ categoria, alt, foco });

const fotosDaHero = [
  hero("Batizados", "Família sorrindo em volta do bebê no batismo"),
  hero("Casamentos", "Noiva entrando de braço dado com o noivo na igreja cheia"),
  hero("Casamentos", "Maquiadora finalizando o batom da noiva"),
  hero("Casamentos", "Noivos diante do altar durante a cerimônia"),
  hero("Casamentos", "Noiva colocando a aliança no noivo"),
  hero("Casamentos", "Noivos no altar, diante da cruz iluminada"),
  hero("Casamentos", "Abraço emocionado entre convidados sob as luzes"),
  hero("Esportes", "Time de vôlei reunido na quadra antes do jogo"),
  hero("Eventos", "Plateia de mulheres sorrindo durante um encontro"),
  hero("Eventos", "Mulheres dançando durante um encontro"),
  hero("Eventos", "Convidadas cantando e dançando juntas"),
  hero("Formaturas", "Formando de beca com a família diante do painel"),
  hero("Gestante", "Casal caminhando com a filha numa estrada ao entardecer"),
  hero("Gestante", "Silhueta da família na beira do lago ao pôr do sol"),
  hero("Gestante", "Casal abraçado dentro do lago, ao pôr do sol"),
  hero("Pré-wedding", "Noivo levantando a noiva no colo ao entardecer"),
  hero("15 anos", "Debutante de coroa sorrindo"),
  hero("15 anos", "Debutante cortando o bolo sob chuva de papel prateado"),
  hero("Infantil", "Bebê de roupa de explorador na piscina de bolinhas"),
  hero("Infantil", "Pais com o filho no colo diante do bolo de um ano"),
  hero("Shows", "Cantora de roxo no palco, diante da banda"),
  hero("Shows", "Cantora de roxo no palco, diante de flores iluminadas"),
  hero("Bodas", "Casal comemorando 25 anos de casados diante do telão"),
  hero("Bodas", "Aniversariante de bodas com as damas de vinho"),
  hero("Bodas", "Casal se beijando no palco das bodas"),
  hero("Casamentos", "Noivos se beijando ao lado do bolo de flores brancas"),
  hero("Casamentos", "Noivo beijando a mão da noiva durante a cerimônia civil"),
  hero("Casamentos", "Noivos mostrando as alianças"),
  hero("Corporativo", "Equipe fantasiada dançando na pista iluminada"),
  hero("Corporativo", "Convidados fantasiados dançando juntos na festa"),
  hero("Aniversários", "Aniversariante de 90 anos segurando o balão com seu nome"),
  hero("Aniversários", "Aniversariante de 90 anos fazendo pose diante do bolo"),
  hero("Pré-wedding", "Casal se beijando na janela de uma casa de madeira amarela"),
  hero("Pré-wedding", "Casal sentado num banco diante de uma casa amarela"),
  hero("Pré-wedding", "Casal abraçado no meio de uma rua arborizada"),
  hero("Ensaios", "Dois estudantes de Odontologia de mãos dadas no corredor"),
].map((f, i): FotoDaHero => {
  const nome = String(i + 1).padStart(2, "0");
  return { id: nome, grande: `/imagens/hero/${nome}.webp`, pequena: `/imagens/hero/${nome}-p.webp`, ...f };
});

const trabalho = (titulo: string, etiquetas: [string, string], alt: string) => ({ titulo, etiquetas, alt });

const fotosDosTrabalhos = [
  trabalho("Batizados", ["Família", "Retrato"], "Bebê de vestido branco sorrindo no batismo"),
  trabalho("Casamentos", ["Making of", "Retrato"], "Noiva sorrindo, sentada em um sofá branco"),
  trabalho("Casamentos", ["Cerimônia", "Igreja"], "Nave da igreja decorada com flores para o casamento"),
  trabalho("Esportes", ["Vôlei", "Ação"], "Jogadoras disputando a bola na rede de vôlei"),
  trabalho("Esportes", ["Vôlei", "Saque"], "Jogadora sacando na quadra"),
  trabalho("Eventos", ["Encontro", "Dança"], "Mulheres dançando durante um encontro"),
  trabalho("Formaturas", ["Infantil", "Família"], "Formando de beca com o pai diante do painel"),
  trabalho("Gestante", ["Pôr do sol", "Lago"], "Gestante sentada na pedra, na beira do lago ao pôr do sol"),
  trabalho("Gestante", ["Ao ar livre", "Casal"], "Pai beijando a barriga da gestante sob um ipê amarelo"),
  trabalho("Gestante", ["Contraluz", "Família"], "Casal com a filha no contraluz do fim de tarde"),
  trabalho("Gestante", ["Pôr do sol", "Casal"], "Casal abraçado na beira do lago ao pôr do sol"),
  trabalho("Pré-wedding", ["Preto e branco", "Casal"], "Casal abraçado em preto e branco"),
  trabalho("Pré-wedding", ["Brasília", "Criativo"], "Noivo puxando a noiva para cima de um muro azul"),
  trabalho("Pré-wedding", ["Brasília", "Ao ar livre"], "Casal sentado na escadaria de um mirante"),
  trabalho("Pré-wedding", ["Pôr do sol", "Casal"], "Casal se beijando ao entardecer"),
  trabalho("Pré-wedding", ["Noite", "Parque"], "Casal diante de uma roda-gigante iluminada"),
  trabalho("15 anos", ["Ensaio", "Vestido"], "Debutante de vestido azul e coroa"),
  trabalho("15 anos", ["Ensaio", "Escada"], "Debutante de vestido azul na escada"),
  trabalho("15 anos", ["Festa", "Decoração"], "Debutante com o cachorro no colo diante da decoração"),
  trabalho("Infantil", ["Aniversário", "Detalhes"], "Leão de pelúcia sobre uma mala de viagem na decoração"),
  trabalho("Shows", ["Palco", "Música"], "Cantora de roxo cantando no palco"),
  trabalho("Shows", ["Palco", "Luzes"], "Cantora no palco iluminado de flores"),
  trabalho("Bodas", ["Recepção", "Casal"], "Casal das bodas diante da mesa do bolo"),
  trabalho("Publicidade", ["Campanha", "Esporte"], "Corredor de camiseta neon ajustando o óculos"),
  trabalho("Casamentos", ["Civil", "Cerimônia"], "Noiva assinando a certidão de casamento"),
  trabalho("Corporativo", ["Confraternização", "Fantasia"], "Casal fantasiado diante do painel prateado"),
  trabalho("Corporativo", ["Festa", "Pista"], "Duas pessoas fantasiadas dançando na pista iluminada"),
  trabalho("Pré-wedding", ["Ao ar livre", "Cores"], "Casal diante de uma parede de madeira azul"),
  trabalho("Pré-wedding", ["Cores", "Diversão"], "Noivo levantando a noiva diante de uma parede rosa"),
  trabalho("Pré-wedding", ["Cores", "Casal"], "Casal na porta de uma casa de madeira vermelha"),
  trabalho("Pré-wedding", ["Aliança", "Casal"], "Casal se beijando com a aliança à mostra"),
  trabalho("Ensaios", ["Formandos", "Estúdio"], "Estudante de Odontologia sorrindo de jaleco"),
  trabalho("Ensaios", ["Formandos", "Divertido"], "Estudante segurando um modelo de arcada dentária"),
  trabalho("Ensaios", ["Formandos", "Estúdio"], "Estudante de cabelo cacheado vestindo o jaleco"),
  trabalho("Ensaios", ["Formandos", "Consultório"], "Estudante posando no consultório odontológico"),
  trabalho("Ensaios", ["Formandos", "Biblioteca"], "Estudante de jaleco segurando um livro na biblioteca"),
].map((f, i): FotoDoLeque => ({ src: `/imagens/trabalhos/${String(i + 1).padStart(2, "0")}.webp`, ...f }));

/** Escolhe `n` itens diferentes, em ordem aleatória. */
function sortear<T>(lista: T[], n: number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, n);
}

export const sortearFotosDaHero = () => sortear(fotosDaHero, 6);
export const sortearTrabalhos = () => sortear(fotosDosTrabalhos, 9);
/** Mostradas enquanto o sorteio dos trabalhos não chega. */
export const trabalhosPadrao = fotosDosTrabalhos.slice(0, 9);
