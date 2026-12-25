import { cleanPhone, OrderError } from './order.js';
import { FAMILY, WHEN, WHO } from './scent.js';

const tidy = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
const LINK = /\[[^\]]+\]\(\/(?!\/)[^)\s]*\)/g;

// Letters allowed in each box. The edit screen shows the same numbers.
export const MAX = { name: 30, short: 40, line: 80, description: 600, story: 900, wearIt: 500, why: 300, title: 70, about: 200, topBar: 80 };

function words(form, field, called, min, links = false) {
  const v = tidy(form?.[field]), fail = (m) => { throw new OrderError(m, field); };
  if (v.length < min) fail(v ? `Write a little more for ${called}.` : `Please fill in ${called}.`);
  if (v.length > MAX[field]) fail(`${called[0].toUpperCase()}${called.slice(1)} is too long. Keep it under ${MAX[field]} letters.`);
  if ((links ? v.replace(LINK, '') : v).includes('](')) fail(links ? 'A link is not written properly. It should look like [vanilla](/perfume-notes/vanilla).' : `Links do not work in ${called}. Please take the link out.`);
  return v;
}
function pick(form, field, allowed, message) {
  if (typeof form?.[field] !== 'string' || !Object.hasOwn(allowed, form[field])) throw new OrderError(message, field);
  return form[field];
}
function notes(form, field, called) {
  const list = tidy(form?.[field]).split(',').map((n) => n.trim()).filter((n, i, all) => n && all.findIndex((x) => x.toLowerCase() === n.toLowerCase()) === i);
  if (!list.length) throw new OrderError(`Write at least one ${called}.`, field);
  if (list.length > 8 || list.some((n) => n.length > 30)) throw new OrderError(`Keep to 8 ${called}s, each under 30 letters, with a comma between them.`, field);
  return list;
}
export const twoWords = (name) => name.split(' ').length === 2;

// The edit screen works with one flat form. These two turn a perfume into the form and back.
export const perfumeForm = (p) => ({
  name: p.name, short: p.short, line: p.line, description: p.description, story: p.story, wearIt: p.wearIt, price: String(p.price), inStock: p.inStock,
  family: p.families[0], second: p.families[1] || '', gender: p.gender, wear: p.wear, top: p.notes.top.join(', '), heart: p.notes.heart.join(', '), base: p.notes.base.join(', '),
  pair: p.pair.slug, why: p.pair.why, title: p.seo.title, about: p.seo.description,
});
export function cleanPerfume(form, slug, products, hero) {
  const name = words(form, 'name', 'the name', 2);
  if (products.some((p) => p.slug !== slug && p.name.toLowerCase() === name.toLowerCase())) throw new OrderError('Another perfume already has this name.', 'name');
  if (hero.includes(slug) && !twoWords(name)) throw new OrderError('This perfume is at the top of the home page, where names must have exactly two words. An owner can take it off in Settings first.', 'name');
  const short = words(form, 'short', 'the short line', 3), line = words(form, 'line', 'the tagline', 3);
  const description = words(form, 'description', 'the description', 40), story = words(form, 'story', 'the longer story', 40, true), wearIt = words(form, 'wearIt', 'how to wear it', 20, true);
  const price = /^\d{1,5}$/.test(tidy(form.price)) ? Number(tidy(form.price)) : 0;
  if (!price) throw new OrderError('Write the price in rupees, numbers only.', 'price');
  if (typeof form.inStock !== 'boolean') throw new OrderError('Choose if it is in stock.', 'inStock');
  const family = pick(form, 'family', FAMILY, 'Choose the main scent family.'), second = form.second === '' ? '' : pick(form, 'second', FAMILY, 'Choose the second scent family.');
  if (family === second) throw new OrderError('Choose two different scent families, or none for the second.', 'second');
  const gender = pick(form, 'gender', WHO, 'Choose who it is made for.'), wear = pick(form, 'wear', WHEN, 'Choose when it is best worn.');
  const all = { top: notes(form, 'top', 'top note'), heart: notes(form, 'heart', 'heart note'), base: notes(form, 'base', 'base note') };
  if (form.pair === slug || !products.some((p) => p.slug === form.pair)) throw new OrderError('Choose another perfume that goes well with this one.', 'pair');
  return {
    name, short, line, description, story, wearIt, price, inStock: form.inStock, families: second ? [family, second] : [family], gender, wear, notes: all,
    pair: { slug: form.pair, why: words(form, 'why', 'the reason', 10, true) },
    seo: { title: words(form, 'title', 'the Google title', 10), description: words(form, 'about', 'the Google description', 40) },
  };
}

export function cleanSettings(form, products) {
  const phone = tidy(form?.phone).replace(/\D/g, '').replace(/^(?:0091|91|0)(?=\d{10}$)/, '');
  if (!/^[1-9]\d{9}$/.test(phone)) throw new OrderError('Write the shop phone with 10 digits. For a landline, include the city code.', 'phone');
  let whatsapp;
  try { whatsapp = cleanPhone(form.whatsapp); } catch { throw new OrderError('Write the WhatsApp number as a 10 digit Indian mobile number.', 'whatsapp'); }
  const topBar = words(form, 'topBar', 'the top bar message', 5);
  const hero = Array.isArray(form.hero) ? form.hero : [], found = hero.map((s) => products.find((p) => p.slug === s));
  if (hero.length !== 5 || new Set(hero).size !== 5 || found.includes(undefined)) throw new OrderError('Choose five different perfumes for the home page.', 'hero');
  const long = found.find((p) => !twoWords(p.name));
  if (long) throw new OrderError(`${long.name} cannot be used here, because the name needs exactly two words.`, 'hero');
  if (typeof form.cod !== 'boolean' || typeof form.upi !== 'boolean' || !(form.cod || form.upi)) throw new OrderError('Keep at least one way to pay switched on.', 'pay');
  return { phone, whatsapp, topBar, hero, cod: form.cod, upi: form.upi };
}
