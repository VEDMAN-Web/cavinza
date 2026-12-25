'use client';
import { whatsapp } from '@/lib/site';
import { useStore } from '@/components/Store';

export default function Error({ reset }) {
  const { shop } = useStore();
  return <section className="top dk bl" style={{ minHeight: 480 }}><div className="w stack" style={{ alignItems: 'flex-start' }}><h1>Something went wrong on our side</h1><p>Try once more. If it happens again, send us your order on WhatsApp and we will take it from there.</p><div className="row"><button className="btn bg" onClick={reset}>Try again</button><a className="btn bo" href={whatsapp(shop.whatsapp)}>Chat on WhatsApp</a></div></div></section>;
}
