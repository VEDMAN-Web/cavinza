import { allPerfumes } from '@/content/collections';
import { getProducts } from '@/lib/products';
import { meta } from '@/lib/seo';
import Collection from '@/components/Collection';

export const metadata = meta({ path: '/perfumes', title: allPerfumes.title, description: allPerfumes.description });
export default async function Page() {
  return <Collection c={allPerfumes} products={await getProducts()} />;
}
