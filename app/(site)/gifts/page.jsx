import { getPage } from '@/lib/content';
import { crumbs, Data, meta } from '@/lib/seo';
import { Crumbs } from '@/components/Collection';
import GiftBox from '@/components/GiftBox';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export async function generateMetadata() {
  const { title, description } = await getPage('gifts');
  return meta({ path: '/gifts', title, description, image: '/og/gifts.jpg' });
}
const trail = [['Gifts', '/gifts']];
export default async function Page() {
  const t = await getPage('gifts');
  return (
    <div className="in"><Data items={[crumbs(trail)]} />
      <section className="top dk sk"><div className="w"><Crumbs list={trail} /><div className="two"><div className="stack" style={{ gap: 15 }}><h1>{t.h}</h1><P>{t.p1}</P><P>{t.p2}</P></div><div className="pic" style={{ width: '100%', maxWidth: 450, aspectRatio: '15 / 11', marginInline: 'auto' }}><Scene name={t.pic} alt={t.picAlt} fetchPriority="high" /></div></div></div></section>
      <section className="sec lt"><GiftBox /></section>
      <section className="sec dk pe"><div className="w"><div className="head"><h2>{t.h2}</h2><P>{t.p3}</P></div><ul className="jl">{t.tips.map(([h, x]) => <li key={h}><h3>{h}</h3><P>{x}</P></li>)}</ul></div></section>
    </div>
  );
}
