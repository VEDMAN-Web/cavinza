import Link from 'next/link';
import { usesNote } from '@/content/notes';
import { getProducts } from '@/lib/products';
import { icon } from '@/lib/scent';
import { getNotes, getPage } from '@/lib/content';
import { crumbs, Data, meta } from '@/lib/seo';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';

export async function generateMetadata() {
  const { title, description } = await getPage('perfume-notes');
  return meta({ path: '/perfume-notes', title, description });
}
const trail = [['Perfume notes', '/perfume-notes']];

export default async function Page() {
  const products = await getProducts(), notes = await getNotes(), t = await getPage('perfume-notes');
  return (
    <div className="in"><Data items={[crumbs(trail)]} />
      <section className="top dk pe"><div className="w"><Crumbs list={trail} /><div className="topg"><h1>{t.h}</h1><P>{t.p1}</P></div></div></section>
      <section className="sec lt"><div className="w"><div className="qz notes">{notes.map((n, i) => { const c = products.filter((p) => usesNote(p, n)).length; return (
        <Link key={n.slug} className="glass" style={{ '--i': i }} href={'/perfume-notes/' + n.slug}><i className={icon(n.icon)} /><h2 style={{ fontSize: 18.5 }}>{n.name}</h2><span style={{ color: 'var(--mu)', fontSize: 14 }}>{c} {c === 1 ? 'perfume' : 'perfumes'}</span></Link>); })}</div></div></section>
      <section className="sec dk sk"><div className="w"><div className="head"><h2>{t.h2}</h2><P>{t.p2}</P></div></div></section>
    </div>
  );
}
