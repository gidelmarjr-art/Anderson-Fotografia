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

Além da página inicial, há uma **biblioteca** com uma página para cada projeto. A inicial conta a história com a rolagem: as fotos descem em espiral, uma câmera se monta peça por peça e tudo termina em um campo de grama ao vento.

## As seções

### Quem sou eu

Apresentação, jeito de trabalhar e serviços.

![Seção Quem sou eu, com retrato e apresentação do Anderson](docs/sobre.jpg)

### Biblioteca de projetos

Na página inicial, uma chamada com fotos que se distorcem nas bordas, como em uma lente. Ela leva para `/biblioteca`, onde os projetos são filtrados por tipo. Cada um tem a própria página, com história, detalhes e as fotos em tela cheia.

| Entrada, na página inicial                                       | Página de um projeto                                              |
| ---------------------------------------------------------------- | ----------------------------------------------------------------- |
| ![Chamada para a biblioteca de projetos](docs/biblioteca.jpg)     | ![Projeto com texto à esquerda e a capa à direita](docs/projeto.jpg) |

### Acesse a sua foto

Três formas de encontrar as fotos na galeria, com um mural que pode ser arrastado.

![Seção Acesse a sua foto, com mural e três explicações](docs/acesse.jpg)

### Últimos trabalhos

As fotos descem em espiral enquanto o diafragma da lente se abre e, no fim, formam um leque que vira carrossel.

| Durante a rolagem                                                              | Leque montado                                 |
| ------------------------------------------------------------------------------ | --------------------------------------------- |
| ![Fotos descendo em espiral sobre o desenho de um diafragma](docs/espiral.jpg) | ![Fotos abertas em leque](docs/trabalhos.jpg) |

### Como a foto chega até você

Da conversa à entrega: a tela fica parada e a rolagem muda a foto, o texto e o desenho de cada etapa.

![Etapa de edição, com a foto à esquerda e o texto à direita](docs/como-funciona.jpg)

### Avaliações e dúvidas

Depoimentos em três fileiras que deslizam e, depois, as perguntas mais comuns ao lado de uma câmera que se encaixa com a rolagem.

![Perguntas frequentes ao lado de uma câmera desmontada](docs/duvidas.jpg)

### Banner final e rodapé

A grama, as plumas e as nuvens são desenhadas em tempo real e se movem com o vento.

| Banner                                                                                             | Rodapé                                              |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| ![Câmera sobre a grama, com a frase "Fotografando momentos e marcando histórias"](docs/banner.jpg) | ![Rodapé escuro com a logo grande](docs/rodape.jpg) |

## No celular

Cada seção tem o próprio arranjo para telas pequenas.

![Hero, Trabalhos, Como funciona e rodapé no celular](docs/celular.jpg)

## Como incluir um projeto na biblioteca

1. Crie uma pasta em `materiais/projetos`, com letras minúsculas e hífen. Exemplo: `casamento-ana-e-joao`.
2. Coloque as fotos nela, no tamanho original. A ordem é a do nome do arquivo, e a primeira é a capa.
3. Rode `npm run fotos`. O comando reduz as fotos e remove os dados da câmera e do GPS.
4. Escreva título, tipo, texto e detalhes em `src/lib/projetos.ts`, com a pasta no campo `slug`.

Para trocar as fotos de um projeto, mude os arquivos da pasta e repita o passo 3. Os originais ficam só no seu computador: guarde uma cópia, porque eles não vão para o repositório.

## Tecnologias

| Ferramenta                                                       | Para quê                                        |
| ---------------------------------------------------------------- | ----------------------------------------------- |
| [Next.js 16](https://nextjs.org) e [React 19](https://react.dev) | Estrutura do site                               |
| [TypeScript](https://www.typescriptlang.org)                     | Código com tipos                                |
| [Tailwind CSS 4](https://tailwindcss.com) e CSS próprio          | Estilo, com um arquivo por seção                |
| [Motion](https://motion.dev)                                     | Animações de entrada                            |
| WebGL                                                            | Campo de grama e distorção das fotos na chamada da biblioteca |
| [Lucide](https://lucide.dev)                                     | Ícones                                          |

Quem usa a opção "reduzir movimento" no aparelho vê o site sem as animações longas, com o mesmo conteúdo.
