import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import { site, whatsapp } from '@/lib/site';
import P from './P';

const SHOP = [['/perfumes', 'All perfumes'], ['/perfumes/men', 'Perfume for men'], ['/perfumes/women', 'Perfume for women'], ['/perfumes/unisex', 'Unisex perfume'], ['/perfume-notes', 'Perfume notes'], ['/gifts', 'Gift boxes']];
const HELP = [['/track', 'Track your order'], ['/delivery-and-returns', 'Delivery and returns'], ['/questions', 'Questions and answers'], ['/contact', 'Contact us'], ['/journal', 'Journal'], ['/our-story', 'Our story']];
const list = (l) => <ul>{l.map(([href, n]) => <li key={href}><Link href={href}>{n}</Link></li>)}</ul>;

export default async function Footer() {
  const s = await getSettings();
  return (
    <footer className="ft"><img className="ftm" src="/img/fish.svg" width="380" height="380" alt="" loading="lazy" />
      <div className="w stack" style={{ gap: 30, position: 'relative' }}>
        <div className="fg">
          <div className="stack"><img src="/img/logo-p.svg" width="148" height="150" alt="Cavinza Parfum and Cosmetics" style={{ width: 148, height: 'auto' }} loading="lazy" /><P style={{ maxWidth: 360 }}>Cavinza is a perfume and cosmetics brand from Vapi, Gujarat, making eau de parfum for people who like to leave an impression.</P></div>
          <div><b>Shop</b>{list(SHOP)}</div>
          <div><b>Help</b>{list(HELP)}</div>
          <div><b>Find us</b><ul><li style={{ color: 'var(--mu)', lineHeight: 1.5, marginBottom: 6 }}>{site.address}</li><li><Link href="/perfume-shop-vapi">Visit the shop</Link></li><li><a href={`tel:${s.phone}`}>{s.phoneText}</a></li><li><a href={whatsapp(s.whatsapp)}>WhatsApp</a></li><li><a href={site.instagram}>Instagram @cavinza.in</a></li></ul></div>
        </div>
        <div className="row sp" style={{ borderTop: '1px solid var(--ln)', paddingTop: 12, fontSize: 14, color: 'var(--mu)' }}><span>© {new Date().getFullYear()} Cavinza Parfum and Cosmetics</span><span className="row" style={{ gap: 20 }}><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span></div>
      </div>
    </footer>
  );
}
