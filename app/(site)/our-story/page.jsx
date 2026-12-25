import Link from 'next/link';
import { getPage } from '@/lib/content';
import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export async function generateMetadata() {
  const { title, description } = await getPage('our-story');
  return meta({ path: '/our-story', title, description });
}
export default async function Page() {
  const s = await getSettings(), t = await getPage('our-story');
  return (
    <div className="in"><Data items={[{ '@type': 'AboutPage', name: 'The story of Cavinza', mainEntity: orgData(s) }, crumbs([['Our story', '/our-story']])]} />
      <section className="top dk" style={{ paddingBottom: 56 }}><div className="w two"><div className="stack" style={{ gap: 15 }}><h1>{t.h}</h1><P>{t.p1}</P><P>{t.p2}</P></div><div className="seal"><i /><i /><i /><i /><img src="/img/fish.svg" width="218" height="218" alt="The Cavinza goldfish queen wearing a crown and pearls" /></div></div></section>
      <section className="sec lt"><div className="w"><div className="head"><h2>{t.h2}</h2><P>{t.p3}</P></div><ul className="jl">{t.care.map(([h, x]) => <li key={h}><h3>{h}</h3><P>{x}</P></li>)}</ul></div></section>
      <section className="sec dk bl"><div className="w two"><div className="pic" style={{ height: 340 }}><Scene className="px" name={t.pic} alt={t.picAlt} loading="lazy" /></div><div className="stack" style={{ gap: 15 }}><h2>{t.h3}</h2><P>{t.p4}</P><div className="row"><Link className="btn bg" href="/perfumes">See all perfumes</Link><Link className="tl" href="/perfume-shop-vapi">Visit the shop</Link></div></div></div></section>
    </div>
  );
}
