// Regra única de publicação do blog: um artigo está no ar quando não é rascunho
// e a data dele já chegou (horário de São Paulo).
// HOJE=AAAA-MM-DD no ambiente simula outro dia, só para testes locais.
import { readdirSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const blogDir = fileURLToPath(new URL('../src/content/blog/', import.meta.url));

export const diaSaoPaulo = (quando) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date(quando));

export const hoje = () => process.env.HOJE || diaSaoPaulo(Date.now());

export const estaNoAr = (rascunho, data) => !rascunho && data <= hoje();

/** Todos os artigos da pasta, em ordem de data. */
export function artigos() {
  return readdirSync(blogDir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const texto = readFileSync(join(blogDir, f), 'utf8');
      // Artigos da 8links trazem `pubDate` (com hora) no lugar de `data`.
      const pubDate = texto.match(/^pubDate:\s*["']?([^"'\r\n]+)/m)?.[1];
      const data = texto.match(/^data:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1] ?? (pubDate && diaSaoPaulo(pubDate));
      if (!data) throw new Error(`[blog] ${f}: campo "data" ausente (use AAAA-MM-DD)`);
      const slug = f.slice(0, -3);
      const rascunho = /^rascunho:\s*true/m.test(texto);
      return { slug, data, rascunho, noAr: estaNoAr(rascunho, data) };
    })
    .sort((a, b) => a.data.localeCompare(b.data));
}

/** Apaga do build as fotos de artigos que ainda não estão no ar. */
export function removerFotosNaoPublicadas(distDir) {
  const pasta = join(distDir, 'img', 'blog');
  if (!existsSync(pasta)) return 0;
  const ocultos = new Set(artigos().filter((a) => !a.noAr).map((a) => a.slug));
  let total = 0;
  for (const arquivo of readdirSync(pasta)) {
    const slug = arquivo.match(/^(.+?)-(?:capa|\d)(?:-640|-og)?\.(?:webp|jpg)$/)?.[1];
    if (slug && ocultos.has(slug)) {
      rmSync(join(pasta, arquivo));
      total++;
    }
  }
  return total;
}
