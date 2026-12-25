import Link from 'next/link';
import { notFound } from 'next/navigation';
import { usesNote } from '@/content/notes';
import { getNotes } from '@/lib/content';
import { getProducts, lite } from '@/lib/products';
import { icon, tint } from '@/lib/scent';
import { crumbs, Data, itemList, meta } from '@/lib/seo';
import Card, { Nudge } from '@/components/Card';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';

export const generateStaticParams = async () => (await getNotes()).map((n) => ({ note: n.slug }));
const find = async (params) => { const { note } = await params; return (await getNotes()).find((n) => n.slug === note) || notFound(); };
export async function generateMetadata({ params }) {
  const n = await find(params);
  return meta({ path: '/perfume-notes/' + n.slug, title: n.title, description: n.description });
}
export default async function Page({ params }) {
  const n = await find(params), notes = await getNotes(), list = (await getProducts()).filter((p) => usesNote(p, n)), name = `${n.name} perfume`, trail = [['Perfume notes', '/perfume-notes'], [n.name, '/perfume-notes/' + n.slug]];
  return (
    <div className="in" style={tint(n.tint)}><Data items={[{ '@type': 'CollectionPage', name, description: n.description, mainEntity: itemList(name, list) }, crumbs(trail)]} />
      <section className="top dk pe"><div className="w"><Crumbs list={trail} /><div className="topg"><div className="row" style={{ flexWrap: 'nowrap', gap: 18 }}><i style={{ width: 84, height: 84, flex: 'none' }}><b className={icon(n.icon)} /></i><h1>{name}</h1></div><P>{n.smells}</P></div></div></section>
      <section className="sec lt" style={{ paddingTop: 24 }}><div className="w"><h2 style={{ marginBottom: 18 }}>Cavinza perfumes with {n.name.toLowerCase()}</h2><div className="grid fa">{list.map((p, i) => <Card key={p.slug} p={lite(p)} i={i} />)}<Nudge n={list.length} /></div></div></section>
      <section className="sec dk sk"><div className="w two" style={{ alignItems: 'start' }}><div className="stack"><h2>What {n.name.toLowerCase()} does in a perfume</h2><P>{n.does}</P></div><div className="stack"><h2>Which one to choose</h2><P>{n.choose}</P></div></div></section>
      <section className="sec lt"><div className="w"><h2 style={{ marginBottom: 18 }}>Explore another note</h2><div className="row" style={{ gap: 8 }}>{notes.filter((x) => x !== n).map((x) => <Link key={x.slug} className="chip" href={'/perfume-notes/' + x.slug}>{x.name}</Link>)}</div></div></section>
    </div>
  );
}
