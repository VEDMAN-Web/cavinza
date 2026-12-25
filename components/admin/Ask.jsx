'use client';
import { useEffect, useRef } from 'react';

// A question that needs a clear yes before anything happens.
export default function Ask({ open, title, text, yes, no, onYes, onClose }) {
  const box = useRef();
  useEffect(() => { if (open) box.current.showModal(); else box.current.close(); }, [open]);
  return (
    <dialog className="ask" ref={box} onClose={onClose} aria-labelledby="ask-title">
      <h2 id="ask-title">{title}</h2><p className="j">{text}</p>
      <div className="row"><button type="button" className="btn bg" onClick={onYes}>{yes}</button><button type="button" className="btn bo" onClick={onClose}>{no}</button></div>
    </dialog>
  );
}
