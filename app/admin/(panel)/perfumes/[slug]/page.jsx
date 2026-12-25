import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { perfumeForm } from '@/lib/clean';
import { getProducts } from '@/lib/products';
import { site } from '@/lib/site';
import PerfumeForm from '@/components/admin/PerfumeForm';

export const metadata = { title: 'Edit perfume' };
export default async function Page({ params }) {
  await signedIn();
  const { slug } = await params, products = await getProducts(), p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return <PerfumeForm key={slug} slug={slug} look={p.look.tint} start={perfumeForm(p)} others={products.filter((x) => x !== p).map((x) => [x.slug, x.name])} help={help} host={new URL(site.url).host} />;
}
