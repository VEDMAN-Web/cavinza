import { hy } from './hy';
import { getProducts } from './products';
import { collectionBySlug } from '@/content/collections';

// Links to perfumes always show the perfume's current name.
// A perfume that is hidden loses its link, so nobody lands on a missing page.
async function names(text) {
  const products = await getProducts();
  return text.replace(/\[([^\]]+)\]\(\/perfumes\/([\w-]+)\)/g, (all, label, slug) => {
    if (collectionBySlug[slug]) return all;
    const p = products.find((x) => x.slug === slug);
    return p ? `[${p.name}](/perfumes/${slug})` : label;
  });
}
export const ready = async (text) => hy(await names(text));
export const readyFaq = (list) => Promise.all(list.map(async ([q, a]) => [q, await ready(a)]));
