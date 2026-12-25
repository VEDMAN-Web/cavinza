import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { allPerfumes, picOf } from '@/lib/perfumes';
import { FAMILY, WHO } from '@/lib/scent';
import PerfumeList from '@/components/admin/PerfumeList';

export const metadata = { title: 'Perfumes' };
export default async function Page() {
  await signedIn();
  const about = (p) => [FAMILY[p.families[0]]?.[0], WHO[p.gender] && `for ${WHO[p.gender][0].toLowerCase()}`].filter(Boolean).join(', ') || 'Not finished yet';
  const list = (await allPerfumes()).map((p) => ({ slug: p.slug, name: p.name, price: p.price, inStock: p.inStock, hidden: !!p.hidden, tint: p.look.tint, pic: picOf(p), short: p.short, about: about(p) }));
  return <PerfumeList products={list} help={help.perfumes} />;
}
