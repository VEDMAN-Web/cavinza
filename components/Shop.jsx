'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { inCollection } from '@/content/collections';
import Card, { Nudge } from './Card';
import { useStore } from './Store';

// The filter buttons are real links, so every collection has its own address.
// A person and a scent together become /perfumes/men?scent=fresh, which points Google back to /perfumes/men.
export default function Shop({ slug = '' }) {
  return <Suspense fallback={<List slug={slug} scent="" />}><WithScent slug={slug} /></Suspense>;
}
function WithScent({ slug }) {
  return <List slug={slug} scent={useSearchParams().get('scent') || ''} />;
}

function List({ slug, scent }) {
  const { products, collections } = useStore(), families = collections.filter((c) => c.family), people = collections.filter((c) => c.gender);
  const who = people.find((c) => c.slug === slug), fam = families.find((c) => c.slug === (who ? scent : slug));
  const list = products.filter((p) => (!who || inCollection(p, who)) && (!fam || inCollection(p, fam)));
  const to = (w, f) => (w ? `/perfumes/${w.slug}${f ? `?scent=${f.slug}` : ''}` : f ? '/perfumes/' + f.slug : '/perfumes');
  const chip = (key, name, href, on) => <Link key={key} data-soft className={'chip' + (on ? ' on' : '')} aria-current={on ? 'true' : undefined} href={href} scroll={false}>{name}</Link>;
  return (
    <>
      <h2 className="sr">Perfumes</h2>
      <div className="filt glass">
        <div className="row" style={{ gap: 8 }}>{chip('all', 'Everyone', to(null, fam), !who)}{people.map((c) => chip(c.slug, c.chip, to(c, fam), c === who))}</div>
        <div className="row" style={{ gap: 8 }}>{families.map((c) => chip(c.slug, c.chip, to(who, c === fam ? null : c), c === fam))}</div>
      </div>
      <p style={{ marginBottom: 18, color: 'var(--mu)' }} role="status">{list.length === 1 ? '1 perfume' : list.length + ' perfumes'}</p>
      {list.length > 0
        ? <div className="grid fa" key={slug + scent}>{list.map((p, i) => <Card key={p.slug} p={p} i={i % 10} eager={i < 4} />)}<Nudge n={list.length} /></div>
        : <div className="glass card stack" style={{ alignItems: 'flex-start' }}><h3>No perfume matches both choices</h3><p>Clear one filter to see more of the collection.</p><Link className="btn bg" href="/perfumes">Clear filters</Link></div>}
    </>
  );
}
