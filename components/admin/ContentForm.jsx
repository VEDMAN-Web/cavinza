'use client';
import { useRouter } from 'next/navigation';
import { Fragment, useState, useTransition } from 'react';
import { createItem, removeItem, saveContent, saveItem } from '@/app/admin/actions';
import { webAddress } from '@/lib/clean';
import { LONG } from '@/lib/words';
import Ask from './Ask';
import { Field, offline, SaveBar, Switch, useDraft } from './Form';
import Icon from './Icon';
import { Title } from './Parts';
import PartList from './PartList';
import { Ingredients, Moods, Upload } from './Pictures';

const GOOD = { title: 60, about: 160 }; // Google usually cuts longer text
const ROWS = { text: 3, about: 3 };
const srcOf = (v) => (/^scene-/.test(v) ? `/img/${v}-760.webp` : `/media/${v}-760.webp`);

// One box on the screen, drawn by its kind.
function Box({ id, type, label, value, first, set, out, perfumes, help }) {
  const kind = type.replace('?', ''), put = (v) => set({ [id]: v }), common = { id, value, onChange: (e) => put(e.target.value), 'aria-invalid': out.field === id || undefined };
  if (kind === 'list') return <div className="stack" style={{ gap: 10 }}><PartList id={id + '-'} items={value} onChange={put} out={out} one={label} help={help.links} />{out.field === id + '-' && <p className="err">{out.error}</p>}</div>;
  if (kind === 'perfume') return <Field label={label} id={id} error={out}><select {...common}>{perfumes.map((p) => <option key={p.slug} value={p.slug}>{p.name}{p.hidden ? ' (hidden)' : ''}</option>)}</select></Field>;
  if (kind === 'perfumes') return (
    <div className="fld" role="group" aria-label={label}><div className="lb"><span>{label}</span><span className="nt">{value.length} chosen</span></div>
      <div className="chs">{perfumes.map((p) => { const on = value.includes(p.slug); return <button key={p.slug} type="button" className={on ? 'chip on' : 'chip'} aria-pressed={on} disabled={!on && value.length > 7} onClick={() => put(on ? value.filter((x) => x !== p.slug) : [...value, p.slug])}>{p.name}</button>; })}</div>
      {out.field === id && <p className="err">{out.error}</p>}</div>);
  if (kind === 'ingredient') return <div className="fld"><div className="lb"><span>{label}</span></div><Ingredients label={label.toLowerCase()} id={id} value={[value]} error={out} onPick={([v]) => put(v)} max={1} /></div>;
  if (kind === 'mood') return <Moods value={value} onPick={put} />;
  if (kind === 'picture') return (
    <div className="fld"><div className="lb"><span>{label}</span></div>
      <div className="shot"><img src={srcOf(value)} width="760" height="460" alt="" />
        <div className="stack"><Upload id={id} label="picture" has page onDone={put} />{value !== first && <button type="button" className="tl" onClick={() => put(first)}>Use the original picture again</button>}<p className="j">{help.picture}</p></div></div>
      {out.field === id && <p className="err">{out.error}</p>}</div>);
  const most = GOOD[kind] || LONG[kind], note = <span className={value.length > most ? 'over' : undefined}>{value.length} of {most}</span>;
  return <Field label={label} id={id} error={out} note={note} help={id === 'match' ? help.match : id.endsWith('Alt') ? help.pictureAlt : kind === 'text' ? help.links : undefined}>{ROWS[kind] ? <textarea {...common} rows={ROWS[kind]} /> : <input {...common} type="text" />}</Field>;
}

// Edits a page (kind is empty) or one guide, note or collection.
// first: the words the website started with, or null when there is no earlier version.
export default function ContentForm({ kind, id, name, parts, start, first, view, perfumes, help, host, sort, canHide, canRemove, back }) {
  const router = useRouter(), fresh = kind && !id, [own, setOwn] = useState(false), [asking, setAsking] = useState(false), [problem, setProblem] = useState(''), [, go] = useTransition();
  const form = useDraft(start, async (d) => {
    if (!kind) return saveContent(id, d);
    if (id) return saveItem(kind, id, d);
    const r = await createItem(kind, d);
    if (r.slug) router.replace(`/admin/pages/${kind}/${r.slug}`);
    return r.error ? r : { saved: d };
  });
  const { draft, out } = form, address = id && kind ? id : draft.slug, path = view.endsWith('/') && kind ? view + (address || '...') : view;
  const set = (c) => form.set({ ...c, ...(fresh && !own && 'heading' in c && { slug: webAddress(c.heading) }) });
  const order = sort ? [...draft.order.map((x) => parts.find((p) => p.id === x)), ...parts.filter((p) => !draft.order.includes(p.id))] : parts;
  const move = (i, by) => { const next = [...draft.order]; [next[i], next[i + by]] = [next[i + by], next[i]]; form.set({ order: next }); };
  const flip = (x, on) => form.set({ off: on ? draft.off.filter((y) => y !== x) : [...draft.off, x] });
  const remove = () => { setAsking(false); go(async () => { const r = await removeItem(kind, id).catch(offline); if (r.error) setProblem(r.error); else router.replace(back[0]); }); };
  const webBox = fresh && <section className="glass pn"><Field label="Web address" id="slug" help={help.newAddress} error={out}><div className="pre"><span>{view}</span><input id="slug" value={draft.slug} type="text" autoCapitalize="none" spellCheck={false} aria-invalid={out.field === 'slug' || undefined} onChange={(e) => { setOwn(true); form.set({ slug: e.target.value.toLowerCase().replace(/\s/g, '-') }); }} /></div></Field></section>;
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={(kind && draft.heading) || name} back={back} />
      <div className="top0"><Title help={sort ? help.sections : fresh ? undefined : help.words}>{sort ? 'Sections, from top to bottom' : fresh ? 'It starts hidden, so you can finish it first' : 'What the page says'}</Title>
        <div className="row">{canHide && !fresh && <Switch on={!draft.hidden} label="Shown on the website" words={['Shown', 'Hidden']} onFlip={(on) => form.set({ hidden: !on })} />}{!fresh && !draft.hidden && <a className="tl" href={path} target="_blank">See the page</a>}</div></div>
      {order.map((p, i) => {
        const moves = sort && draft.order.includes(p.id), off = moves && draft.off.includes(p.id), wrong = Object.keys(p.fields).some((k) => out.field === k || out.field?.startsWith(k + '-'));
        const boxes = <div className="bxs">{Object.entries(p.fields).map(([k, [type, label, was]]) => <div key={k} className={'k-' + type.replace('?', '')}><Box id={k} type={type} label={label} value={draft[k]} first={was} set={set} out={out} perfumes={perfumes} help={help} /></div>)}</div>;
        const google = p.id === 'search' && <div className="ggl" aria-label="How it looks in Google"><span>{host}{path.replaceAll('/', ' › ').replace(/ › $/, '')}</span><b>{draft.title || 'Google title'}</b><p>{draft.description || 'Google description'}</p></div>;
        if (!sort) return <Fragment key={p.id}><section className="glass pn"><div className="hd"><Title help={p.id === 'search' ? help.google : undefined}>{p.name}</Title></div>{google}{boxes}</section>{i === 0 && webBox}</Fragment>;
        // Long pages show their sections closed. One with a mistake opens by itself.
        return (
          <section key={p.id} className={off ? 'glass pn sct off' : 'glass pn sct'}>
            <details open={wrong || undefined}><summary><span className="num">{moves ? i + 1 : 'G'}</span><b>{p.name}</b><span className="tl">Change<Icon name="down" /></span></summary>{google}{boxes}</details>
            {moves && <div className="mv"><Switch on={!off} label={p.name + ' on the home page'} words={['Shown', 'Hidden']} onFlip={(on) => flip(p.id, on)} /><button type="button" className="ic" aria-label={`Move ${p.name} up`} disabled={!i} onClick={() => move(i, -1)}><Icon name="up" /></button><button type="button" className="ic" aria-label={`Move ${p.name} down`} disabled={i === draft.order.length - 1} onClick={() => move(i, 1)}><Icon name="down" /></button></div>}
          </section>);
      })}
      <div className="row endr">
        {first && JSON.stringify(first) !== JSON.stringify(draft) && <button type="button" className="tl" onClick={() => form.set(first)}>Bring back the first version</button>}
        {canRemove && !fresh && <button type="button" className="tl" onClick={() => setAsking(true)}>Remove this {name.toLowerCase()}</button>}
      </div>
      <div role="alert">{problem && <p className="err">{problem}</p>}</div>
      {canRemove && <Ask open={asking} title={`Remove ${draft.heading}?`} text="It leaves the website and cannot be brought back. If you may need it later, switch it to Hidden instead." yes="Remove it" no="Keep it" onYes={remove} onClose={() => setAsking(false)} />}
    </form>
  );
}
