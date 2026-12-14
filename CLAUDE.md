# Aurora Global: instruções para quem mexe neste site

Site de portfólio da Aurora Global, estúdio de comunidade, produção e direção criativa da Lizandra da Silva (Liz). No site o nome dela é sempre Lizandra da Silva. Ela não é desenvolvedora: explique o que mudou em português simples e evite jargão.

## Comandos

- `npm run dev`: servidor local.
- `npm run build`: precisa terminar sem erro antes de qualquer commit.

## Direção visual

- Papel `--papel` e tinta `--tinta` fazem quase tudo. Texto sempre em tinta sobre papel, ou papel sobre tinta.
- Toda a cor mora no gradiente vivo (classe `.viva`, a aurora): melancia, vermelho, roxo e prata.
- A Liz gosta do gradiente bem colorido. Ele mora no campo de abertura, em uma palavra por título (`.viva-texto`), nos blocos de projeto (sem foto o bloco é a própria aurora; com foto ela acende por cima), no nome "aurora global" e nos halos de botão e etiqueta.
- Quando o cursor passa por cima de uma peça com aurora, a cor segue o cursor dentro dela, e o nome, as etiquetas e o botão se deixam puxar de leve (`src/scripts/aurora.ts`). Peça nova com aurora entra na lista `SEGUE` desse arquivo.
- O cursor do mouse é um brilho preto de oito pontas, com contorno de papel (fim de `src/styles/global.css`). Não troque por um asterisco de letra sem a Liz pedir: o asterisco é a marca da magnolia*.
- Uma família de letra só: Hanken Grotesk. Títulos em peso 800, minúsculas, bem apertados. Nunca adicione letra com serifa.
- Etiquetas são de prata (`.chip`), com halo de aurora quando o cursor passa. Botão é tinta cheia com halo de aurora (`.botao`). Nada de etiqueta só com contorno.
- A referência de estilo é a revista magnolia*, mas este site não pode copiar o que é dela: nada de sinal pendurado no fim do nome (asterisco, grau), nada de nome gigante em vermelho chapado, nada de faixa de texto correndo.
- O logo ainda não existe. Use só o nome escrito, "aurora global", e não desenhe símbolo sem a Liz pedir.

## Texto

- O site é bilíngue: português primeiro, inglês depois. Toda frase nova entra nas duas línguas em `src/i18n/ui.ts`, e todo projeto tem um arquivo em `src/content/projetos/pt/` e outro em `en/`, com o mesmo nome.
- Voz: frases curtas, verbo concreto, "a gente" ou "nós". Diga "projetos", não "cases".
- Não invente fatos sobre os projetos, clientes ou resultados. Se faltar informação, pergunte para a Liz em vez de preencher.
- All Women in the World e Reloca são as experiências mais fortes dela: ficam em destaque e têm página mais completa, mas ainda curta. Os outros projetos são simples: uma frase sobre o que é e o que ela faz ou fez.
- As fontes dos textos atuais são o LinkedIn dela e o dossiê do All Women in the World. Os nomes da ficha técnica do AWIW ficam como estão no dossiê.

## Código

- Nomes de arquivos, classes e variáveis em português, como já está.
- Endereços internos sempre pela função `caminho()` de `src/i18n/ui.ts`.
- Respeite `prefers-reduced-motion`: com movimento reduzido, nada anima.
- Texto sobre o gradiente precisa de fundo próprio (como as tiras de papel da abertura), porque o contraste muda conforme o gradiente se move.
- Sem bibliotecas novas sem necessidade. O site hoje depende só do Astro e da fonte.
