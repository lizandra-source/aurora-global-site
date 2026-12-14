# Site da Aurora Global

Portfólio da Aurora Global, estúdio de comunidade, produção e direção criativa. Site estático feito em [Astro](https://astro.build), em português e inglês.

A ideia visual: papel (off-white) e tinta (preto) ficam quietos, e toda a cor mora num gradiente vivo, a aurora, de melancia, vermelho, roxo e prata. Ele segue o mouse, respira sozinho e acende os cartões de projeto.

## Onde mexer

| Quero mudar | Arquivo |
|---|---|
| Uma frase fixa do site (abertura, serviços, sobre, contato) | `src/i18n/ui.ts`, sempre nas duas línguas |
| O texto de um projeto | `src/content/projetos/pt/` e `src/content/projetos/en/` |
| As cores, a fonte, botões e etiquetas | `src/styles/global.css` |
| O movimento do gradiente e o menu | `src/scripts/aurora.ts` |
| A ordem das seções da página inicial | `src/components/Inicio.astro` |

## Como adicionar um projeto

1. Crie um arquivo em `src/content/projetos/pt/`, por exemplo `meu-projeto.md`. O nome do arquivo vira o endereço da página.
2. Crie outro com o mesmo nome em `src/content/projetos/en/`.
3. Comece cada um com este cabeçalho:

```md
---
titulo: Nome do projeto
resumo: Uma frase sobre ele.
servico: comunidade
ordem: 4
foto: /fotos/meu-projeto.jpg
---
```

`ordem` decide a posição na lista. `foto` é opcional: coloque a imagem na pasta `public/fotos/` e escreva o caminho começando com `/fotos/`. Sem foto, o cartão mostra um bloco liso que acende com o gradiente.

Abaixo do cabeçalho vai o texto, em Markdown. Os projetos atuais usam quatro títulos: o que era, o que eu fiz, quem juntou, o que ficou.

## O que ainda é provisório

- Os textos dos três projetos (está escrito "Texto provisório" em cada um).
- As fotos dos projetos.
- Os contatos no rodapé (`src/i18n/ui.ts`, em `contato`).
- O logo. Por enquanto o site usa só o nome escrito.

## Ver o site no computador

Precisa do [Node.js](https://nodejs.org) 22.23.4 ou mais novo.

```sh
npm install      # só na primeira vez
npm run dev      # abre o site em http://localhost:4321
npm run build    # monta a versão final na pasta dist/
```

## Publicar

`npm run build` gera a pasta `dist/`, que funciona em qualquer hospedagem de site estático. Quando o domínio existir, coloque o endereço em `site`, no arquivo `astro.config.mjs`.
