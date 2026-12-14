// A aurora: move o gradiente vivo e cuida do menu.
// O gradiente lê duas variáveis de CSS, --x e --y (veja .viva em src/styles/global.css).
// Aqui elas seguem o ponteiro com atraso, respiram sozinhas quando ele para
// e mudam de fase conforme a rolagem. Com movimento reduzido no sistema, ficam paradas.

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
  window.requestAnimationFrame(quadro);
}

window.addEventListener('pointermove', mira, { passive: true });
window.addEventListener('pointerdown', mira, { passive: true });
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
