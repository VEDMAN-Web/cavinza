import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { site, whatsapp } from '@/lib/site';
import ContactForm from '@/components/ContactForm';
import P from '@/components/P';

export const metadata = meta({ path: '/contact', title: 'Contact Cavinza | WhatsApp, Phone and Shop', description: 'Message Cavinza on WhatsApp at +91 99982 43556, call us or visit our shop in Kunta, Vapi. Ask about scents, orders and wedding gifts.' });
export default async function Page() {
  const s = await getSettings();
  return (
    <div className="in"><Data items={[{ '@type': 'ContactPage', name: 'Contact Cavinza', mainEntity: orgData(s) }, crumbs([['Contact', '/contact']])]} />
      <section className="top dk pe" style={{ paddingBottom: 56 }}><div className="w two" style={{ alignItems: 'start' }}><div className="stack" style={{ gap: 15 }}><h1>Talk to us</h1><P>{'Ask about a scent, check on an order, plan a visit or tell us about a wedding you need gifts for. WhatsApp is the quickest way to reach us, and a person will answer you. For an order you have placed, you can also use the [tracking page](/track).'}</P><ul className="stack" style={{ gap: 12 }}><li><a className="glass opt" href={whatsapp(s.whatsapp)}>WhatsApp {s.phoneText}</a></li><li><a className="glass opt" href={`tel:${s.phone}`}>Call {s.phoneText}</a></li><li><a className="glass opt" href={site.instagram}>Instagram @cavinza.in</a></li></ul><P>{`[Visit our shop](/perfume-shop-vapi): ${site.address}`}</P></div><ContactForm /></div></section>
    </div>
  );
}
