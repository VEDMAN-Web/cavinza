'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const REST = 30 * 60 * 1000; // a new visit starts after half an hour away
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
let again = false;

// Tells our own server that a page was opened, a perfume went into a bag or an order was placed.
export function count(kind, more) {
  try {
    if (navigator.webdriver || navigator.globalPrivacyControl || localStorage.getItem('cavinza-skip')) return;
    let v = localStorage.getItem('cavinza-visitor');
    const [id, at] = (localStorage.getItem('cavinza-visit') || '').split('.'), old = Date.now() - at < REST, s = old ? id : newId();
    if (!old) again = !!v;
    if (!v) localStorage.setItem('cavinza-visitor', (v = newId()));
    localStorage.setItem('cavinza-visit', s + '.' + Date.now());
    navigator.sendBeacon('/api/count', JSON.stringify({ kind, v, s, again, path: location.pathname, ref: document.referrer, utm: new URLSearchParams(location.search).get('utm_source') || '', ...more }));
  } catch { /* storage is closed in some private windows, so this visit is not counted */ }
}

export default function Count() {
  const path = usePathname();
  useEffect(() => { count('view'); }, [path]);
  // Time counts only while the page is really on the screen.
  useEffect(() => {
    let since = Date.now();
    const tell = () => { const secs = Math.round((Date.now() - since) / 1000); since = Date.now(); if (secs > 0) count('on', { secs: Math.min(60, secs) }); };
    const timer = setInterval(() => { if (document.visibilityState === 'visible') tell(); }, 30_000);
    const turn = () => { if (document.visibilityState === 'visible') since = Date.now(); else tell(); };
    document.addEventListener('visibilitychange', turn);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', turn); };
  }, []);
  return null;
}
