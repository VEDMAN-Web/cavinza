import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { original, pages } from '@/content/pages';
import { signedIn } from '@/lib/admin';
import { getPage } from '@/lib/content';
import { allPerfumes } from '@/lib/perfumes';
import { getSettings } from '@/lib/settings';
import { site } from '@/lib/site';
import ContentForm from '@/components/admin/ContentForm';
import PageForm from '@/components/admin/PageForm';

export const metadata = { title: 'Edit page' };
export default async function Page({ params }) {
  await signedIn();
  const { page } = await params, def = Object.hasOwn(pages, page) && pages[page];
  if (def) return <ContentForm key={page} id={page} name={def.name} parts={def.parts} sort={def.sort} start={await getPage(page)} first={original(page)} view={def.path} back={['/admin/pages', 'Back to all pages']} help={help} host={new URL(site.url).host} perfumes={(await allPerfumes()).map(({ slug, name, hidden }) => ({ slug, name, hidden: !!hidden }))} />;
  const { faqs, policies } = await getSettings(), questions = page === 'questions';
  if (!questions && !Object.hasOwn(policies, page)) notFound();
  return <PageForm key={page} page={page} title={questions ? 'Questions and answers' : policies[page].name} start={{ items: questions ? faqs : policies[page].body }} questions={questions} help={help} />;
}
