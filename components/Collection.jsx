import Link from 'next/link';
import { crumbs, Data, itemList } from '@/lib/seo';
import P from './P';
import Shop from './Shop';

export function Crumbs({ list }) {
  return <nav aria-label="You are here"><p className="crumb"><Link href="/">Home</Link>{list.map(([n, href], i) => <span key={n} style={{ display: 'contents' }}><span aria-hidden="true">/</span>{i < list.length - 1 ? <Link href={href}>{n}</Link> : <span aria-current="page">{n}</span>}</span>)}</p></nav>;
}

// Used by /perfumes and by every collection such as /perfumes/men or /perfumes/woody.
export default function Collection({ c, slug, products }) {
  const trail = [['Perfumes', '/perfumes'], ...(slug ? [[c.name, '/perfumes/' + slug]] : [])];
  return (
    <div className="in">
      <Data items={[{ '@type': 'CollectionPage', name: c.name, description: c.description, mainEntity: itemList(c.name, products) }, crumbs(trail)]} />
      <section className="top dk bl"><div className="w"><Crumbs list={trail} /><div className="topg"><h1>{c.name}</h1><P>{c.intro}</P></div></div></section>
      <section className="sec lt" style={{ paddingTop: 24 }}><div className="w"><Shop slug={slug} /></div></section>
      <section className="sec dk sk"><div className="w">
        {c.lead ? <div className="head"><h2>{c.heading}</h2><P>{c.lead}</P></div> : <h2 style={{ marginBottom: 18 }}>{c.heading}</h2>}
        <div className="two" style={{ alignItems: 'start' }}>{c.body.map((t) => <P key={t}>{t}</P>)}</div>
        <div className="row" style={{ marginTop: 24 }}><Link className="btn bg" href="/scent-finder">Open the scent finder</Link><Link className="btn bo" href="/perfume-notes">Shop by note</Link></div>
      </div></section>
    </div>
  );
}
