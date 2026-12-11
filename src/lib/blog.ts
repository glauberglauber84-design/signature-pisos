import { getCollection, type CollectionEntry } from 'astro:content';
import { estaNoAr } from '../../scripts/blog-agenda.mjs';

export type Post = CollectionEntry<'blog'>;

/** Artigos no ar (os agendados ficam de fora até a data), do mais novo para o mais antigo. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => estaNoAr(p.data.rascunho, p.data.data.toISOString().slice(0, 10)));
  return posts.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}

export const formatDate = (d: Date): string =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
