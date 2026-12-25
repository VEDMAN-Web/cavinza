'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { still } from './motion';

const EASE = 'cubic-bezier(.2,.7,.2,1)', SPRING = 'cubic-bezier(.3,1.4,.5,1)';
// What moves, how it moves, how long it takes and how far apart neighbours start.
const MOVES = [
  ['.sec h2', [{ opacity: 0, translate: '0 34px' }, { opacity: 1, translate: '0 0' }], 850, EASE, 0],
  ['.grid > *, .qz > *', [{ opacity: 0, translate: '0 60px', scale: '.9' }, { opacity: 1, translate: '0 0', scale: '1' }], 800, SPRING, 90],
  ['.tiles > *', [{ opacity: 0, translate: '-70px 0' }, { opacity: 1, translate: '0 0' }], 850, EASE, 130],
  ['.pyr > li', [{ opacity: 0, translate: '0 46px', rotate: '-3deg' }, { opacity: 1, translate: '0 0', rotate: '0deg' }], 850, SPRING, 140],
  ['.bub > *', [{ opacity: 0, scale: '.2' }, { opacity: 1, scale: '1' }], 800, SPRING, 100],
  ['.jl > li, .facts > li, .spec > div', [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }], 750, EASE, 110],
  ['.acc > li', [{ opacity: 0, translate: '44px 0' }, { opacity: 1, translate: '0 0' }], 650, EASE, 80],
  ['.day, .visit, .sec .card, .boxg', [{ opacity: 0, translate: '0 70px', scale: '.94' }, { opacity: 1, translate: '0 0', scale: '1' }], 950, EASE, 0],
  ['.sec .pic', [{ opacity: 0, scale: '.9' }, { opacity: 1, scale: '1' }], 1100, EASE, 0],
  ['.sec .j, .sec .btn, .sec .tl, .chs', [{ opacity: 0, translate: '0 26px' }, { opacity: 1, translate: '0 0' }], 750, EASE, 0, 140],
  ['.ft .fg > *', [{ opacity: 0, translate: '0 36px' }, { opacity: 1, translate: '0 0' }], 800, EASE, 100],
];

// Everything below the first screen waits, then comes in as it is reached. Without scripts, or when
// the visitor prefers less motion, the page is simply there.
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (still()) return;
    const phone = innerWidth < 761; // there, everything arrives before it is read
    const plan = new Map(), page = document.querySelector('.pg');
    for (const [find, frames, duration, easing, gap, wait = 0] of MOVES) {
      for (const el of page.querySelectorAll(find)) {
        if (el.getBoundingClientRect().top < innerHeight * 0.94) continue;
        let up = el.parentElement;
        while (up && up !== page && !(plan.has(up) && !up.matches('.day, .visit'))) up = up.parentElement;
        if (up && up !== page) continue; // moves with its parent
        const n = gap ? [...el.parentNode.children].indexOf(el) % 5 : 0;
        plan.set(el, () => el.animate(frames, { duration: phone ? duration * 0.6 : duration, easing, delay: phone ? n * gap * 0.4 : wait + n * gap, fill: 'backwards' }));
      }
    }
    plan.forEach((_, el) => { el.dataset.wait = ''; }); // written after all the reading, so the page is measured only once
    const show = (el) => { const go = plan.get(el); plan.delete(el); if (!go) return; delete el.dataset.wait; go(); };
    const eye = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { eye.unobserve(e.target); show(e.target); } }), { rootMargin: `99999px 0px ${phone ? 6 : -9}% 0px` }); // anything already scrolled past counts as seen
    [...plan.keys()].forEach((el) => eye.observe(el));
    // the colour of a section opens up as it arrives
    const wash = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      wash.unobserve(e.target);
      e.target.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: EASE, fill: 'backwards', pseudoElement: '::before' });
    }), { rootMargin: '0px 0px -12% 0px' });
    page.querySelectorAll('.sec.dk').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) wash.observe(el); });
    const away = new IntersectionObserver((list) => list.forEach((e) => e.target.toggleAttribute('data-away', !e.isIntersecting)), { rootMargin: '80px 0px' });
    document.querySelectorAll('.bar, .pg section').forEach((el) => away.observe(el));
    return () => { away.disconnect(); eye.disconnect(); wash.disconnect(); plan.forEach((_, el) => delete el.dataset.wait); };
  }, [path]);
  return null;
}
