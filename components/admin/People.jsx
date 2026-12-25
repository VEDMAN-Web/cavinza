'use client';
import { useState, useTransition } from 'react';
import { addPerson, makeLink, removePerson } from '@/app/admin/actions';
import Ask from './Ask';
import { Choice, Copy, Field, offline } from './Form';
import { Title } from './Parts';

const ROLES = [['staff', 'Staff'], ['owner', 'Owner']];

export default function People({ me, list, help }) {
  const [email, setEmail] = useState(''), [role, setRole] = useState('staff'), [link, setLink] = useState(null), [out, setOut] = useState({}), [leaving, setLeaving] = useState(null), [busy, go] = useTransition();
  const ask = (send, done) => go(async () => { const r = await send().catch(offline); setOut(r); if (!r.error) done?.(r); });
  const add = (e) => { e.preventDefault(); ask(() => addPerson({ email, role }), (r) => { setLink(r); setEmail(''); }); };
  const remove = () => { const who = leaving; setLeaving(null); ask(() => removePerson(who), () => setLink((l) => (l?.email === who ? null : l))); };
  return (
    <div className="in">
      <div className="top0"><Title as="h1" help={help.people}>People</Title></div>
      {link && <section className="glass pn lnk" role="status"><div className="hd"><h2>Send this link to {link.email}</h2><Copy key={link.url} text={link.url} label="Copy link" /></div>
        <input readOnly value={link.url} aria-label="One-time link" onFocus={(e) => e.target.select()} /><p className="j">It works once, for 24 hours, and opens a page to choose a password. It is shown only now, so copy it before you leave this page.</p></section>}
      <div className="duo start">
        <form className="glass pn" onSubmit={add} noValidate><div className="hd"><Title>Add a person</Title></div>
          <Field label="Email" id="email" error={out}><input id="email" name="email" type="email" autoComplete="off" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={out.field === 'email' || undefined} /></Field>
          <Choice label="This person is" id="role" options={ROLES} value={role} onPick={setRole} error={out} />
          <button className="btn bg" disabled={busy}>Add and make a link</button>
        </form>
        <section className="glass pn"><div className="hd"><Title help={help.link}>Who can sign in</Title></div>
          <ul className="lst ppl">{list.map((p) => (
            <li key={p.email}><span className="wh"><b>{p.email}</b><small>{p.role === 'owner' ? 'Owner' : 'Staff'}. {p.email === me ? 'This is you.' : p.state + '.'}</small></span>
              {p.email !== me && <span className="bts"><button className="tl" disabled={busy} onClick={() => ask(() => makeLink(p.email), setLink)}>New link</button><button className="tl" disabled={busy} onClick={() => setLeaving(p.email)}>Remove</button></span>}</li>))}</ul>
          <div role="alert">{out.error && !out.field && <p className="err">{out.error}</p>}</div>
        </section>
      </div>
      <Ask open={!!leaving} title="Remove this person?" text={`${leaving} will be signed out at once and can no longer open the panel.`} yes="Remove" no="Keep" onYes={remove} onClose={() => setLeaving(null)} />
    </div>
  );
}
