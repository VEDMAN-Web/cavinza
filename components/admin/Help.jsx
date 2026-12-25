'use client';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

// The widest space between two words, in pixels.
function widestGap(el) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  let most = 0;
  for (let n = walk.nextNode(); n; n = walk.nextNode()) for (let i = n.data.indexOf(' '); i >= 0; i = n.data.indexOf(' ', i + 1)) { range.setStart(n, i); range.setEnd(n, i + 1); most = Math.max(most, range.getBoundingClientRect().width); }
  return most;
}

// The round (i) button. Opens on tap, Enter or Space. Closes on a tap elsewhere, Escape or a second tap.
export default function Help({ about, children }) {
  const [open, setOpen] = useState(false), box = useRef(), id = useId();
  // Short justified text can get wide gaps, so the bubble takes the width where they are smallest.
  useLayoutEffect(() => {
    if (!open) return;
    const el = box.current.querySelector('.bbl > span'), full = el.offsetWidth, tries = [];
    for (let w = full; w > full - 80; w -= 4) { el.style.width = w + 'px'; tries.push([widestGap(el), w]); }
    el.style.width = tries.reduce((a, b) => (b[0] < a[0] - 0.3 ? b : a))[1] + 'px';
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!box.current.contains(e.target)) setOpen(false); }, key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away); document.addEventListener('focusin', away); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <span className="hlp" ref={box}>
      <button type="button" className="hb-i" aria-label={'What is this? ' + about} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><i aria-hidden="true">i</i></button>
      <span className="bbl j" id={id} role="status">{open && <span>{children}</span>}</span>
    </span>
  );
}
