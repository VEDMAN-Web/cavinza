'use client';
import { savePage } from '@/app/admin/actions';
import { SaveBar, useDraft } from './Form';
import PartList from './PartList';
import { Title } from './Parts';

export default function PageForm({ page, title, start, questions, help }) {
  const form = useDraft(start, (d) => savePage(page, d)), { items } = form.draft, one = questions ? 'question' : 'part';
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={title} back={['/admin/pages', 'Back to all pages']} />
      <div className="top0"><Title help={help[questions ? 'questions' : 'policy']}>{items.length === 1 ? `1 ${one}` : `${items.length} ${one}s`}</Title><a className="tl" href={'/' + page} target="_blank">See the page</a></div>
      <PartList items={items} onChange={(next) => form.set({ items: next })} out={form.out} one={one} help={help.links} labels={questions ? ['Question', 'Answer'] : undefined} />
    </form>
  );
}
