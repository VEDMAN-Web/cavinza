import { policies } from '../content/help';
import { pages } from '../content/pages';
import { allNotes, allPosts, getCollections } from './content';
import { db } from './db';
import { dayStart } from './desk';
import { allPerfumes, picOf } from './perfumes';

export const RANGES = [[1, 'Today'], [7, '7 days'], [28, '28 days'], [90, '90 days']];
export const rangeOf = (v) => (RANGES.some(([n]) => n === +v) ? +v : 7);
const HOUR = 3600_000, DAY = 24 * HOUR, zone = 'Asia/Kolkata';
const visits = () => db().collection('visits'), views = () => db().collection('views'), orders = () => db().collection('orders');
const during = (from, to) => ({ at: { $gte: from, $lt: to } }), placed = (from, to) => ({ createdAt: { $gte: from, $lt: to }, status: { $ne: 'cancelled' } });
const yes = (k) => ({ $sum: { $cond: ['$' + k, 1, 0] } });

// This time, and the same length of time before it, up to the same hour.
export function spansOf(days, now = Date.now()) {
  const from = dayStart(days - 1, now);
  return { now: [from, new Date(now + 1000)], before: [new Date(from - days * DAY), new Date(now - days * DAY)] };
}
async function people(from, to) {
  const [r] = await visits().aggregate([{ $match: during(from, to) },
    { $group: { _id: '$v', n: { $sum: 1 }, pages: { $sum: '$pages' }, secs: { $sum: '$secs' }, again: { $max: '$again' }, perfume: { $max: '$perfume' }, bag: { $max: '$bag' }, checkout: { $max: '$checkout' }, order: { $max: '$order' } } },
    { $group: { _id: null, people: { $sum: 1 }, visits: { $sum: '$n' }, pages: { $sum: '$pages' }, secs: { $sum: '$secs' }, again: yes('again'), perfume: yes('perfume'), bag: yes('bag'), checkout: yes('checkout'), order: yes('order') } }]).toArray();
  return r || { people: 0, visits: 0, pages: 0, secs: 0, again: 0, perfume: 0, bag: 0, checkout: 0, order: 0 };
}
async function sales(from, to) {
  const [r] = await orders().aggregate([{ $match: placed(from, to) }, { $group: { _id: null, n: { $sum: 1 }, sum: { $sum: '$total' } } }]).toArray();
  return r || { n: 0, sum: 0 };
}
export async function totals(days) {
  const { now, before } = spansOf(days), [p, q, s, t] = await Promise.all([people(...now), people(...before), sales(...now), sales(...before)]);
  return { now: { ...p, orders: s.n, sales: s.sum }, before: { ...q, orders: t.n, sales: t.sum } };
}

// One point for every hour of today, or for every day.
export async function series(days) {
  const [from, to] = spansOf(days).now, hours = days === 1, format = hours ? '%H' : '%Y-%m-%d', key = (date) => ({ $dateToString: { date, format, timezone: zone } });
  const [a, b] = await Promise.all([
    visits().aggregate([{ $match: during(from, to) }, { $group: { _id: { k: key('$at'), v: '$v' }, pages: { $sum: '$pages' } } }, { $group: { _id: '$_id.k', people: { $sum: 1 }, pages: { $sum: '$pages' } } }]).toArray(),
    orders().aggregate([{ $match: placed(from, to) }, { $group: { _id: key('$createdAt'), orders: { $sum: 1 }, sales: { $sum: '$total' } } }]).toArray(),
  ]);
  const n = hours ? 24 : days, at = (list, k) => list.find((x) => x._id === k) || {};
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(+from + i * (hours ? HOUR : DAY)), k = hours ? String(i).padStart(2, '0') : d.toLocaleDateString('en-CA', { timeZone: zone });
    const label = hours ? d.toLocaleTimeString('en-IN', { timeZone: zone, hour: 'numeric' }) : d.toLocaleDateString('en-IN', { timeZone: zone, day: 'numeric', month: 'short' });
    return { label, people: at(a, k).people || 0, pages: at(a, k).pages || 0, orders: at(b, k).orders || 0, sales: at(b, k).sales || 0 };
  });
}

// Visitors by where they came from, their device or the first page they saw.
export async function byVisit(field, days, limit = 8) {
  const list = await visits().aggregate([{ $match: during(...spansOf(days).now) }, { $group: { _id: { k: '$' + field, v: '$v' } } }, { $group: { _id: '$_id.k', n: { $sum: 1 } } }, { $sort: { n: -1, _id: 1 } }, { $limit: limit }]).toArray();
  return list.map((x) => ({ name: x._id, n: x.n }));
}
export async function topPages(days, limit = 8) {
  const list = await views().aggregate([{ $match: { ...during(...spansOf(days).now), kind: 'view' } }, { $group: { _id: '$path', n: { $sum: 1 } } }, { $sort: { n: -1, _id: 1 } }, { $limit: limit }]).toArray();
  return list.map((x) => ({ name: x._id, n: x.n }));
}
export async function byHour(days) {
  const list = await visits().aggregate([{ $match: during(...spansOf(days).now) }, { $group: { _id: { $hour: { date: '$at', timezone: zone } }, n: { $sum: 1 } } }]).toArray();
  return Array.from({ length: 24 }, (_, h) => ({ label: `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`, visits: list.find((x) => x._id === h)?.n || 0 }));
}
export async function byCity(days, limit = 8) {
  const list = await orders().aggregate([{ $match: placed(...spansOf(days).now) }, { $group: { _id: { $toLower: '$customer.city' }, name: { $first: '$customer.city' }, n: { $sum: 1 } } }, { $sort: { n: -1, _id: 1 } }, { $limit: limit }]).toArray();
  return list.map((x) => ({ name: x.name, n: x.n }));
}

// The name of a page in plain words, for example Desert Angel for /perfumes/desert-angel.
const PLAIN = { '/bag': 'Bag', '/saved': 'Saved perfumes', '/checkout': 'Checkout', '/order': 'Order placed', '/track': 'Track your order', '/perfumes': 'All perfumes', '/questions': 'Questions and answers', ...Object.fromEntries(Object.entries(policies).map(([k, p]) => ['/' + k, p.name])) };
export async function namer() {
  const names = { ...Object.fromEntries(Object.entries(pages).filter(([k]) => k !== 'shared' && k !== 'questions-top').map(([, p]) => [p.path, p.name])), ...PLAIN };
  for (const c of await getCollections()) names['/perfumes/' + c.slug] = c.name;
  for (const p of await allPerfumes()) names['/perfumes/' + p.slug] = p.name;
  for (const n of await allNotes()) names['/perfume-notes/' + n.slug] = 'Note: ' + n.name;
  for (const p of await allPosts()) names['/journal/' + p.slug] = p.title;
  return (path) => names[path] || path;
}

const NOW = 5 * 60_000;
export const online = () => visits().countDocuments({ last: { $gte: new Date(Date.now() - NOW) } });
export const onlineList = () => visits().find({ last: { $gte: new Date(Date.now() - NOW) } }).sort({ last: -1 }).limit(12).toArray();
export const countingSince = async () => (await visits().find().sort({ at: 1 }).limit(1).toArray())[0]?.at;

// Every perfume with its visitors, bags, bottles sold and sales. A gift box is shared equally by its three bottles.
export async function perfumeReport(days) {
  const [from, to] = spansOf(days).now;
  const [list, seen, sold] = await Promise.all([allPerfumes(),
    views().aggregate([{ $match: { ...during(from, to), slug: { $exists: true } } }, { $group: { _id: { slug: '$slug', kind: '$kind', v: '$v' }, n: { $sum: 1 } } }, { $group: { _id: { slug: '$_id.slug', kind: '$_id.kind' }, people: { $sum: 1 }, n: { $sum: '$n' } } }]).toArray(),
    orders().aggregate([{ $match: placed(from, to) }, { $unwind: '$items' }, { $set: { part: { $divide: ['$items.amount', { $size: '$items.slugs' }] } } }, { $unwind: '$items.slugs' }, { $group: { _id: '$items.slugs', bottles: { $sum: '$items.q' }, sales: { $sum: '$part' }, in: { $addToSet: '$number' } } }]).toArray(),
  ]);
  const at = (slug, kind) => seen.find((x) => x._id.slug === slug && x._id.kind === kind) || { people: 0, n: 0 };
  return list.map((p) => {
    const s = sold.find((x) => x._id === p.slug);
    return { slug: p.slug, name: p.name, pic: picOf(p), tint: p.look.tint, hidden: !!p.hidden, inStock: p.inStock, views: at(p.slug, 'view').n, people: at(p.slug, 'view').people, bag: at(p.slug, 'bag').people, bottles: s?.bottles || 0, orders: s?.in.length || 0, sales: Math.round(s?.sales || 0) };
  });
}

// Everybody who has ordered, found by their mobile number.
export async function customers(find = '') {
  const clean = find.trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), like = clean && { $regex: clean, $options: 'i' }, digits = find.replace(/\D/g, '').slice(-10);
  return orders().aggregate([
    ...(clean ? [{ $match: { $or: [{ 'customer.name': like }, { 'customer.city': like }, ...(digits.length > 2 ? [{ 'customer.phone': { $regex: digits } }] : [])] } }] : []),
    { $sort: { createdAt: -1 } },
    { $group: { _id: '$customer.phone', name: { $first: '$customer.name' }, city: { $first: '$customer.city' }, last: { $first: '$createdAt' }, number: { $first: '$number' }, orders: { $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 0, 1] } }, spent: { $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 0, '$total'] } } } },
    { $sort: { last: -1 } }, { $limit: 200 }]).toArray();
}
