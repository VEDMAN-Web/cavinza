'use client';
import { whatsapp } from '@/lib/site';
import { useStore } from './Store';

const ABOUT = ['Choosing a perfume', 'An order I placed', 'Wedding or bulk gifts', 'Selling Cavinza in my shop'];
export default function ContactForm() {
  const { shop } = useStore();
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(whatsapp(shop.whatsapp, `Hello Cavinza, I am ${f.get('name')}.\nAbout: ${f.get('about')}\n\n${f.get('message')}`), '_blank', 'noopener');
  };
  return (
    <form className="glass card stack" style={{ gap: 16 }} onSubmit={send}><h2 style={{ fontSize: 21 }}>Write to us</h2>
      <div className="f2"><label className="fld">Your name<input type="text" name="name" autoComplete="name" required maxLength={80} /></label>
        <label className="fld">What is it about?<select name="about">{ABOUT.map((a) => <option key={a}>{a}</option>)}</select></label></div>
      <label className="fld">Your message<textarea name="message" required maxLength={1000} /></label>
      <button className="btn bg">Send on WhatsApp</button><p style={{ color: 'var(--mu)', fontSize: 14.5 }}>WhatsApp opens with your message ready to send.</p></form>
  );
}
