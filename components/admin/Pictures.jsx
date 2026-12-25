'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { INGREDIENTS, MOODS } from '@/lib/clean';
import { icon, tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import { offline } from './Form';
import Help from './Help';
import Icon from './Icon';

const BIG = 8 * 1024 * 1024;

export function Upload({ label, id, has, onDone, page }) {
  const [problem, setProblem] = useState(''), [busy, go] = useTransition();
  const send = (e) => {
    const file = e.target.files[0];
    e.target.value = ''; // the same file can be chosen again
    if (!file) return;
    if (file.size > BIG) { setProblem('This picture is larger than 8 MB. Please choose a smaller one.'); return; }
    go(async () => {
      const r = await fetch('/admin/upload' + (page ? '?for=page' : ''), { method: 'POST', body: file }).then((x) => x.json()).catch(offline);
      setProblem(r.error || ''); if (r.id) onDone(r.id);
    });
  };
  return (
    <div className="up"><label className={busy ? 'btn bo sm wait' : 'btn bo sm'}><input id={id} type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={send} />{busy ? 'Uploading' : `${has ? 'Change' : 'Add'} ${label}`}</label>
      <div role="alert">{problem && <p className="err">{problem}</p>}</div></div>
  );
}

// The two bottle pictures, with the card as customers see it.
export function Bottles({ slug, original, draft, set, tip }) {
  const { front, side } = draft, src = front ? `/media/${front}-240.webp` : original ? `/img/${slug}-240.webp` : '', turned = side ? `/media/${side}-240.webp` : !front && original ? `/img/${slug}-q-240.webp` : '';
  return (
    <div className="bts2">
      <div className="pc glass prv" style={tint(draft.tint)} aria-label="How the card looks on the website">
        <span className="im">{src ? <img className={turned ? 'f' : undefined} src={src} width="240" height="420" alt="" /> : <span className="no-pic"><Icon name="bottle" />No picture yet</span>}{turned && <img className="q" src={turned} width="240" height="420" alt="" />}
          {[draft.topPics[0], draft.heartPics[0], draft.basePics[0]].map((k, i) => k && <u key={i} className={icon(k)} />)}</span>
        <span className="bt"><span className="dsp">{draft.name || 'Name'}</span><small>{draft.short || 'Short line'}</small><b>{!draft.inStock ? 'Sold out' : draft.price && /^\d+$/.test(draft.price) ? rupees(Number(draft.price)) : 'Price'}</b></span>
      </div>
      <div className="stack">
        <Upload id="front" label="front picture" has={!!front || original} onDone={(id) => set({ front: id })} />
        {front && <Upload id="side" label="side picture" has={!!side} onDone={(id) => set({ side: id })} />}
        {side && <button type="button" className="tl" onClick={() => set({ side: '' })}>Remove the side picture</button>}
        {front && original && <button type="button" className="tl" onClick={() => set({ front: '', side: '' })}>Use the original picture again</button>}
      </div>
      <p className="j">{tip}</p>
    </div>
  );
}

// One to three floating ingredients for one stage of the perfume.
export function Ingredients({ label, id, value, error, onPick, max = 3 }) {
  const [open, setOpen] = useState(false), box = useRef();
  useEffect(() => { if (open) box.current.showModal(); else box.current.close(); }, [open]);
  const flip = (k) => onPick(max === 1 ? [k] : value.includes(k) ? value.filter((x) => x !== k) : [...value, k]);
  return (
    <div className="igs"><button type="button" id={id} className="chip" aria-label={`Pictures for the ${label}: ${value.map((k) => INGREDIENTS[k]).join(', ') || 'none yet'}. Change them`} onClick={() => setOpen(true)}>{value.length ? value.map((k) => <i key={k} className={icon(k)} />) : null}<span>{value.length ? 'Change' : 'Choose pictures'}</span></button>
      {error?.field === id && <p className="err">{error.error}</p>}
      <dialog className="ask pick" ref={box} onClose={() => setOpen(false)} aria-label={`Pictures for the ${label}`}>
        <div className="hd"><h2>Pictures for the {label}</h2><button type="button" className="btn bg" onClick={() => setOpen(false)}>Done</button></div>
        <p>{max === 1 ? 'Choose one.' : `${value.length} of 3 chosen. The first one is the most important.`}</p>
        <div className="ig">{Object.entries(INGREDIENTS).map(([k, name]) => <button key={k} type="button" aria-pressed={value.includes(k)} disabled={max > 1 && value.length > 2 && !value.includes(k)} onClick={() => flip(k)}><i className={icon(k)} /><span>{name}</span></button>)}</div>
      </dialog></div>
  );
}

// The colour mood of a perfume or a note.
export function Moods({ value, onPick, help }) {
  return (
    <div className="fld" role="group" aria-label="Colour mood"><div className="lb"><span>Colour mood</span>{help && <Help about="Colour mood">{help}</Help>}</div>
      <div className="moods">{Object.entries(MOODS).map(([k, name]) => <button key={k} type="button" style={tint(k)} aria-pressed={value === k} onClick={() => onPick(k)}><i />{name}</button>)}</div></div>
  );
}
