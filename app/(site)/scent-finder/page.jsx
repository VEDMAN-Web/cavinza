import { Suspense } from 'react';
import { getProducts } from '@/lib/products';
import { ready } from '@/lib/text';
import { getPage } from '@/lib/content';
import { crumbs, Data, meta } from '@/lib/seo';
import { Finder, Quiz } from '@/components/Finder';

export async function generateMetadata() {
  const { title, description } = await getPage('scent-finder');
  return meta({ path: '/scent-finder', title, description });
}
export default async function Page() {
  const t = await getPage('scent-finder');
  const about = Object.fromEntries(await Promise.all((await getProducts()).map(async (p) => [p.slug, await ready(p.description)]))), help = await Promise.all([t.help1, t.help2, t.help3].map(ready));
  return <div className="in"><Data items={[crumbs([['Scent finder', '/scent-finder']])]} /><section className="top dk bl" style={{ minHeight: 560 }}><div className="w"><Suspense fallback={<Quiz help={help} about={about} />}><Finder help={help} about={about} /></Suspense></div></section></div>;
}
