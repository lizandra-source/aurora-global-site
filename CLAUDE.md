# Aurora Global: instruções para quem mexe neste site

Site de portfólio da Aurora Global, estúdio de comunidade, produção e direção criativa da Lizandra Souza (Liz). Ela não é desenvolvedora: explique o que mudou em português simples e evite jargão.

## Comandos

- `npm run dev`: servidor local.
- `npm run build`: precisa terminar sem erro antes de qualquer commit.

## Direção visual

- Papel `--papel` e tinta `--tinta` fazem quase tudo. Texto sempre em tinta sobre papel, ou papel sobre tinta.
- Toda a cor mora no gradiente vivo (classe `.viva`, a aurora): melancia, vermelho, roxo e prata.
- O gradiente aparece só em três lugares: o campo de abertura, uma palavra por título (`.viva-texto`) e os cartões de projeto quando acendem. Não espalhe.
- Uma família de letra só: Hanken Grotesk. Títulos em peso 800, minúsculas, bem apertados. Nunca adicione letra com serifa.
- Etiquetas são de prata (`.chip`). Botão é tinta cheia com halo de aurora (`.botao`). Nada de etiqueta só com contorno.
- A referência de estilo é a revista magnolia*, mas este site não pode copiar o que é dela: nada de sinal pendurado no fim do nome (asterisco, grau), nada de nome gigante em vermelho chapado, nada de faixa de texto correndo.
- O logo ainda não existe. Use só o nome escrito, "aurora global", e não desenhe símbolo sem a Liz pedir.

## Texto

- O site é bilíngue: português primeiro, inglês depois. Toda frase nova entra nas duas línguas em `src/i18n/ui.ts`, e todo projeto tem um arquivo em `src/content/projetos/pt/` e outro em `en/`, com o mesmo nome.
- Voz: frases curtas, verbo concreto, "a gente" ou "nós". Diga "projetos", não "cases".
- Não invente fatos sobre os projetos, clientes ou resultados. Se faltar informação, deixe "Texto provisório" e pergunte para a Liz.

## Código

- Nomes de arquivos, classes e variáveis em português, como já está.
- Endereços internos sempre pela função `caminho()` de `src/i18n/ui.ts`.
- Respeite `prefers-reduced-motion`: com movimento reduzido, nada anima.
- Texto sobre o gradiente precisa de fundo próprio (como as tiras de papel da abertura), porque o contraste muda conforme o gradiente se move.
- Sem bibliotecas novas sem necessidade. O site hoje depende só do Astro e da fonte.
