// Movement shared by several parts of the page. All of it is skipped when the visitor prefers less motion.
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const flyer = () => document.querySelector('.fly');
const place = (r, s = 1, lift = 0) => `translate(${r.left}px, ${r.top - lift}px) scale(${s})`;
const load = (f, img, r) => { f.src = img.currentSrc || img.src; f.style.height = r.height + 'px'; f.style.width = 'auto'; };

export function flyToBag(from) {
  const box = from.closest('.pc,.pdp'), img = box?.querySelector('.im img.f, .gal > img'), bag = document.querySelector('[data-bag]'), f = flyer();
  if (!img || !bag || !f || still()) return;
  const r = img.getBoundingClientRect(), to = bag.getBoundingClientRect();
  load(f, img, r);
  f.animate([
    { opacity: 1, transform: place(r) },
    { opacity: 1, transform: place({ left: (r.left + to.left) / 2, top: Math.min(r.top, to.top) }, 0.55, 30), offset: 0.5 },
    { opacity: 0.2, transform: place({ left: to.left + to.width / 4, top: to.top + to.height / 4 }, 0.06) },
  ], { duration: 760, easing: 'cubic-bezier(.45,0,.55,1)' });
  setTimeout(() => bag.animate([{ transform: 'none' }, { transform: 'scale(1.35) rotate(-12deg)' }, { transform: 'scale(.9) rotate(8deg)' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' }), 640);
}

// Holds a bottle on screen while the next page loads, then lands it in that page's picture.
export function holdBottle(link) {
  const img = link.closest('.pc,.hero,.bagl li')?.querySelector('.im img.f, .hb .on img, .im img'), f = flyer();
  if (!img || !f) return null;
  const r = img.getBoundingClientRect();
  load(f, img, r);
  const held = f.animate([{ opacity: 1, transform: place(r) }, { opacity: 1, transform: place(r) }], { duration: 5000 });
  return () => {
    held.cancel();
    const g = document.querySelector('.gal > img');
    if (!g || !r.height) return;
    const box = g.parentNode.getBoundingClientRect(), k = g.offsetHeight / r.height;
    const to = place({ top: box.bottom - parseFloat(getComputedStyle(g).bottom) - g.offsetHeight, left: box.left + box.width / 2 - (r.width * k) / 2 }, k);
    f.animate([{ opacity: 1, transform: place(r) }, { opacity: 1, transform: to, offset: 0.92 }, { opacity: 0, transform: to }], { duration: 780, easing: 'cubic-bezier(.4,0,.2,1)' });
    g.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 700 });
  };
}
