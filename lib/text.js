import { hy } from './hy';
import { getProducts } from './products';
import { getNotes, getPosts } from './content';
import { collectionBySlug } from '@/content/collections';

// Links to perfumes always show the perfume's current name.
// A perfume, guide or note that is hidden loses its link, so nobody lands on a missing page.
async function names(text) {
  if (!text.includes('](/')) return text;
  const products = await getProducts(), there = { journal: await getPosts(), 'perfume-notes': await getNotes() };
  return text.replace(/\[([^\]]+)\]\(\/(journal|perfume-notes)\/([\w-]+)\)/g, (all, label, kind, slug) => (there[kind].some((x) => x.slug === slug) ? all : label)).replace(/\[([^\]]+)\]\(\/perfumes\/([\w-]+)\)/g, (all, label, slug) => {
    if (collectionBySlug[slug]) return all;
    const p = products.find((x) => x.slug === slug);
    return p ? `[${p.name}](/perfumes/${slug})` : label;
  });
}
export const ready = async (text) => hy(await names(text));
export const readyFaq = (list) => Promise.all(list.map(async ([q, a]) => [q, await ready(a)]));
