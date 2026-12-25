'use client';
import { MAX } from '@/lib/clean';
import { Field } from './Form';
import Icon from './Icon';

// Headings with a text under each: add, move, remove and rewrite. id comes before the names of the boxes.
export default function PartList({ id = '', items, onChange: put, out, one, help, labels = ['Heading', 'Text'] }) {
  const type = (i, k) => (e) => put(items.map((it, j) => (j === i ? (k ? [it[0], e.target.value] : [e.target.value, it[1]]) : it)));
  const move = (i, by) => { const next = [...items]; [next[i], next[i + by]] = [next[i + by], next[i]]; put(next); };
  const add = () => { put([...items, ['', '']]); setTimeout(() => document.getElementById(id + 'h' + items.length)?.focus()); };
  const count = (v, max) => <span className={v.length > max ? 'over' : undefined}>{v.length} of {max}</span>;
  return (
    <>
      <ol className="prt">{items.map(([h, t], i) => { const hi = id + 'h' + i, ti = id + 't' + i; return (
        <li key={i} className="glass"><span className="num">{i + 1}</span>
          <span className="mv"><button type="button" className="ic" aria-label={`Move ${one} ${i + 1} up`} disabled={!i} onClick={() => move(i, -1)}><Icon name="up" /></button><button type="button" className="ic" aria-label={`Move ${one} ${i + 1} down`} disabled={i === items.length - 1} onClick={() => move(i, 1)}><Icon name="down" /></button><button type="button" className="tl" disabled={items.length === 1} onClick={() => put(items.filter((x, j) => j !== i))}>Remove</button></span>
          <Field label={labels[0]} id={hi} error={out} note={count(h, MAX.heading)}><textarea id={hi} rows={1} value={h} onChange={type(i, 0)} aria-invalid={out.field === hi || undefined} /></Field>
          <Field label={labels[1]} id={ti} help={help} error={out} note={count(t, MAX.text)}><textarea id={ti} rows={3} value={t} onChange={type(i, 1)} aria-invalid={out.field === ti || undefined} /></Field></li>); })}</ol>
      <button type="button" className="btn bo add" onClick={add}><Icon name="more" />Add {one === 'idea' ? 'an' : 'a'} {one}</button>
    </>
  );
}
