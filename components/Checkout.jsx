'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { deliveryFor, payChoices } from '@/lib/order';
import { rupees } from '@/lib/site';
import { deliveryText, Empty } from './BagPages';
import { count } from './Count';
import Lines from './Lines';
import Rich from './Rich';
import { useStore } from './Store';

const FIELDS = {
  name: ['Full name', { autoComplete: 'name', maxLength: 80 }], phone: ['Mobile number', { type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' }],
  address: ['Flat, building and street', { autoComplete: 'street-address', maxLength: 240 }], pincode: ['PIN code', { inputMode: 'numeric', autoComplete: 'postal-code', maxLength: 7 }], city: ['City', { autoComplete: 'address-level2', maxLength: 60 }],
};
const newRef = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');

export default function Checkout({ promise }) {
  const { lines, total, ready, clearBag, shop } = useStore(), choices = payChoices(shop), delivery = deliveryFor(total, shop), router = useRouter();
  const [pay, setPay] = useState(choices[0][0]), [busy, setBusy] = useState(false), [error, setError] = useState(null), form = useRef(), ref = useRef();
  useEffect(() => { if (error?.field) form.current?.elements[error.field]?.focus(); }, [error]);

  const place = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setError(null);
    ref.current ??= newRef(); // the same order is never saved twice, even if the reply gets lost
    try {
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref: ref.current, pay, total: total + (delivery || 0), customer: Object.fromEntries(new FormData(form.current)), items: lines.map(({ slugs, note, q }) => ({ slugs, note, q })) }) });
      const out = await res.json();
      if (!res.ok) { setError(out); setBusy(false); return; }
      count('order');
      router.push('/order/' + out.key);
      setTimeout(clearBag, 1500);
    } catch {
      setError({ message: 'We could not reach our shop just now. Check your connection and try again.' }); setBusy(false);
    }
  };
  const field = (k) => {
    const [label, props] = FIELDS[k], bad = error?.field === k;
    return <label className="fld">{label}<input type="text" name={k} required aria-invalid={bad || undefined} aria-describedby={bad ? 'err-' + k : undefined} {...props} />{bad && <span className="err" id={'err-' + k}>{error.message}</span>}</label>;
  };
  if (!ready) return null;
  if (!lines.length) return <div className="w"><Empty title="Your bag is empty" text="Add a perfume first, and then come back to check out." /></div>;
  return (
    <form ref={form} className="w pdp" noValidate onSubmit={place}>
      <div className="stack" style={{ gap: 30 }}>
        <div className="glass card stack"><h2 style={{ fontSize: 21 }}>Where should we send it?</h2><div className="f2">{field('name')}{field('phone')}</div>{field('address')}<div className="f2">{field('pincode')}{field('city')}</div></div>
        <div className="glass card stack" role="radiogroup" aria-label="How would you like to pay?"><h2 style={{ fontSize: 21 }}>How would you like to pay?</h2>{choices.map(([k, [n, d]]) => <button type="button" role="radio" aria-checked={pay === k} key={k} className={'opt' + (pay === k ? ' on' : '')} onClick={() => setPay(k)}><span><span style={{ fontWeight: 500, display: 'block' }}>{n}</span><span style={{ color: 'var(--mu)', fontSize: 14.5 }}>{d}</span></span></button>)}</div>
      </div>
      <div className="glass card stack"><h2 style={{ fontSize: 21 }}>Your order</h2><Lines fixed /><div className="row sp" style={{ borderTop: '1px solid var(--ln)', paddingTop: 16 }}><span>Delivery</span><span style={{ fontWeight: 500 }}>{deliveryText(delivery)}</span></div><div className="row sp"><span className="dsp" style={{ fontSize: 18.5 }}>{delivery === null ? 'Total before delivery' : 'Total'}</span><span className="price">{rupees(total + (delivery || 0))}</span></div>
        <button className="btn bg" disabled={busy}>{busy ? 'Placing your order' : 'Place order'}</button><div role="alert">{error && !error.field && <p className="err">{error.message}</p>}</div><p className="j" style={{ fontSize: 14.5 }}><Rich>{promise}</Rich></p></div>
    </form>
  );
}
