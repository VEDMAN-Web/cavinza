import Link from 'next/link';
import { notes, usesNote } from '@/content/notes';
import { getProducts } from '@/lib/products';
import { icon } from '@/lib/scent';
import { crumbs, Data, meta } from '@/lib/seo';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';

export const metadata = meta({ path: '/perfume-notes', title: 'Perfume Notes Guide: Oud, Rose, Vanilla and More', description: 'Shop perfume by note. Plain guides to vanilla, sandalwood, rose, jasmine, oud, saffron, amber and lavender, with every Cavinza scent that uses them.' });
const trail = [['Perfume notes', '/perfume-notes']];

export default async function Page() {
  const products = await getProducts();
  return (
    <div className="in"><Data items={[crumbs(trail)]} />
      <section className="top dk pe"><div className="w"><Crumbs list={trail} /><div className="topg"><h1>Shop perfume by note</h1><P>A note is a single smell inside a perfume. If you already know that you love rose, or that vanilla always wins, start here and we will show you every bottle that has it.</P></div></div></section>
      <section className="sec lt"><div className="w"><div className="qz notes">{notes.map((n, i) => { const c = products.filter((p) => usesNote(p, n)).length; return (
        <Link key={n.slug} className="glass" style={{ '--i': i }} href={'/perfume-notes/' + n.slug}><i className={icon(n.icon)} /><h2 style={{ fontSize: 18.5 }}>{n.name}</h2><span style={{ color: 'var(--mu)', fontSize: 14 }}>{c} {c === 1 ? 'perfume' : 'perfumes'}</span></Link>); })}</div></div></section>
      <section className="sec dk sk"><div className="w"><div className="head"><h2>How to use notes when you shop</h2><P>{'Notes tell you what is inside, and the order tells you when you will smell it. Our guide to [top, heart and base notes](/journal/perfume-notes-explained) explains it in two minutes. If you would rather answer questions than read, open the [scent finder](/scent-finder).'}</P></div></div></section>
    </div>
  );
}
