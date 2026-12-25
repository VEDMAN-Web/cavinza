import { getPage } from '@/lib/content';
import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { whatsapp } from '@/lib/site';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export async function generateMetadata() {
  const { title, description } = await getPage('perfume-shop-vapi');
  return meta({ path: '/perfume-shop-vapi', title, description });
}
const trail = [['Perfume shop in Vapi', '/perfume-shop-vapi']];
export default async function Page() {
  const s = await getSettings(), t = await getPage('perfume-shop-vapi');
  return (
    <div className="in"><Data items={[orgData(s), crumbs(trail)]} />
      <section className="top dk sk" style={{ paddingBottom: 52 }}><div className="w"><Crumbs list={trail} /><div className="topg" style={{ marginBottom: 24 }}><h1>{t.h}</h1><P>{t.p1}</P></div>
        <div className="pic" style={{ height: 360 }}><Scene className="px" name={t.pic} sizes="(max-width: 760px) 200vw, 1160px" alt={t.picAlt} fetchPriority="high" /></div></div></section>
      <section className="sec lt"><div className="w two" style={{ alignItems: 'start' }}><div className="glass card stack" style={{ gap: 15 }}><h2 style={{ fontSize: 22 }}>Address and contact</h2><p>{s.street}<br />{s.city}, {s.state}</p>{s.hours && <p><b>Open</b> {s.hours}</p>}<P>{t.p2}</P><div className="row"><a className="btn bg" href={`tel:${s.phone}`}>Call {s.phoneText}</a><a className="btn bo" href={s.map}>Get directions</a><a className="tl" href={whatsapp(s.whatsapp, 'Hello Cavinza, I would like to visit your shop. What are your opening hours today?')}>Ask on WhatsApp</a></div></div>
        <div className="stack" style={{ gap: 15 }}><h2>{t.h2}</h2><P>{t.p3}</P><P>{t.p4}</P></div></div></section>
    </div>
  );
}
