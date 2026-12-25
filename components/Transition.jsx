'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { holdBottle, still } from './motion';

// A soft pastel wash opens from the point that was pressed, then the new page appears under it.
export default function Transition({ children }) {
  const veil = useRef(), after = useRef(null), router = useRouter(), path = usePathname();

  const lift = () => {
    if (!after.current) return;
    const { land, guard } = after.current;
    after.current = null; clearTimeout(guard);
    land?.();
    veil.current.animate([{ opacity: 1, clipPath: 'circle(200% at 50% 50%)' }, { opacity: 0, clipPath: 'circle(200% at 50% 50%)' }], { duration: 480, easing: 'ease-out', fill: 'forwards' });
  };
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(lift)); }, [path]);

  const click = (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.closest('[data-soft]') || still()) return;
    if (new URL(a.href).pathname === path) return;
    e.preventDefault();
    if (after.current) return;
    const land = /^\/perfumes\/[^?]+$/.test(a.getAttribute('href')) ? holdBottle(a) : null;
    const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, far = Math.hypot(innerWidth, innerHeight);
    veil.current.animate([{ opacity: 1, clipPath: `circle(0px at ${x}px ${y}px)` }, { opacity: 1, clipPath: `circle(${far}px at ${x}px ${y}px)` }], { duration: 420, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
    after.current = { land, guard: setTimeout(lift, 6000) }; // never leave the page covered if loading fails
    setTimeout(() => router.push(a.getAttribute('href')), 400);
  };
  return <div onClickCapture={click}>{children}<div className="veil" ref={veil} aria-hidden="true" /><img className="fly" alt="" aria-hidden="true" /></div>;
}
