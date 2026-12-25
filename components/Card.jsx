'use client';
import Link from 'next/link';
import { rupees } from '@/lib/site';
import { icon, tint } from '@/lib/scent';
import { altOf, Bottle } from './Pic';
import Icon from './Icon';
import { useStore } from './Store';
import { flyToBag } from './motion';

export default function Card({ p, i = 0, onAdd, eager }) {
  const { wish, toggleWish, add, say } = useStore(), loved = wish.includes(p.slug), href = '/perfumes/' + p.slug;
  const put = (e) => {
    if (onAdd) return onAdd(p);
    flyToBag(e.currentTarget); add({ slugs: [p.slug] }); say(p.name + ' added to your bag');
  };
  return (
    <article className="pc glass" style={{ ...tint(p.look.tint), '--i': i }}>
      <button className="ic ht" aria-label={(loved ? 'Remove ' : 'Save ') + p.name} aria-pressed={loved} onClick={() => toggleWish(p.slug)}><Icon name="heart" style={{ fill: loved ? '#D4567E' : 'none' }} /></button>
      <Link className="im" href={href} tabIndex={-1} aria-hidden="true">
        <Bottle className="f" slug={p.slug} alt={altOf(p)} loading={eager ? undefined : 'lazy'} /><Bottle className="q" slug={p.slug} side loading="lazy" />
        {[p.look.top[0], p.look.heart[0], p.look.base[0]].map((k, n) => <u key={n} className={icon(k)} />)}
      </Link>
      <div className="bt">
        <h3><Link href={href}>{p.name}</Link></h3>
        <p style={{ fontSize: 13.8, lineHeight: 1.4, color: 'var(--mu)' }}>{p.short}</p>
        <div className="ft2"><span style={{ fontWeight: 600, fontSize: 15 }}>{p.inStock ? rupees(p.price) : 'Sold out'}</span>
          {p.inStock && <button className="ad" aria-label={`Add ${p.name} to ${onAdd ? 'the box' : 'bag'}`} onClick={put}><i><Icon name="plus" /></i></button>}</div>
      </div>
    </article>
  );
}

// The picture tile that fills the last row of a grid.
export function Nudge({ n, title = 'Still deciding?', text = 'Answer three questions and meet your match.' }) {
  const gap = (cols) => cols - (n % cols);
  return (
    <Link className="nudge" href="/scent-finder" style={{ '--n': gap(5), '--t': gap(4), '--h': gap(3), '--m': gap(2) }}>
      <img src="/img/scene-trio-760.webp" alt="" width="760" height="475" loading="lazy" />
      <span className="glass"><span className="dsp" style={{ fontSize: 20, lineHeight: 1.25, display: 'block' }}>{title}</span><span style={{ display: 'block', marginTop: 4 }}>{text}</span></span>
    </Link>
  );
}
