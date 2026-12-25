'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { holdBottle, still } from './motion';

// A soft pastel wash opens from the point that was pressed, then the new page appears under it.
export default function Transition({ children }) {
  const veil = useRef(), after = useRef(null), router = useRouter(), path = usePathname();

  const lift = () => {
    if (!after.current) return;
    const { land, guard, full } = after.current;
    after.current = null; clearTimeout(guard);
    land?.();
    veil.current.animate([{ opacity: 1, transform: full }, { opacity: 0, transform: full }], { duration: 480, easing: 'ease-out', fill: 'forwards' });
  };
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(lift)); }, [path]);

  const click = (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.closest('[data-soft]') || still()) return;
    if (new URL(a.href).pathname === path) return;
    e.preventDefault();
    if (after.current) return;
    const land = /^\/perfumes\/[^?]+$/.test(a.getAttribute('href')) ? holdBottle(a) : null;
    const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, full = `translate(${x}px, ${y}px) scale(${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) / 95})`;
    veil.current.animate([{ opacity: 1, transform: `translate(${x}px, ${y}px) scale(0)` }, { opacity: 1, transform: full }], { duration: 420, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
    after.current = { land, full, guard: setTimeout(lift, 6000) }; // never leave the page covered if loading fails
    setTimeout(() => router.push(a.getAttribute('href')), 400);
  };
  return <div onClickCapture={click}>{children}<div className="veil" ref={veil} aria-hidden="true" /><img className="fly" alt="" aria-hidden="true" /></div>;
}
