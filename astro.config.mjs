import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { artigos, removerFotosNaoPublicadas } from './scripts/blog-agenda.mjs';

const site = process.env.PUBLIC_SITE_URL || 'https://signaturepisos.com.br';

// /blog/ só entra no sitemap quando houver artigo publicado (antes disso fica noindex).
const hasPosts = artigos().some((a) => a.noAr);

// O Astro copia public/ inteira; as fotos de artigos agendados saem do build.
const fotosAgendadas = {
  name: 'fotos-agendadas',
  hooks: { 'astro:build:done': ({ dir }) => removerFotosNaoPublicadas(fileURLToPath(dir)) },
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [fotosAgendadas, sitemap({ filter: (page) => !page.includes('/404') && (hasPosts || !page.endsWith('/blog/')) })],
  vite: { plugins: [tailwindcss()] },
});
