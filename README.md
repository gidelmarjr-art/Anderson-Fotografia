<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-claro.svg">
  <img src="docs/logo-escuro.svg" alt="Anderson Luciano, Fotógrafo" width="420">
</picture>

Landing page e portfólio do fotógrafo **Anderson Luciano**: casamentos, ensaios, eventos, 15 anos, infantil, corporativo e esportes.

[Instagram](https://www.instagram.com/andersonlucianofotografia/) · [Galeria dos clientes na Banlek](https://banlek.com/andersonlucianofotografia)

</div>

![Primeira tela do site, com a frase "Revelando emoções e guardando memórias"](docs/hero.jpg)

## Sobre o projeto

O site tem dois públicos, e cada um encontra o seu caminho logo no menu:

- **Quem quer contratar** conhece o Anderson, vê os trabalhos, entende como tudo funciona e pede um orçamento pelo WhatsApp.
- **Quem já foi fotografado** toca em "Acesse sua foto" e vai direto para a galeria na Banlek.

A página é uma só e conta essa história com a rolagem: as fotos descem em espiral, uma câmera se monta peça por peça e tudo termina em um campo de grama ao vento.

## As seções

### Quem sou eu

Apresentação, jeito de trabalhar e serviços.

![Seção Quem sou eu, com retrato e apresentação do Anderson](docs/sobre.jpg)

### Contato

Fotos passam ao fundo e se distorcem nas bordas, como em uma lente. WhatsApp e Instagram a um toque.

![Seção de contato com os botões de WhatsApp e Instagram](docs/contato.jpg)

### Acesse a sua foto

Três formas de encontrar as fotos na galeria, com um mural que pode ser arrastado.

![Seção Acesse a sua foto, com mural e três explicações](docs/acesse.jpg)

### Últimos trabalhos

As fotos descem em espiral enquanto o diafragma da lente se abre e, no fim, formam um leque que vira carrossel.

| Durante a rolagem | Leque montado |
| --- | --- |
| ![Fotos descendo em espiral sobre o desenho de um diafragma](docs/espiral.jpg) | ![Fotos abertas em leque](docs/trabalhos.jpg) |

### Como a foto chega até você

Da conversa à entrega: a tela fica parada e a rolagem muda a foto, o texto e o desenho de cada etapa.

![Etapa de edição, com a foto à esquerda e o texto à direita](docs/como-funciona.jpg)

### Avaliações e dúvidas

Depoimentos em três fileiras que deslizam e, depois, as perguntas mais comuns ao lado de uma câmera que se encaixa com a rolagem.

![Perguntas frequentes ao lado de uma câmera desmontada](docs/duvidas.jpg)

### Banner final e rodapé

A grama, as plumas e as nuvens são desenhadas em tempo real e se movem com o vento.

| Banner | Rodapé |
| --- | --- |
| ![Câmera sobre a grama, com a frase "Fotografando momentos e marcando histórias"](docs/banner.jpg) | ![Rodapé escuro com a logo grande](docs/rodape.jpg) |

## No celular

Cada seção tem o próprio arranjo para telas pequenas.

![Hero, Trabalhos, Como funciona e rodapé no celular](docs/celular.jpg)

## Tecnologias

| Ferramenta | Para quê |
| --- | --- |
| [Next.js 16](https://nextjs.org) e [React 19](https://react.dev) | Estrutura do site |
| [TypeScript](https://www.typescriptlang.org) | Código com tipos |
| [Tailwind CSS 4](https://tailwindcss.com) e CSS próprio | Estilo, com um arquivo por seção |
| [Motion](https://motion.dev) | Animações de entrada |
| WebGL | Campo de grama e distorção das fotos em Contato |
| [Lucide](https://lucide.dev) | Ícones |

Quem usa a opção "reduzir movimento" no aparelho vê o site sem as animações longas, com o mesmo conteúdo.

## Rodar no computador

É preciso ter o [Node.js](https://nodejs.org) instalado (versão 20.9 ou mais nova).

```bash
git clone https://github.com/gidelmarjr-art/Anderson-Fotografia.git
cd Anderson-Fotografia
npm install
npm run dev
```

Abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site para desenvolver |
| `npm run lint` | Procura problemas no código |
| `npm run build` | Gera a versão final |
| `npm start` | Abre a versão final |

## Pastas

```
src/
  app/                  página, título da aba, ícones e estilo global
  components/
    layout/             cabeçalho e rodapé
    secoes/             uma seção da página por arquivo
    ui/                 peças visuais: espiral, mural, câmera na grama, desenhos, logo
  styles/               um CSS por seção, com o mesmo nome do componente
  lib/site.ts           contatos, links, serviços e itens do menu
public/imagens/         fotos que aparecem no site, uma pasta por seção
docs/                   imagens deste README
materiais/              não vai para o ar
  logo/                 logo em PDF, SVG e PNG
  fotos-originais/      fotos enviadas pelo cliente
  versoes-antigas/      versões anteriores da Hero e fotos que saíram do site
```

## Onde trocar cada coisa

| O que | Onde |
| --- | --- |
| WhatsApp, Instagram, Banlek, serviços e menu | [`src/lib/site.ts`](src/lib/site.ts) |
| Ordem das seções | [`src/app/page.tsx`](src/app/page.tsx) |
| Título da aba e descrição para o Google | [`src/app/layout.tsx`](src/app/layout.tsx) |
| História e fotos do Sobre | [`quem-sou-eu.tsx`](src/components/secoes/quem-sou-eu.tsx) e [`imagens/sobre`](public/imagens/sobre) |
| Fotos da Hero | [`hero.tsx`](src/components/secoes/hero.tsx) e [`imagens/hero`](public/imagens/hero) |
| Fotos de Últimos trabalhos | [`trabalhos.tsx`](src/components/secoes/trabalhos.tsx) e [`imagens/trabalhos`](public/imagens/trabalhos) |
| Avaliações | [`avaliacoes.tsx`](src/components/secoes/avaliacoes.tsx) |
| Perguntas frequentes | [`perguntas.tsx`](src/components/secoes/perguntas.tsx) |
| Câmera do banner final | [`imagens/banner`](public/imagens/banner), em WebP com fundo transparente |

## Antes de publicar

- [ ] Trocar a história e os detalhes do Sobre, que são fictícios
- [ ] Trocar os depoimentos marcados como "Nome do cliente"
- [ ] Trocar as fotos do Unsplash pelas do Anderson (Hero, Contato, Acesse, Trabalhos, Como funciona e banner)
- [ ] Revisar as respostas das dúvidas com o Anderson
- [ ] Criar a imagem que aparece ao compartilhar o link
- [ ] Definir domínio e hospedagem

## Créditos

Fotos provisórias do [Unsplash](https://unsplash.com). Alguns efeitos foram inspirados em componentes publicados no [21st.dev](https://21st.dev). Fontes: [Newsreader](https://fonts.google.com/specimen/Newsreader) e [Inter](https://fonts.google.com/specimen/Inter).
