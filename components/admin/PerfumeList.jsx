'use client';
import Link from 'next/link';
import { useOptimistic, useState, useTransition } from 'react';
import { movePerfume, setStock } from '@/app/admin/actions';
import { tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import { offline, Switch } from './Form';
import Icon from './Icon';
import { Title } from './Parts';
import Photo from './Photo';

// Shows the result of a tap at once, and puts it back if saving fails.
function after(list, { slug, inStock, by }) {
  if (!by) return list.map((p) => (p.slug === slug ? { ...p, inStock } : p));
  const next = [...list], i = next.findIndex((p) => p.slug === slug);
  [next[i], next[i + by]] = [next[i + by], next[i]];
  return next;
}

export default function PerfumeList({ products, help }) {
  const [list, show] = useOptimistic(products, after), [, go] = useTransition(), [sorting, setSorting] = useState(false), [problem, setProblem] = useState('');
  const change = (c, send) => go(async () => { show(c); const r = await send().catch(offline); setProblem(r.error || ''); });
  return (
    <div className="in">
      <div className="top0"><Title as="h1" help={help}>Perfumes</Title><div className="row"><button className="btn bo" aria-pressed={sorting} onClick={() => setSorting(!sorting)}><Icon name={sorting ? 'tick' : 'sort'} />{sorting ? 'Done' : 'Change the order'}</button><Link className="btn bg" href="/admin/perfumes/new"><Icon name="more" />Add a perfume</Link></div></div>
      <div role="alert">{problem && <p className="err">{problem}</p>}</div>
      <ul className="pfs">{list.map((p, i) => (
        <li key={p.slug} className="glass" style={tint(p.tint)}>
          <span className="no">{i + 1}</span>
          <Link className="lk" href={'/admin/perfumes/' + p.slug}><span className="im"><Photo src={p.pic} /></span><span className="wh"><b>{p.name}{p.hidden && <span className="pill s-cancelled">Hidden</span>}</b><small>{p.about}</small></span><span className="sh">{p.short}</span><span className="pr">{p.price ? rupees(p.price) : 'No price'}</span></Link>
          {sorting ? <span className="mv"><button className="ic" aria-label={`Move ${p.name} up`} disabled={!i} onClick={() => change({ slug: p.slug, by: -1 }, () => movePerfume(p.slug, -1))}><Icon name="up" /></button><button className="ic" aria-label={`Move ${p.name} down`} disabled={i === list.length - 1} onClick={() => change({ slug: p.slug, by: 1 }, () => movePerfume(p.slug, 1))}><Icon name="down" /></button></span>
            : <Switch on={p.inStock} label={p.name + ' in stock'} words={['In stock', 'Sold out']} onFlip={(inStock) => change({ slug: p.slug, inStock }, () => setStock(p.slug, inStock))} />}
        </li>))}</ul>
    </div>
  );
}
