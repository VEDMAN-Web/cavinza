'use client';
import { savePage } from '@/app/admin/actions';
import { MAX } from '@/lib/clean';
import { Field, SaveBar, useDraft } from './Form';
import Icon from './Icon';
import { Title } from './Parts';

export default function PageForm({ page, title, start, questions, help }) {
  const form = useDraft(start, (d) => savePage(page, d)), { set, out } = form, { items } = form.draft, one = questions ? 'question' : 'part';
  const put = (next) => set({ items: next });
  const type = (i, k) => (e) => put(items.map((it, j) => (j === i ? (k ? [it[0], e.target.value] : [e.target.value, it[1]]) : it)));
  const move = (i, by) => { const next = [...items]; [next[i], next[i + by]] = [next[i + by], next[i]]; put(next); };
  const add = () => { put([...items, ['', '']]); setTimeout(() => document.getElementById('h' + items.length)?.focus()); };
  const count = (v, max) => <span className={v.length > max ? 'over' : undefined}>{v.length} of {max}</span>;
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={title} back={['/admin/pages', 'Back to all pages']} />
      <div className="top0"><Title help={help[questions ? 'questions' : 'policy']}>{items.length === 1 ? `1 ${one}` : `${items.length} ${one}s`}</Title>
        <div className="row"><a className="tl" href={'/' + page} target="_blank">See the page</a><button type="button" className="btn bo" onClick={add}><Icon name="more" />Add a {one}</button></div></div>
      <ol className="prt">{items.map(([h, t], i) => (
        <li key={i} className="glass"><span className="num">{i + 1}</span>
          <span className="mv"><button type="button" className="ic" aria-label={`Move ${one} ${i + 1} up`} disabled={!i} onClick={() => move(i, -1)}><Icon name="up" /></button><button type="button" className="ic" aria-label={`Move ${one} ${i + 1} down`} disabled={i === items.length - 1} onClick={() => move(i, 1)}><Icon name="down" /></button><button type="button" className="tl" disabled={items.length === 1} onClick={() => put(items.filter((x, j) => j !== i))}>Remove</button></span>
          <Field label={questions ? 'Question' : 'Heading'} id={'h' + i} error={out} note={count(h, MAX.heading)}><textarea id={'h' + i} rows={1} value={h} onChange={type(i, 0)} aria-invalid={out.field === 'h' + i || undefined} /></Field>
          <Field label={questions ? 'Answer' : 'Text'} id={'t' + i} help={help.links} error={out} note={count(t, MAX.text)}><textarea id={'t' + i} rows={3} value={t} onChange={type(i, 1)} aria-invalid={out.field === 't' + i || undefined} /></Field></li>))}</ol>
    </form>
  );
}
