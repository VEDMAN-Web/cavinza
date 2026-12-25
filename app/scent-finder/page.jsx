import { Suspense } from 'react';
import { getProducts } from '@/lib/products';
import { ready } from '@/lib/text';
import { crumbs, Data, meta } from '@/lib/seo';
import { Finder, Quiz } from '@/components/Finder';

export const metadata = meta({ path: '/scent-finder', title: 'Perfume Quiz: Find Your Signature Scent | Cavinza', description: 'Not sure which perfume to buy? Answer three quick questions about who, when and what you love, and we will match you with one Cavinza perfume.' });
const HELP = [
  'There are no wrong answers here. Choose the person who will be wearing it most often, and we will take care of the rest.',
  'Perfume behaves differently through the day. Light scents love the morning, and richer ones wake up after dark.',
  'Go with your first instinct. Think of a smell that always makes you slow down and breathe in a little deeper.',
];
export default async function Page() {
  const about = Object.fromEntries(await Promise.all((await getProducts()).map(async (p) => [p.slug, await ready(p.description)]))), help = await Promise.all(HELP.map(ready));
  return <div className="in"><Data items={[crumbs([['Scent finder', '/scent-finder']])]} /><section className="top dk bl" style={{ minHeight: 560 }}><div className="w"><Suspense fallback={<Quiz help={help} about={about} />}><Finder help={help} about={about} /></Suspense></div></section></div>;
}
