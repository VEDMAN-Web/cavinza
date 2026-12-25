import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { perfumeForm } from '@/lib/clean';
import { allPerfumes, hasOriginal } from '@/lib/perfumes';
import { getSettings } from '@/lib/settings';
import { site } from '@/lib/site';
import PerfumeForm from '@/components/admin/PerfumeForm';

export const metadata = { title: 'Edit perfume' };
export default async function Page({ params }) {
  await signedIn();
  const { slug } = await params, list = await allPerfumes(), p = list.find((x) => x.slug === slug), others = list.filter((x) => x !== p);
  if (!p) notFound();
  return <PerfumeForm key={slug} slug={slug} start={perfumeForm(p)} others={others.map(({ slug, name, hidden }) => ({ slug, name, hidden: !!hidden }))} hero={(await getSettings()).hero}
    original={hasOriginal(slug)} usedBy={others.filter((x) => x.pair.slug === slug && !x.hidden).map((x) => x.name)} help={help} host={new URL(site.url).host} />;
}
