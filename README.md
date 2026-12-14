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
papel: produtora
periodo: desde 2024
ordem: 6
destaque: true
foto: /fotos/meu-projeto.jpg
---
```

`ordem` decide a posição na lista. As outras linhas abaixo de `servico` são opcionais:

- `papel` e `periodo` viram etiquetas na página do projeto: o que você fez e quando.
- `destaque: true` deixa o cartão maior na página inicial. Hoje estão em destaque o All Women in the World e a Reloca.
- `foto` é a imagem do cartão na página inicial: coloque a imagem na pasta `public/fotos/` e escreva o caminho começando com `/fotos/`. Sem foto, o cartão é um bloco colorido de aurora.
- `fotos` e `legenda` são as imagens da página do projeto e a frase embaixo delas. Copie o formato do arquivo `all-women-in-the-world.md`: cada foto tem o caminho (`src`) e uma descrição (`alt`) para quem não vê a imagem.

Abaixo do cabeçalho vai o texto, em Markdown. Os projetos simples têm uma frase sobre o que é e um título "O que eu faço" (ou "O que eu fiz"). O All Women in the World e a Reloca são mais completos e servem de modelo.

## O que ainda é provisório

- As fotos: só o All Women in the World tem, tiradas do dossiê em tamanho pequeno. As originais ficam mais nítidas.
- Na Reloca, a parte de cultura está em uma linha só, esperando um exemplo.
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

O site é publicado pelo GitHub Pages. Toda vez que uma mudança entra na principal (`main`), o GitHub monta o site e coloca no ar sozinho, em poucos minutos. Quem faz isso é o arquivo `.github/workflows/publicar.yml`.

- Para acompanhar uma publicação: aba "Actions" do repositório.
- O endereço do site é `https://auroraglobal.io`. O domínio está registrado no Squarespace, e o DNS dele aponta para o GitHub.
- O domínio fica guardado em dois lugares que precisam dizer a mesma coisa: o arquivo `public/CNAME` e o campo "Custom domain" em "Settings", seção "Pages".
- Sem o arquivo `public/CNAME`, o site volta a ser montado para `https://lizandra-source.github.io/aurora-global-site/`.
