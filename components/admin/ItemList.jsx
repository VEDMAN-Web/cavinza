'use client';
import Link from 'next/link';
import { useOptimistic, useState, useTransition } from 'react';
import { moveItem } from '@/app/admin/actions';
import { icon } from '@/lib/scent';
import { offline } from './Form';
import Icon from './Icon';

const after = (list, [i, by]) => { const next = [...list]; [next[i], next[i + by]] = [next[i + by], next[i]]; return next; };

// Guides, notes or collections. Guides and notes can change places.
export default function ItemList({ kind, items, sort }) {
  const [list, show] = useOptimistic(items, after), [, go] = useTransition(), [problem, setProblem] = useState('');
  const move = (i, by) => go(async () => { show([i, by]); const r = await moveItem(kind, list[i].slug, by).catch(offline); setProblem(r.error || ''); });
  return (
    <>
      <div role="alert">{problem && <p className="err">{problem}</p>}</div>
      <ul className="itm">{list.map((x, i) => (
        <li key={x.slug} className="glass"><Link href={`/admin/pages/${kind}/${x.slug}`}>{x.icon && <i className={icon(x.icon)} />}<span className="wh"><b>{x.name}{x.hidden && <span className="pill s-cancelled">Hidden</span>}</b><small>{x.about}</small></span></Link>
          {sort ? <span className="mv"><button type="button" className="ic" aria-label={`Move ${x.name} up`} disabled={!i} onClick={() => move(i, -1)}><Icon name="up" /></button><button type="button" className="ic" aria-label={`Move ${x.name} down`} disabled={i === list.length - 1} onClick={() => move(i, 1)}><Icon name="down" /></button></span> : <Icon name="go" />}</li>))}</ul>
    </>
  );
}
