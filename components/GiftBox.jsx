'use client';
import { useRef, useState } from 'react';
import { tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import Card, { Nudge } from './Card';
import { altOf, Bottle } from './Pic';
import { useStore } from './Store';

export default function GiftBox() {
  const { products, by, add, say, setOpen } = useStore(), [box, setBox] = useState([]), [note, setNote] = useState(''), top = useRef();
  const n = box.length, left = 3 - n, full = n === 3, stock = products.filter((p) => p.inStock);
  const put = (p) => {
    if (full) return say('Your box is full. Remove one to swap it.');
    setBox([...box, p.slug]);
    say(left > 1 ? `${p.name} is in. Choose ${left - 1} more` : `${p.name} is in. Your box is full`);
    if (left === 1) top.current.scrollIntoView({ behavior: 'smooth', block: 'center' }); // show the finished box
  };
  const toBag = () => {
    if (!full) return say(`Choose ${left} more to fill the box`);
    add({ slugs: box, note: note.trim() }); setBox([]); setNote(''); setOpen('bag');
  };
  return (
    <div className="w stack" style={{ gap: 24 }}>
      <div ref={top} className="glass card stack" style={{ gap: 15 }}><div className="row sp"><h2>Your box</h2><span style={{ color: 'var(--mu)' }} role="status">{full ? 'Your box is full' : `${n} of 3 chosen`}</span></div>
        <div className="f2 boxg" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {[0, 1, 2].map((i) => { const p = by(box[i]); return p
            ? <div key={i} className="slot" style={{ ...tint(p.look.tint), background: 'radial-gradient(60% 60% at 50% 40%,#fff,transparent 80%),linear-gradient(170deg,var(--h1),var(--h2))' }}><button aria-label={'Remove ' + p.name} onClick={() => setBox(box.filter((_, j) => j !== i))}><Bottle key={p.slug + i} p={p} alt={altOf(p)} /></button></div>
            : <div key={i} className="slot"><span style={{ color: 'var(--mu)', textAlign: 'center' }}>Perfume {i + 1}</span></div>; })}
          {full && <><span className="rib h" /><span className="rib v" /><svg className="bow" viewBox="0 0 92 60" aria-hidden="true"><path d="M46 28C30 4 6 2 5 18s22 20 41 10ZM46 28C62 4 86 2 87 18s-22 20-41 10Z" fill="#E9B6A0" stroke="#B4694F" strokeWidth="1.5" /><path d="M44 28 26 56l10-3 4 6 8-30ZM48 28l18 28-10-3-4 6-8-30Z" fill="#DB9D84" stroke="#B4694F" strokeWidth="1.5" /><circle cx="46" cy="28" r="7.5" fill="#F6D6C6" stroke="#B4694F" strokeWidth="1.5" /></svg></>}
        </div>
        <div className="two" style={{ gap: 20, alignItems: 'end' }}><label className="fld">Your note<input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Happy birthday, with all my love" maxLength={120} /></label><div className="row" style={{ justifyContent: 'flex-end' }}><span className="price">{rupees(box.reduce((a, s) => a + by(s).price, 0))}</span><button className="btn bg" onClick={toBag}>{full ? 'Add box to bag' : `Choose ${left} more`}</button></div></div>
      </div>
      <h2>Choose three perfumes</h2><div className="grid">{stock.map((p) => <Card key={p.slug} p={p} onAdd={put} />)}<Nudge n={stock.length} title="Need a hand?" text="Three questions will find a match." /></div>
    </div>
  );
}
