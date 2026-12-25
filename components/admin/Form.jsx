'use client';
import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import Help from './Help';
import Icon from './Icon';

export const offline = () => ({ error: 'We could not reach the website. Check your internet and try again.' });

// Keeps what is typed next to what is saved, and warns before unsaved changes are lost.
export function useDraft(start, send) {
  const [draft, setDraft] = useState(start), [saved, setSaved] = useState(start), [out, setOut] = useState({}), [busy, go] = useTransition();
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const close = (e) => e.preventDefault();
    const leave = (e) => {
      const a = e.target.closest('a[href]');
      if (a && !a.target && !confirm('You have changes that are not saved. Leave without saving them?')) { e.preventDefault(); e.stopPropagation(); }
    };
    addEventListener('beforeunload', close); document.addEventListener('click', leave, true);
    return () => { removeEventListener('beforeunload', close); document.removeEventListener('click', leave, true); };
  }, [dirty]);

  const save = (e) => {
    e?.preventDefault();
    if (!dirty || busy) return;
    go(async () => {
      const r = await send(draft).catch(offline);
      setOut(r.error ? r : { done: true });
      if (r.error) { document.getElementById(r.field)?.focus(); return; }
      setSaved(r.saved); setDraft((d) => (d === draft ? r.saved : d)); // keeps anything typed while saving
    });
  };
  const set = (change) => { setDraft((d) => ({ ...d, ...change })); if (out.done || (out.field && out.field in change)) setOut({}); };
  const bind = (k) => ({ id: k, name: k, value: draft[k], onChange: (e) => set({ [k]: e.target.value }), 'aria-invalid': out.field === k || undefined });
  return { draft, set, bind, save, dirty, busy, out };
}

// The bar at the top of every screen that saves. It stays in view while the page scrolls.
export function SaveBar({ form: { dirty, busy, out }, title, back, children }) {
  const say = busy ? 'Saving' : out.error || (dirty ? 'Changes not saved yet' : out.done ? 'Saved' : 'Everything is saved');
  return (
    <div className="save glass">
      {back && <Link className="ic" href={back[0]} aria-label={back[1]}><Icon name="back" /></Link>}
      <div className="sv"><h1>{title}</h1><p role="status" className={out.error ? 'bad' : dirty ? 'new' : 'ok'}>{!dirty && !busy && !out.error && <Icon name="tick" />}{say}</p></div>
      {children}
      <button className="btn bg" disabled={!dirty || busy}>Save</button>
    </div>
  );
}

export function Field({ label, id, help, error, note, children }) {
  return (
    <div className="fld"><div className="lb"><label htmlFor={id}>{label}</label>{help && <Help about={label}>{help}</Help>}{note && <span className="nt">{note}</span>}</div>
      {children}{error?.field === id && <p className="err">{error.error}</p>}</div>
  );
}
export function Choice({ label, id, help, error, options, value, onPick }) {
  return (
    <div className="fld" role="group" aria-label={label}><div className="lb"><span>{label}</span>{help && <Help about={label}>{help}</Help>}</div>
      <div className="chs">{options.map(([k, name]) => <button key={k} type="button" className={value === k ? 'chip on' : 'chip'} aria-pressed={value === k} onClick={() => onPick(k)}>{name}</button>)}</div>
      {error?.field === id && <p className="err">{error.error}</p>}</div>
  );
}
export function Switch({ on, onFlip, label, words = ['On', 'Off'], disabled }) {
  return <button type="button" className="swt" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onFlip(!on)}><i aria-hidden="true" /><span>{on ? words[0] : words[1]}</span></button>;
}
export function Copy({ text, label }) {
  const [done, setDone] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); };
  return <button type="button" className="btn bo sm" onClick={copy}><Icon name={done ? 'tick' : 'copy'} /><span aria-live="polite">{done ? 'Copied' : label}</span></button>;
}
