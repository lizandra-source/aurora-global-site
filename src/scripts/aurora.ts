// A aurora: move o gradiente vivo e cuida do menu.
// O gradiente lê duas variáveis de CSS, --x e --y (veja .viva em src/styles/global.css).
// Na página inteira elas seguem o ponteiro com atraso, respiram sozinhas quando ele para
// e mudam de fase conforme a rolagem.
// Quando o cursor passa por cima de uma peça com aurora, a cor passa a seguir o cursor
// dentro dela, e o nome, as etiquetas e o botão se deixam puxar de leve.
// Com movimento reduzido no sistema, tudo fica parado.

const raiz = document.documentElement;
const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let x = 0.32;
let y = 0.38;
let alvoX = x;
let alvoY = y;
let ultimoGesto = -1e9;

function pinta(px: number, py: number) {
  raiz.style.setProperty('--x', `${(px * 100).toFixed(2)}%`);
  raiz.style.setProperty('--y', `${(py * 100).toFixed(2)}%`);
}

// Peças em que a cor segue o cursor de perto, e as que também se deixam puxar.
const SEGUE = '.viva, .viva-texto, .marca, .chip, .botao, .cartao, .foto';
const PUXA = '.marca, .chip, .botao';
const FORCA = 4; // quantos pixels a peça anda, no máximo

interface Seguidor {
  x: number;
  y: number;
  alvoX: number;
  alvoY: number;
  dx: number;
  dy: number;
  dentro: boolean;
  puxa: boolean;
}

const seguidores = new Map<HTMLElement, Seguidor>();

function acompanha(e: PointerEvent) {
  if (calmo || e.pointerType === 'touch') return;
  const peca = e.target instanceof Element ? e.target.closest<HTMLElement>(SEGUE) : null;
  for (const [el, s] of seguidores) if (el !== peca) s.dentro = false;
  if (!peca) return;
  const caixa = peca.getBoundingClientRect();
  if (!caixa.width || !caixa.height) return;
  let s = seguidores.get(peca);
  if (!s) {
    s = { x, y, alvoX: x, alvoY: y, dx: 0, dy: 0, dentro: true, puxa: peca.matches(PUXA) };
    seguidores.set(peca, s);
  }
  s.dentro = true;
  s.alvoX = (e.clientX - caixa.left) / caixa.width;
  s.alvoY = (e.clientY - caixa.top) / caixa.height;
}

function solta() {
  for (const s of seguidores.values()) s.dentro = false;
}

function moveSeguidores() {
  for (const [el, s] of seguidores) {
    // Fora da peça, ela volta devagar para o ritmo da página.
    if (!s.dentro) {
      s.alvoX = x;
      s.alvoY = y;
    }
    s.x += (s.alvoX - s.x) * 0.16;
    s.y += (s.alvoY - s.y) * 0.16;
    el.style.setProperty('--x', `${(s.x * 100).toFixed(2)}%`);
    el.style.setProperty('--y', `${(s.y * 100).toFixed(2)}%`);
    if (s.puxa) {
      const paraX = s.dentro ? (s.alvoX - 0.5) * 2 * FORCA : 0;
      const paraY = s.dentro ? (s.alvoY - 0.5) * 2 * FORCA : 0;
      s.dx += (paraX - s.dx) * 0.16;
      s.dy += (paraY - s.dy) * 0.16;
      el.style.setProperty('--dx', `${s.dx.toFixed(2)}px`);
      el.style.setProperty('--dy', `${s.dy.toFixed(2)}px`);
    }
    const chegou = Math.abs(s.x - x) < 0.004 && Math.abs(s.y - y) < 0.004 && Math.abs(s.dx) < 0.05 && Math.abs(s.dy) < 0.05;
    if (!s.dentro && chegou) {
      for (const nome of ['--x', '--y', '--dx', '--dy']) el.style.removeProperty(nome);
      seguidores.delete(el);
    }
  }
}

function mira(e: PointerEvent) {
  alvoX = e.clientX / window.innerWidth;
  alvoY = e.clientY / window.innerHeight;
  ultimoGesto = performance.now();
  if (calmo) pinta(alvoX, alvoY);
}

function quadro(agora: number) {
  if (agora - ultimoGesto > 1400) {
    const altura = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const rolagem = window.scrollY / altura;
    alvoX = 0.5 + 0.36 * Math.sin(agora / 3300 + rolagem * 5);
    alvoY = 0.5 + 0.32 * Math.cos(agora / 4700 + rolagem * 3);
  }
  x += (alvoX - x) * 0.05;
  y += (alvoY - y) * 0.05;
  pinta(x, y);
  moveSeguidores();
  window.requestAnimationFrame(quadro);
}

window.addEventListener('pointermove', mira, { passive: true });
window.addEventListener('pointerdown', mira, { passive: true });
window.addEventListener('pointermove', acompanha, { passive: true });
document.documentElement.addEventListener('pointerleave', solta);
window.addEventListener('blur', solta);
if (!calmo) window.requestAnimationFrame(quadro);

// Em telas de toque não existe "passar o mouse": o cartão acende quando chega ao meio da tela.
if (window.matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
  const olho = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) entrada.target.classList.toggle('aceso', entrada.isIntersecting);
    },
    { rootMargin: '-38% 0px -38% 0px' },
  );
  document.querySelectorAll('[data-acende]').forEach((el) => olho.observe(el));
}

// Menu em tela cheia
const menu = document.getElementById('menu');
const abre = document.getElementById('abre-menu');
const fecha = document.getElementById('fecha-menu');

function abrir() {
  if (!menu || !abre) return;
  menu.hidden = false;
  abre.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  fecha?.focus();
}

function fechar() {
  if (!menu || !abre) return;
  menu.hidden = true;
  abre.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

abre?.addEventListener('click', abrir);
fecha?.addEventListener('click', () => {
  fechar();
  abre?.focus();
});
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', fechar));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu && !menu.hidden) {
    fechar();
    abre?.focus();
  }
});
