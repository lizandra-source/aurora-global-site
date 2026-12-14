import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// O endereço do site se resolve sozinho:
// 1. Com domínio próprio: o arquivo public/CNAME guarda o domínio, em uma linha só
//    (por exemplo: auroraglobal.com). O site é montado para esse endereço.
// 2. Sem esse arquivo, publicado pelo GitHub: o endereço é usuario.github.io/repositorio.
// 3. No computador (npm run dev ou npm run build): sem endereço fixo.
const arquivoDominio = new URL('./public/CNAME', import.meta.url);
const dominio = existsSync(arquivoDominio) ? readFileSync(arquivoDominio, 'utf8').trim() : '';
const [dono, repositorio] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const noGitHub = process.env.GITHUB_ACTIONS === 'true' && dono && repositorio;

export default defineConfig(
  dominio
    ? { site: `https://${dominio}` }
    : noGitHub
      ? { site: `https://${dono}.github.io`, base: `/${repositorio}` }
      : {},
);
