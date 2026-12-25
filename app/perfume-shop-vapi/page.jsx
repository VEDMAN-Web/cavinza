import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { site, whatsapp } from '@/lib/site';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export const metadata = meta({ path: '/perfume-shop-vapi', title: 'Perfume Shop in Vapi, Gujarat | Cavinza, Kunta', description: 'Try every Cavinza perfume at Shop 22, Royal Millenium, near Royal Village, Kunta, Vapi. Call 99982 43556 for directions and opening hours.' });
const trail = [['Perfume shop in Vapi', '/perfume-shop-vapi']];
export default async function Page() {
  const s = await getSettings();
  return (
    <div className="in"><Data items={[orgData(s), crumbs(trail)]} />
      <section className="top dk sk" style={{ paddingBottom: 52 }}><div className="w"><Crumbs list={trail} /><div className="topg" style={{ marginBottom: 24 }}><h1>Perfume shop in Vapi, Gujarat</h1><P>Come and smell every Cavinza perfume in one place. You will find us at Shop 22 in Royal Millenium, close to Royal Village in Kunta, a short drive from both Vapi and Daman.</P></div>
        <div className="pic" style={{ height: 360 }}><Scene className="px" name="scene-collection" sizes="(max-width: 760px) 200vw, 1160px" alt="The full Cavinza perfume collection" fetchPriority="high" /></div></div></section>
      <section className="sec lt"><div className="w two" style={{ alignItems: 'start' }}><div className="glass card stack" style={{ gap: 15 }}><h2 style={{ fontSize: 22 }}>Address and contact</h2><p>Shop 22, Royal Millenium<br />Near Royal Village, Kunta<br />Vapi, Gujarat</p><P>Please call before you set out, so that we can confirm the opening hours for the day and keep your favourites ready on the counter.</P><div className="row"><a className="btn bg" href={`tel:${s.phone}`}>Call {s.phoneText}</a><a className="btn bo" href={site.directions}>Get directions</a><a className="tl" href={whatsapp(s.whatsapp, 'Hello Cavinza, I would like to visit your shop. What are your opening hours today?')}>Ask on WhatsApp</a></div></div>
        <div className="stack" style={{ gap: 15 }}><h2>What to expect when you visit</h2><P>Tell us what you usually wear, or simply what you are in the mood for. We will start you on paper strips, narrow it down to two or three, and then try those on your skin, because that is the only test that counts.</P><P>{'Your nose gets tired after four or five perfumes, so take your time. Step outside, have a glass of water and come back. If you are choosing a gift, we can pack [three bottles into one box](/gifts) while you write the note. To plan ahead, read through [all our perfumes](/perfumes) and bring a short list.'}</P></div></div></section>
    </div>
  );
}
