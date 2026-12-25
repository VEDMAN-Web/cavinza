'use client';
import Link from 'next/link';
import { deliveryFor } from '@/lib/order';
import { rupees, whatsapp } from '@/lib/site';
import Card, { Nudge } from './Card';
import Lines, { orderText } from './Lines';
import { useStore } from './Store';

export const deliveryText = (d) => (d === null ? 'Confirmed on WhatsApp' : d ? rupees(d) : 'Free');
export const Empty = ({ title, text }) => <div className="stack" style={{ alignItems: 'flex-start' }}><h2>{title}</h2><p>{text}</p><Link className="btn bg" href="/perfumes">Browse perfumes</Link></div>;

export function Bag() {
  const { lines, total, ready, shop } = useStore(), delivery = deliveryFor(total, shop);
  if (!ready) return null;
  if (!lines.length) return <Empty title="Your bag is empty" text="Add a perfume and it will show up here." />;
  return (
    <div className="pdp" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))' }}><Lines sub="Eau de parfum, 50 ml" />
      <div className="glass card stack" style={{ gap: 16 }}><h2 style={{ fontSize: 21 }}>Summary</h2><dl className="spec" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}><div><dt>Perfumes</dt><dd>{rupees(total)}</dd></div><div><dt>Delivery</dt><dd>{deliveryText(delivery)}</dd></div></dl><div className="row sp" style={{ borderTop: '1px solid var(--ln)', paddingTop: 14 }}><span className="dsp" style={{ fontSize: 18.5 }}>{delivery === null ? 'Total before delivery' : 'Total'}</span><span className="price">{rupees(total + (delivery || 0))}</span></div><Link className="btn bg" href="/checkout">Go to checkout</Link><a className="btn bo" href={whatsapp(shop.whatsapp, orderText(lines, total))}>Order on WhatsApp instead</a></div></div>
  );
}

export function Saved() {
  const { wish, by, ready } = useStore();
  if (!ready) return null;
  if (!wish.length) return <Empty title="Nothing saved yet" text="Tap the heart on any perfume to keep it here." />;
  return <div className="grid">{wish.map((s, i) => <Card key={s} p={by(s)} i={i} />)}<Nudge n={wish.length} /></div>;
}
