import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { EMPTY } from '@/lib/clean';
import { allPerfumes } from '@/lib/perfumes';
import { site } from '@/lib/site';
import PerfumeForm from '@/components/admin/PerfumeForm';

export const metadata = { title: 'New perfume' };
export default async function Page() {
  await signedIn();
  return <PerfumeForm slug="" start={EMPTY} others={(await allPerfumes()).map(({ slug, name, hidden }) => ({ slug, name, hidden: !!hidden }))} hero={[]} original={false} usedBy={[]} help={help} host={new URL(site.url).host} />;
}
