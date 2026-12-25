import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { redirect, unstable_rethrow } from 'next/navigation';
import { db } from './db';
import { OrderError } from './order';
import { daysFromNow, hashToken, newToken } from './secrets';

// people:   { _id: email, role: 'owner' | 'staff', pass, link: { hash, until }, createdAt }
// sessions: { _id: hash of the cookie, email, until }
const COOKIE = 'cavinza-admin', STAY = 14; // days
const people = () => db().collection('people'), sessions = () => db().collection('sessions');

export const whoIsIt = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  const s = token && (await sessions().findOne({ _id: hashToken(token), until: { $gt: new Date() } }));
  const p = s && (await people().findOne({ _id: s.email }));
  return p ? { email: p._id, role: p.role } : null;
});

// Every admin page starts with this line.
export async function signedIn(role = 'staff') {
  const me = await whoIsIt();
  if (!me) redirect('/admin/sign-in');
  if (role === 'owner' && me.role !== 'owner') redirect('/admin');
  return me;
}

// Every change goes through here. role is 'staff', 'owner' or null for the sign in screens.
export async function run(role, work) {
  try {
    const h = await headers(), origin = h.get('origin'), host = h.get('x-forwarded-host') || h.get('host');
    if (!URL.canParse(origin) || new URL(origin).host !== host) throw new OrderError('This did not come from the admin panel, so nothing was changed.');
    const me = role && (await whoIsIt());
    if (role && !me) throw new OrderError('You have been signed out. Open the panel in a new tab, sign in, and then try again here.');
    if (role === 'owner' && me.role !== 'owner') throw new OrderError('Only an owner can do this.');
    return (await work(me, origin)) || {};
  } catch (e) {
    unstable_rethrow(e);
    if (e instanceof OrderError) return { error: e.message, field: e.field };
    console.error('admin change failed', e);
    return { error: 'That did not work. Please try again in a moment.' };
  }
}

export async function startSession(email) {
  const token = newToken(), until = daysFromNow(STAY);
  await sessions().insertOne({ _id: hashToken(token), email, until });
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/admin', expires: until });
}
export async function endSession() {
  const jar = await cookies(), token = jar.get(COOKIE)?.value;
  if (token) await sessions().deleteOne({ _id: hashToken(token) });
  jar.set(COOKIE, '', { path: '/admin', maxAge: 0 });
}
