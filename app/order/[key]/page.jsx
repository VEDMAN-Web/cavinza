import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { PAY } from '@/lib/order';
import { icon } from '@/lib/scent';
import { getSettings } from '@/lib/settings';
import { rupees, whatsapp } from '@/lib/site';
import { meta } from '@/lib/seo';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export const dynamic = 'force-dynamic';
export const metadata = { ...meta({ path: '/track', title: 'Your Order | Cavinza', description: 'Your Cavinza order.', noindex: true }), referrer: 'no-referrer' };

const RAIN = Array.from({ length: 14 }, (_, i) => ({ cls: icon(i % 4 === 3 ? 'blossom' : 'petalone'), style: { left: `${(i * 37 + 4) % 97}%`, width: 24 + ((i * 7) % 20), height: 24 + ((i * 7) % 20), animationDuration: `${8 + ((i * 5) % 7)}s`, animationDelay: `-${(i * 13) % 11}s` } }));

export default async function Page({ params }) {
  const { key } = await params, o = /^[0-9a-f]{32}$/.test(key) && (await db().collection('orders').findOne({ key }));
  if (!o) notFound();
  const s = await getSettings(), known = typeof o.delivery === 'number', ask = known ? 'the delivery date' : 'the delivery charge and the date', sum = known ? 'Total' : 'Total before delivery', due = rupees(o.total + (o.delivery || 0));
  const name = (l) => (l.box ? `Gift box (${l.names.join(', ')})` : l.names[0]);
  const text = [`Hello Cavinza, I have placed order ${o.number}.`, ...o.items.map((l) => `${l.q} x ${name(l)}${l.note ? `, note: ${l.note}` : ''}`), ...(known ? [`Delivery: ${o.delivery ? rupees(o.delivery) : 'free'}`] : []), `${sum}: ${due}`, `Payment: ${PAY[o.pay][0]}`, `Name: ${o.customer.name}`, `PIN code: ${o.customer.pincode}`, `Please confirm ${ask}.`].join('\n');
  return (
    <div className="in"><section className="top dk pe" style={{ minHeight: 520, paddingBottom: 60 }}><div className="rain" aria-hidden="true">{RAIN.map((r, i) => <i key={i} className={r.cls} style={r.style} />)}</div>
      <div className="w two"><div className="stack" style={{ gap: 15 }}><h1>Thank you. Your order is placed.</h1><P>{`Your order number is ${o.number}. Tap the button below to send it to us on WhatsApp, and we will reply with ${ask} for your PIN code. Nothing is packed until you say yes.`}</P>
        <div className="row"><a className="btn bg" href={whatsapp(s.whatsapp, text)}>Confirm on WhatsApp</a><Link className="btn bo" href={'/track?order=' + o.number}>Track this order</Link></div>
        <dl className="spec" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>{o.items.map((l, i) => <div key={i}><dt>{l.q} x {name(l)}</dt><dd>{rupees(l.amount)}</dd></div>)}{known && <div><dt>Delivery</dt><dd>{o.delivery ? rupees(o.delivery) : 'Free'}</dd></div>}<div><dt>{sum}</dt><dd>{due}</dd></div><div><dt>Payment</dt><dd>{PAY[o.pay][0]}</dd></div><div><dt>Sending to</dt><dd>{o.customer.name}, {o.customer.city} {o.customer.pincode}</dd></div></dl><p><Link className="tl" href="/perfumes">Keep browsing</Link></p></div>
        <div className="pic" style={{ width: '100%', maxWidth: 330, aspectRatio: '11 / 13', marginInline: 'auto' }}><Scene name="scene-story" alt="Desert Angel perfume with pearls and petals" /></div></div></section></div>
  );
}
