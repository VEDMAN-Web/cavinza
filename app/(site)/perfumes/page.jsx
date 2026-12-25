import { getAll } from '@/lib/content';
import { getProducts } from '@/lib/products';
import { meta } from '@/lib/seo';
import Collection from '@/components/Collection';

export async function generateMetadata() {
  const { title, description } = await getAll();
  return meta({ path: '/perfumes', title, description });
}
export default async function Page() {
  return <Collection c={await getAll()} products={await getProducts()} />;
}
