'use client';
import { useEffect, useState, useTransition } from 'react';
import { choosePassword, openLink, signIn } from '@/app/admin/actions';
import { offline } from './Form';

function Password({ label, complete, error, value, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <div className="fld"><div className="lb"><label htmlFor="password">{label}</label><button type="button" className="tl" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>
      <input id="password" name="password" type={show ? 'text' : 'password'} autoComplete={complete} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error || undefined} required /></div>
  );
}

export function SignIn() {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, go] = useTransition();
  const send = (e) => { e.preventDefault(); go(async () => { const r = await signIn({ email, password }); setError(r?.error || ''); }); };
  return (
    <form className="stack" onSubmit={send}><h1>Sign in</h1>
      <div className="fld"><div className="lb"><label htmlFor="email">Email</label></div><input id="email" name="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <Password label="Password" complete="current-password" error={error} value={password} onChange={setPassword} />
      <div role="alert">{error && <p className="err">{error}</p>}</div>
      <button className="btn bg full" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button></form>
  );
}

export function Welcome() {
  const [token, setToken] = useState(''), [person, setPerson] = useState(null), [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, go] = useTransition();
  useEffect(() => { const t = location.hash.slice(1); setToken(t); openLink(t).catch(offline).then(setPerson); }, []);
  const send = (e) => { e.preventDefault(); go(async () => { const r = await choosePassword({ token, password }); setError(r?.error || ''); }); };
  if (!person) return <div className="stack"><h1>Welcome</h1><p>Checking your link.</p></div>;
  if (person.error) return <div className="stack"><h1>This link does not work</h1><p className="err" role="alert">{person.error}</p></div>;
  return (
    <form className="stack" onSubmit={send}><h1>Choose your password</h1>
      <div className="fld"><div className="lb"><label htmlFor="email">Your email</label></div><input id="email" type="email" autoComplete="username" value={person.email} readOnly /></div>
      <Password label="New password, 10 letters or more" complete="new-password" error={error} value={password} onChange={setPassword} />
      <div role="alert">{error && <p className="err">{error}</p>}</div>
      <button className="btn bg full" disabled={busy}>{busy ? 'One moment' : 'Save and sign in'}</button></form>
  );
}
