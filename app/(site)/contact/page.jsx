import { getPage } from '@/lib/content';
import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { whatsapp } from '@/lib/site';
import ContactForm from '@/components/ContactForm';
import P from '@/components/P';

export async function generateMetadata() {
  const { title, description } = await getPage('contact');
  return meta({ path: '/contact', title, description });
}
export default async function Page() {
  const s = await getSettings(), t = await getPage('contact');
  return (
    <div className="in"><Data items={[{ '@type': 'ContactPage', name: 'Contact Cavinza', mainEntity: orgData(s) }, crumbs([['Contact', '/contact']])]} />
      <section className="top dk pe" style={{ paddingBottom: 56 }}><div className="w two" style={{ alignItems: 'start' }}><div className="stack" style={{ gap: 15 }}><h1>{t.h}</h1><P>{t.p1}</P><ul className="stack" style={{ gap: 12 }}><li><a className="glass opt" href={whatsapp(s.whatsapp)}>WhatsApp {s.phoneText}</a></li><li><a className="glass opt" href={`tel:${s.phone}`}>Call {s.phoneText}</a></li><li><a className="glass opt" href={`https://www.instagram.com/${s.instagram}/`}>Instagram @{s.instagram}</a></li></ul><P>{`[Visit our shop](/perfume-shop-vapi): ${s.address}`}</P></div><ContactForm /></div></section>
    </div>
  );
}
