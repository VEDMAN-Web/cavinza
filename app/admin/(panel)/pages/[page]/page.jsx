import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { getSettings } from '@/lib/settings';
import PageForm from '@/components/admin/PageForm';

export const metadata = { title: 'Edit page' };
export default async function Page({ params }) {
  await signedIn();
  const { page } = await params, { faqs, policies } = await getSettings(), questions = page === 'questions';
  if (!questions && !Object.hasOwn(policies, page)) notFound();
  return <PageForm key={page} page={page} title={questions ? 'Questions and answers' : policies[page].name} start={{ items: questions ? faqs : policies[page].body }} questions={questions} help={help} />;
}
