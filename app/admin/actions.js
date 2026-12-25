'use server';
import { refresh, revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { collections } from '@/content/collections';
import { policies } from '@/content/help';
import { endSession, run, startSession } from '@/lib/admin';
import { cleanAddress, cleanPage, cleanPerfume, cleanSettings, perfumeForm, settingsForm } from '@/lib/clean';
import { db } from '@/lib/db';
import { canMove } from '@/lib/desk';
import { tooMany } from '@/lib/limit';
import { hasPhoto } from '@/lib/media';
import { OrderError } from '@/lib/order';
import { allPerfumes, hasOriginal } from '@/lib/perfumes';
import { checkPassword, cleanEmail, hashPassword, hashToken, newLink } from '@/lib/secrets';
import { getSettings } from '@/lib/settings';

const people = () => db().collection('people'), orders = () => db().collection('orders'), products = () => db().collection('products');
const showOnSite = () => revalidatePath('/', 'layout');

/* signing in */
const QUARTER = 15 * 60_000;
export async function signIn({ email, password }) {
  return run(null, async () => {
    const who = cleanEmail(email), byEmail = { headers: new Map([['x-real-ip', who]]) };
    if (tooMany({ headers: await headers() }, 10, QUARTER, 'sign in ') || tooMany(byEmail, 20, QUARTER, 'email ')) throw new OrderError('Too many tries. Please wait 15 minutes and try again.');
    const p = who && (await people().findOne({ _id: who })), known = typeof password === 'string' && password.length <= 200 && (await checkPassword(password, p?.pass));
    if (!known) throw new OrderError('The email or the password is not right.');
    await startSession(who);
    redirect('/admin');
  });
}
export async function signOut() {
  return run(null, async () => { await endSession(); redirect('/admin/sign-in'); });
}

const OLD_LINK = 'This link has already been used, or it is older than 24 hours. Ask an owner for a new one.';
const byLink = (token) => ({ 'link.hash': hashToken(typeof token === 'string' ? token : ''), 'link.until': { $gt: new Date() } });
export async function openLink(token) {
  return run(null, async () => {
    const p = await people().findOne(byLink(token));
    if (!p) throw new OrderError(OLD_LINK);
    return { email: p._id };
  });
}
export async function choosePassword({ token, password }) {
  return run(null, async () => {
    if (typeof password !== 'string' || password.length < 10 || password.length > 200) throw new OrderError('Use at least 10 letters or numbers.', 'password');
    if (!(await people().findOne(byLink(token)))) throw new OrderError(OLD_LINK);
    const p = await people().findOneAndUpdate(byLink(token), { $set: { pass: await hashPassword(password) }, $unset: { link: '' } });
    if (!p) throw new OrderError(OLD_LINK);
    await db().collection('sessions').deleteMany({ email: p._id });
    await startSession(p._id);
    redirect('/admin');
  });
}

/* orders */
export async function moveOrder({ number, from, to }) {
  return run('staff', async () => {
    const o = await orders().findOne({ number: String(number) });
    if (!o) throw new OrderError('We could not find this order.');
    refresh();
    const moved = o.status === from && canMove(o, to) && (await orders().updateOne({ number: o.number, status: from }, { $set: { status: to }, $push: { history: { status: to, at: new Date() } } })).modifiedCount;
    if (!moved) throw new OrderError('Somebody else has already moved this order. You now see where it is.');
  });
}
export async function saveOrder(number, form) {
  return run('staff', async () => {
    const delivery = String(form?.delivery ?? '').trim(), note = String(form?.note ?? '').trim();
    if (!/^\d{0,4}$/.test(delivery)) throw new OrderError('Write the delivery charge in rupees, numbers only.', 'delivery');
    if (note.length > 1000) throw new OrderError('Keep the note under 1000 letters.', 'note');
    const r = await orders().updateOne({ number: String(number) }, { $set: { delivery: delivery === '' ? null : Number(delivery), privateNote: note } });
    if (!r.matchedCount) throw new OrderError('We could not find this order.');
    refresh();
    return { saved: { delivery: delivery === '' ? '' : String(Number(delivery)), note } };
  });
}

/* perfumes */
export async function setStock(slug, inStock) {
  return run('staff', async () => {
    const r = await products().updateOne({ slug: String(slug) }, { $set: { inStock: inStock === true } });
    if (!r.matchedCount) throw new OrderError('We could not find this perfume.');
    showOnSite();
  });
}
export async function movePerfume(slug, by) {
  return run('staff', async () => {
    const list = await allPerfumes(), i = list.findIndex((p) => p.slug === slug), a = list[i], b = list[i + (by === 1 ? 1 : -1)];
    if (!a || !b) return;
    await products().bulkWrite([[a, b.order], [b, a.order]].map(([p, order]) => ({ updateOne: { filter: { slug: p.slug }, update: { $set: { order } } } })));
    showOnSite();
  });
}
async function readPerfume(form, slug, list) {
  const p = cleanPerfume(form, { slug, others: list.filter((x) => x.slug !== slug), hero: (await getSettings()).hero, original: hasOriginal(slug) });
  for (const id of Object.values(p.photos || {})) if (!(await hasPhoto(id))) throw new OrderError('Please choose the picture again.', 'front');
  return p;
}
export async function savePerfume(slug, form) {
  return run('staff', async () => {
    const list = await allPerfumes();
    if (!list.some((p) => p.slug === slug)) throw new OrderError('We could not find this perfume.');
    const p = await readPerfume(form, slug, list);
    await products().updateOne({ slug }, { $set: p, ...(!p.photos && { $unset: { photos: '' } }) });
    showOnSite();
    return { saved: perfumeForm(p) };
  });
}
// A new perfume always starts hidden.
export async function createPerfume(form) {
  return run('staff', async () => {
    const list = await allPerfumes(), taken = [...list, ...collections].map((x) => x.slug);
    const p = await readPerfume({ ...form, hidden: true }, '', list), slug = cleanAddress(form?.slug, [...taken, 'new']);
    try { await products().insertOne({ slug, order: Math.max(0, ...list.map((x) => x.order)) + 1, ...p }); } catch (e) {
      if (e.code === 11000) throw new OrderError('This web address is already used by another page. Please choose another.', 'slug');
      throw e;
    }
    showOnSite();
    return { slug };
  });
}

/* text of the help pages */
export async function savePage(page, form) {
  return run('staff', async () => {
    if (page !== 'questions' && !Object.hasOwn(policies, String(page))) throw new OrderError('We could not find this page.');
    const items = cleanPage(form);
    await db().collection('settings').updateOne({ _id: 'pages' }, { $set: { [page]: items } }, { upsert: true });
    showOnSite();
    return { saved: { items } };
  });
}

/* settings and people, owners only */
export async function saveSettings(form) {
  return run('owner', async () => {
    const saved = cleanSettings(form, await allPerfumes());
    await db().collection('settings').updateOne({ _id: 'shop' }, { $set: saved }, { upsert: true });
    showOnSite();
    return { saved: settingsForm(saved) };
  });
}
export async function addPerson({ email, role }) {
  return run('owner', async (me, origin) => {
    const who = cleanEmail(email), { url, link } = newLink(origin);
    if (!who) throw new OrderError('Write a full email address.', 'email');
    if (!['owner', 'staff'].includes(role)) throw new OrderError('Choose owner or staff.', 'role');
    if (await people().findOne({ _id: who })) throw new OrderError('This person is already on the list. Use New link beside the name.', 'email');
    await people().insertOne({ _id: who, role, link, createdAt: new Date() });
    refresh();
    return { email: who, url };
  });
}
export async function makeLink(email) {
  return run('owner', async (me, origin) => {
    const { url, link } = newLink(origin), r = await people().updateOne({ _id: String(email) }, { $set: { link } });
    if (!r.matchedCount) throw new OrderError('This person is no longer on the list.');
    return { email, url };
  });
}
// An owner cannot remove themselves, so there is always at least one owner left.
export async function removePerson(email) {
  return run('owner', async (me) => {
    if (email === me.email) throw new OrderError('You cannot remove yourself. Another owner can do it.');
    await people().deleteOne({ _id: String(email) });
    await db().collection('sessions').deleteMany({ email: String(email) });
    refresh();
  });
}
