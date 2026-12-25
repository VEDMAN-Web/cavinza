import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { getProducts } from '@/lib/products';
import { FAMILY, WHO } from '@/lib/scent';
import PerfumeList from '@/components/admin/PerfumeList';

export const metadata = { title: 'Perfumes' };
export default async function Page() {
  await signedIn();
  const list = (await getProducts()).map((p) => ({ slug: p.slug, name: p.name, price: p.price, inStock: p.inStock, tint: p.look.tint, short: p.short, about: `${FAMILY[p.families[0]][0]}, for ${WHO[p.gender][0].toLowerCase()}` }));
  return <PerfumeList products={list} help={help.perfumes} />;
}
