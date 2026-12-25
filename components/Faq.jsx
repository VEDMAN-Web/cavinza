'use client';
import { useState } from 'react';
import Icon from './Icon';
import Rich from './Rich';

// Questions that open one at a time. All answers are in the page from the start, so Google can read them.
export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="acc">{items.map(([q, a], i) => (
      <li key={q} className={open === i ? 'on' : ''}>
        <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<Icon name="plus" /></button>
        <div className="open" inert={open !== i}><div><p className="j"><Rich>{a}</Rich></p></div></div>
      </li>))}</ul>
  );
}
