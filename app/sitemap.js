import { collections } from '@/content/collections';
import { policies } from '@/content/help';
import { getNotes, getPosts } from '@/lib/content';
import { getProducts } from '@/lib/products';
import { site } from '@/lib/site';

export const revalidate = 60;
export default async function sitemap() {
  const url = (path, extra) => ({ url: site.url + path, ...extra });
  return [
    ...['/', '/perfumes', '/perfume-notes', '/scent-finder', '/gifts', '/our-story', '/perfume-shop-vapi', '/journal', '/questions', '/contact'].map((p) => url(p === '/' ? '' : p)),
    ...collections.map((c) => url('/perfumes/' + c.slug)),
    ...(await getProducts()).map((p) => url('/perfumes/' + p.slug, { images: [`${site.url}${p.photos ? `/media/${p.photos.front}` : `/img/${p.slug}`}.webp`] })),
    ...(await getNotes()).map((n) => url('/perfume-notes/' + n.slug)),
    ...(await getPosts()).map((a) => url('/journal/' + a.slug, { lastModified: a.updated || a.date })),
    ...Object.keys(policies).map((s) => url('/' + s)),
  ];
}
