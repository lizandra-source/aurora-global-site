// Todos os textos fixos do site, nas duas línguas.
// Para mudar uma frase, mude aqui. Os textos de cada projeto ficam em src/content/projetos.

export type Idioma = 'pt' | 'en';

export const outro: Record<Idioma, Idioma> = { pt: 'en', en: 'pt' };

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Monta um endereço dentro do site, na língua pedida. caminho('pt', 'projetos/reloca') -> /projetos/reloca/ */
export function caminho(lang: Idioma, resto = ''): string {
  const prefixo = lang === 'en' ? '/en' : '';
  const limpo = resto.replace(/^\/|\/$/g, '');
  if (limpo.startsWith('#')) return `${base}${prefixo}/${limpo}`;
  return `${base}${prefixo}/${limpo}${limpo ? '/' : ''}`;
}

/** Endereço de um arquivo da pasta public. arquivo('/fotos/x.jpg') -> /fotos/x.jpg */
export function arquivo(src: string): string {
  return /^https?:/.test(src) ? src : `${base}/${src.replace(/^\//, '')}`;
}

/** Pasta das páginas de projeto em cada língua. */
export const pastaProjetos: Record<Idioma, string> = { pt: 'projetos', en: 'projects' };

export const ui = {
  pt: {
    html: 'pt-BR',
    titulo: 'Aurora Global: comunidade, produção e direção criativa',
    descricao: 'Estúdio de comunidade, produção e direção criativa. Onde os movimentos começam.',
    menu: 'menu',
    fechar: 'fechar',
    nav: { inicio: 'início', projetos: 'projetos', servicos: 'serviços', sobre: 'sobre', contato: 'contato' },
    abertura: 'onde os movimentos começam.',
    faz: {
      antes: 'Todo movimento tem uma ',
      destaque: 'primeira hora.',
      depois: ' A gente trabalha nela.',
      segunda: 'Juntamos criatividade e mercado para tirar ideias do papel e colocar gente em volta delas.',
      botao: 'vamos começar algo',
    },
    projetos: { titulo: 'projetos', ver: 'ver o projeto', voltar: 'todos os projetos' },
    servicos: [
      { nome: 'comunidade', frase: 'Consultoria e gestão de comunidades.' },
      { nome: 'produção', frase: 'Produção geral de projetos.' },
      { nome: 'direção criativa', frase: 'Conceito, narrativa e olhar.' },
    ],
    sobre: {
      rotulo: 'sobre',
      um: 'A Aurora Global é o estúdio de Lizandra da Silva, a Liz: community manager, produtora e diretora criativa.',
      dois: 'Ela vem da produção audiovisual e de projetos culturais no Brasil e na Europa, e fundou o All Women in the World.',
      tres: 'Hoje junta isso com produto: é certificada em Product Management, estuda experiência do cliente e lidera as operações da Reloca, em português, espanhol e inglês.',
    },
    contato: {
      titulo: 'vamos começar algo?',
      linhas: [
        { rotulo: 'para conversar', valor: 'e-mail a definir' },
        { rotulo: 'para acompanhar', valor: 'instagram a definir' },
        { rotulo: 'para contratar', valor: 'linkedin a definir' },
      ],
      nota: 'Contatos provisórios.',
    },
    provisorio: 'Texto provisório.',
    idioma: 'Idioma',
  },
  en: {
    html: 'en',
    titulo: 'Aurora Global: community, production and creative direction',
    descricao: 'A studio for community, production and creative direction. Where movements begin.',
    menu: 'menu',
    fechar: 'close',
    nav: { inicio: 'home', projetos: 'projects', servicos: 'services', sobre: 'about', contato: 'contact' },
    abertura: 'where movements begin.',
    faz: {
      antes: 'Every movement has a ',
      destaque: 'first hour.',
      depois: ' That is where we work.',
      segunda: 'We bring creativity and market together to get ideas off the page and gather people around them.',
      botao: "let's start something",
    },
    projetos: { titulo: 'projects', ver: 'see the project', voltar: 'all projects' },
    servicos: [
      { nome: 'community', frase: 'Community consulting and management.' },
      { nome: 'production', frase: 'End-to-end project production.' },
      { nome: 'creative direction', frase: 'Concept, narrative and point of view.' },
    ],
    sobre: {
      rotulo: 'about',
      um: 'Aurora Global is the studio of Lizandra da Silva, Liz: community manager, producer and creative director.',
      dois: 'She comes from audiovisual production and cultural projects in Brazil and Europe, and founded All Women in the World.',
      tres: 'Today she brings that into product: she is certified in Product Management, studies customer experience and leads operations at Reloca, in Portuguese, Spanish and English.',
    },
    contato: {
      titulo: 'shall we start something?',
      linhas: [
        { rotulo: 'to talk', valor: 'email to be defined' },
        { rotulo: 'to follow', valor: 'instagram to be defined' },
        { rotulo: 'to hire', valor: 'linkedin to be defined' },
      ],
      nota: 'Placeholder contacts.',
    },
    provisorio: 'Placeholder text.',
    idioma: 'Language',
  },
} as const;
