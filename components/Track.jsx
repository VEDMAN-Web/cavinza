'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { STEPS } from '@/lib/order';
import { whatsapp } from '@/lib/site';
import { useStore } from './Store';

export function TrackWithNumber({ intro }) {
  return <Track intro={intro} number={useSearchParams().get('order') || ''} />;
}
const day = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' });

export function Track({ intro, number = '' }) {
  const { shop } = useStore(), [o, setO] = useState(null), [error, setError] = useState(null), [busy, setBusy] = useState(false);
  const show = async (e) => {
    e.preventDefault(); setBusy(true); setError(null);
    try {
      const res = await fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) }), out = await res.json();
      if (res.ok) setO(out); else { setO(null); setError(out); }
    } catch { setError({ message: 'We could not check that just now. Check your connection and try again.' }); }
    setBusy(false);
  };
  const at = o ? STEPS.findIndex((s) => s[0] === o.status) : -1;
  return (
    <div className="w two" style={{ alignItems: 'start' }}>
      <form className="stack" style={{ gap: 15 }} onSubmit={show} noValidate><h1>Track your order</h1><p className="j">{intro}</p>
        <label className="fld">Order number<input type="text" name="number" defaultValue={number} placeholder="CVZ1024" autoCapitalize="characters" aria-invalid={error?.field === 'number' || undefined} /></label><label className="fld">Mobile number<input type="tel" name="phone" autoComplete="tel" aria-invalid={error?.field === 'phone' || undefined} /></label>
        <button className="btn bg" disabled={busy}>{busy ? 'Looking for it' : 'Show my order'}</button><div role="alert">{error && <p className="err">{error.message}</p>}</div></form>
      <div className="glass card stack" style={{ gap: 0 }} aria-live="polite"><h2 style={{ fontSize: 21, marginBottom: o ? 4 : 16 }}>{o ? 'Order ' + o.number : 'What happens to your order'}</h2>
        {o && <p style={{ color: 'var(--mu)', marginBottom: 12 }}>{o.items.map((l) => `${l.q} x ${l.box ? 'Gift box' : l.names[0]}`).join(', ')}</p>}
        {o?.status === 'cancelled' ? <p>This order was cancelled. If that is a surprise, <a className="nl" href={whatsapp(shop.whatsapp, `Hello Cavinza, I have a question about order ${o.number}.`)}>message us on WhatsApp</a>.</p>
          : <div className="trk" style={{ '--done': at < 0 ? 0 : at / (STEPS.length - 1) }}><span className="ln" />{STEPS.map(([k, n, d], i) => { const h = o?.history.findLast((x) => x.status === k); return <div key={k} className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', gap: 16, position: 'relative', padding: '13px 0' }}><span style={{ width: 16, height: 16, borderRadius: '50%', flex: 'none', marginTop: 6, border: '2px solid #C9836A', background: i <= at ? '#C9836A' : '#fff' }} /><span><span style={{ fontWeight: 500, display: 'block' }}>{n}</span><span style={{ color: 'var(--mu)' }}>{d}{h && i <= at ? `, ${day(h.at)}` : ''}</span></span></div>; })}</div>}
      </div>
    </div>
  );
}
