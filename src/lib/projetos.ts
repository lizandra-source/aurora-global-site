// Lê os projetos escritos em Markdown em src/content/projetos/pt e /en.
// Cada arquivo vira um cartão na página inicial e uma página própria.
// O nome do arquivo (sem .md) é o endereço do projeto e deve ser igual nas duas línguas.

import type { MarkdownInstance } from 'astro';
import type { Idioma } from '../i18n/ui';

interface Dados {
  titulo: string;
  resumo: string;
  servico: string;
  ordem: number;
  /** Foto do cartão na página inicial. */
  foto?: string;
  /** Fotos da página do projeto, com a descrição de cada uma para quem não vê a imagem. */
  fotos?: { src: string; alt: string }[];
  /** Legenda embaixo das fotos. */
  legenda?: string;
  /** O papel da Liz no projeto, em poucas palavras. Vira uma etiqueta na página. */
  papel?: string;
  /** Quando foi. Vira uma etiqueta na página. */
  periodo?: string;
  /** Projeto em destaque: o cartão fica maior na página inicial. */
  destaque?: boolean;
}

type Arquivo = MarkdownInstance<Dados>;

export interface Projeto extends Dados {
  slug: string;
  Content: Arquivo['Content'];
}

const arquivos: Record<Idioma, Record<string, Arquivo>> = {
  pt: import.meta.glob<Arquivo>('../content/projetos/pt/*.md', { eager: true }),
  en: import.meta.glob<Arquivo>('../content/projetos/en/*.md', { eager: true }),
};

export function projetos(lang: Idioma): Projeto[] {
  return Object.entries(arquivos[lang])
    .map(([arquivo, mod]) => ({
      slug: arquivo.split('/').pop()!.replace(/\.md$/, ''),
      Content: mod.Content,
      ...mod.frontmatter,
    }))
    .sort((a, b) => a.ordem - b.ordem);
}
