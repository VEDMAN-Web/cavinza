'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { count } from './Count';

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

const read = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window: the bag lasts until the tab closes */ } };
const same = (a, b) => a.slugs.join() === b.slugs.join() && (a.note || '') === (b.note || '');

export default function Store({ products, shop, collections, children }) {
  const [bag, setBag] = useState([]), [wish, setWish] = useState([]), [ready, setReady] = useState(false);
  const [toast, setToast] = useState(''), [open, setOpen] = useState('');
  const timer = useRef();

  useEffect(() => {
    const load = () => { setBag(read('cavinza-bag')); setWish(read('cavinza-saved')); };
    load(); setReady(true);
    window.addEventListener('storage', load); // keeps two open tabs in step
    return () => window.removeEventListener('storage', load);
  }, []);
  useEffect(() => { if (ready) write('cavinza-bag', bag); }, [bag, ready]);
  useEffect(() => { if (ready) write('cavinza-saved', wish); }, [wish, ready]);

  const say = useCallback((t) => { clearTimeout(timer.current); setToast(t); timer.current = setTimeout(() => setToast(''), 2600); }, []);
  // A bag line is one perfume, or a gift box of three with a note.
  const add = useCallback((line, q = 1) => { if (q > 0) count('bag', { slugs: line.slugs }); setBag((b) => {
    const i = b.findIndex((x) => same(x, line));
    if (i < 0) return q > 0 ? [...b, { ...line, q: Math.min(10, q) }] : b;
    return b.map((x, j) => (j === i ? { ...x, q: Math.min(10, x.q + q) } : x)).filter((x) => x.q > 0);
  }); }, []);
  const toggleWish = useCallback((s) => setWish((w) => (w.includes(s) ? w.filter((x) => x !== s) : [...w, s])), []);

  const value = useMemo(() => {
    const by = (s) => products.find((p) => p.slug === s);
    const lines = bag.filter((l) => Array.isArray(l.slugs) && l.slugs.every(by)).map((l) => {
      const items = l.slugs.map(by);
      return { ...l, items, box: items.length === 3, amount: items.reduce((a, p) => a + p.price, 0) * l.q };
    });
    return {
      products, shop, collections, by, lines, ready, wish: wish.filter(by), toast, say, add, toggleWish, open, setOpen,
      clearBag: () => setBag([]), count: lines.reduce((a, l) => a + l.q * l.items.length, 0), total: lines.reduce((a, l) => a + l.amount, 0),
    };
  }, [products, shop, collections, bag, wish, ready, toast, open, say, add, toggleWish]);
  return <Ctx value={value}>{children}</Ctx>;
}
