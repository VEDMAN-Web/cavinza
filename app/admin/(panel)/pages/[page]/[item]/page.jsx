import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { allPerfumes as everyPerfume, collections } from '@/content/collections';
import { posts } from '@/content/journal';
import { notes } from '@/content/notes';
import { kinds } from '@/content/pages';
import { signedIn } from '@/lib/admin';
import { allNotes, allPosts, getAll, getCollections } from '@/lib/content';
import { allPerfumes } from '@/lib/perfumes';
import { site } from '@/lib/site';
import { EMPTY, partsOf, toForm } from '@/lib/words';
import ContentForm from '@/components/admin/ContentForm';

export const metadata = { title: 'Edit page' };
const NOW = { journal: allPosts, notes: allNotes, collections: async () => [{ ...(await getAll()), slug: 'all' }, ...(await getCollections())] };
const FIRST = { journal: posts, notes, collections: [{ ...everyPerfume, slug: 'all' }, ...collections] };

// One guide, note or collection, or an empty one to fill in.
export default async function Page({ params }) {
  await signedIn();
  const { page: kind, item: slug } = await params, k = Object.hasOwn(kinds, kind) && kinds[kind], fresh = slug === 'new' && !k.fixed;
  if (!k) notFound();
  const find = (list) => list.find((x) => x.slug === slug), now = fresh ? null : find(await NOW[kind]()), was = fresh ? null : find(FIRST[kind]);
  if (!fresh && !now) notFound();
  const parts = partsOf(kind, slug), keys = parts.flatMap((p) => Object.keys(p.fields)), form = (x) => { const f = toForm[kind](x); return Object.fromEntries(keys.map((key) => [key, f[key]])); };
  const start = fresh ? { slug: '', ...EMPTY[kind] } : { ...form(now), ...(!k.fixed && { hidden: !!now.hidden }) };
  return <ContentForm key={slug} kind={kind} id={fresh ? '' : slug} name={k.one[0].toUpperCase() + k.one.slice(1)} parts={parts} start={start} first={was ? { ...form(was), ...(!k.fixed && { hidden: start.hidden }) } : null} canHide={!k.fixed} canRemove={!k.fixed}
    view={slug === 'all' ? '/perfumes' : k.path} back={['/admin/pages?show=' + kind, 'Back to the list']} help={help} host={new URL(site.url).host} perfumes={(await allPerfumes()).map(({ slug: s, name, hidden }) => ({ slug: s, name, hidden: !!hidden }))} />;
}
