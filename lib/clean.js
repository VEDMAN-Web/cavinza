import { cleanPhone, OrderError } from './order.js';
import { FAMILY, WHEN, WHO } from './scent.js';

export const tidy = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
// Links are written as [words](/address) or [words](https://address).
const LINK = /\[[^\]]+\]\((?:\/(?!\/)|https:\/\/)[^)\s]*\)/g;
export const badLink = (text) => text.replace(LINK, '').includes('](');
export const LINK_HELP = 'A link is not written properly. It should look like [vanilla](/perfume-notes/vanilla), or start with https://';

// Letters allowed in each box. The edit screens show the same numbers.
export const MAX = { name: 30, short: 40, line: 80, description: 600, story: 900, wearIt: 500, why: 300, title: 70, about: 200, topBar: 80, heading: 120, text: 2000 };
export const MOODS = { pink: 'Rose pink', lilac: 'Lilac', sky: 'Sky blue', butter: 'Butter', peach: 'Peach' };
export const INGREDIENTS = {
  cinnamon: 'Cinnamon', anise: 'Star anise', pepper: 'Pepper', saffron: 'Saffron', lemon: 'Lemon', lime: 'Lime', orange: 'Orange', bloodorange: 'Blood orange',
  pear: 'Pear', raspberry: 'Raspberry', berry: 'Berries', date: 'Dates', rose: 'Rose', peony: 'Peony', petalone: 'Petal', blossom: 'Blossom',
  jasmine: 'Jasmine', lavender: 'Lavender', sage: 'Sage', vanilla: 'Vanilla', marshmallow: 'Marshmallow', amber: 'Amber', wood: 'Wood', salt: 'Sea salt',
};
export const twoWords = (name) => name.split(' ').length === 2;
export const webAddress = (name) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-$/, '');
export function cleanAddress(v, taken) {
  const slug = tidy(v), fail = (m) => { throw new OrderError(m, 'slug'); };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 40) fail('Use only small letters, numbers and a dash between words in the web address.');
  if (taken.includes(slug)) fail('This web address is already used by another page. Please choose another.');
  return slug;
}

// The edit screen works with one flat form. These turn a perfume into the form and back.
export const EMPTY = { name: '', slug: '', short: '', line: '', description: '', story: '', wearIt: '', price: '', inStock: true, hidden: true, family: '', second: '', gender: '', wear: '', top: '', heart: '', base: '', topPics: [], heartPics: [], basePics: [], tint: 'pink', front: '', side: '', pair: '', why: '', title: '', about: '' };
export const perfumeForm = (p) => ({
  name: p.name, short: p.short, line: p.line, description: p.description, story: p.story, wearIt: p.wearIt, price: p.price ? String(p.price) : '', inStock: p.inStock, hidden: !!p.hidden,
  family: p.families[0] || '', second: p.families[1] || '', gender: p.gender, wear: p.wear, top: p.notes.top.join(', '), heart: p.notes.heart.join(', '), base: p.notes.base.join(', '),
  topPics: p.look.top, heartPics: p.look.heart, basePics: p.look.base, tint: p.look.tint, front: p.photos?.front || '', side: p.photos?.side || '',
  pair: p.pair.slug, why: p.pair.why, title: p.seo.title, about: p.seo.description,
});

// Goes through the whole form. A problem with `need` only matters when the perfume is shown on the website,
// so an unfinished perfume can be saved while it is hidden. `need` says in plain words what is missing.
// others: [{ slug, name }], hero: slugs at the top of the home page, original: it has a picture in public/img.
export function checkPerfume(form, { slug, others, hero, original }) {
  const problems = [], bad = (field, message, need) => { problems.push({ field, message, need }); };
  const words = (field, called, min, links = false) => {
    const v = tidy(form?.[field]);
    if (v.length < min) bad(field, v ? `Write a little more for ${called}.` : `Please fill in ${called}.`, called);
    if (v.length > MAX[field]) bad(field, `${cap(called)} is too long. Keep it under ${MAX[field]} letters.`);
    if (links ? badLink(v) : v.includes('](')) bad(field, links ? LINK_HELP : `Links do not work in ${called}. Please take the link out.`);
    return v;
  };
  const pick = (field, allowed, called) => {
    const v = form?.[field];
    if (v === '') bad(field, `Choose ${called}.`, called);
    else if (typeof v !== 'string' || !Object.hasOwn(allowed, v)) bad(field, `Choose ${called}.`);
    return v;
  };
  const stage = (field, called) => {
    const list = tidy(form?.[field]).split(',').map((n) => n.trim()).filter((n, i, all) => n && all.findIndex((x) => x.toLowerCase() === n.toLowerCase()) === i);
    if (!list.length) bad(field, `Write at least one ${called}.`, `the ${called}s`);
    if (list.length > 8 || list.some((n) => n.length > 30)) bad(field, `Keep to 8 ${called}s, each under 30 letters, with a comma between them.`);
    return list;
  };
  const pics = (field, called) => {
    const v = Array.isArray(form?.[field]) ? form[field] : [];
    if (!v.length) bad(field, `Choose at least one picture for the ${called}s.`, `a picture for the ${called}s`);
    if (v.length > 3 || new Set(v).size !== v.length || v.some((k) => typeof k !== 'string' || !Object.hasOwn(INGREDIENTS, k))) bad(field, `Choose up to three different pictures for the ${called}s.`);
    return v;
  };

  const name = tidy(form?.name);
  if (name.length < 2) bad('name', 'Please fill in the name.');
  else if (name.length > MAX.name) bad('name', `The name is too long. Keep it under ${MAX.name} letters.`);
  else if (others.some((p) => p.name.toLowerCase() === name.toLowerCase())) bad('name', 'Another perfume already has this name.');
  else if (hero.includes(slug) && !twoWords(name)) bad('name', 'This perfume is at the top of the home page, where names must have exactly two words. An owner can take it off in Settings first.');
  const front = form?.front || '', side = form?.side || '', id = /^[0-9a-f]{16}$/;
  if ((front && !id.test(front)) || (side && !id.test(side))) bad('front', 'Please choose the picture again.');
  else if (side && !front) bad('front', 'Choose a front picture as well.');
  else if (!front && !original) bad('front', 'Choose a front picture of the bottle.', 'a front picture');
  const price = tidy(form?.price);
  if (!price) bad('price', 'Write the price in rupees.', 'the price'); else if (!/^\d{1,5}$/.test(price) || !Number(price)) bad('price', 'Write the price in rupees, numbers only.');
  if (typeof form?.inStock !== 'boolean') bad('inStock', 'Choose if it is in stock.');
  if (typeof form?.hidden !== 'boolean') bad('hidden', 'Choose if it is shown on the website.');
  if (!Object.hasOwn(MOODS, String(form?.tint))) bad('tint', 'Choose a colour mood.');
  const out = {
    name, short: words('short', 'the short line', 3), line: words('line', 'the tagline', 3), description: words('description', 'the description', 40),
    story: words('story', 'the longer story', 40, true), wearIt: words('wearIt', 'how to wear it', 20, true),
    price: Number(price) || null, inStock: form?.inStock, hidden: form?.hidden,
    families: [pick('family', FAMILY, 'the main scent family'), form?.second].filter(Boolean), gender: pick('gender', WHO, 'who it is made for'), wear: pick('wear', WHEN, 'when it is best worn'),
    notes: { top: stage('top', 'top note'), heart: stage('heart', 'heart note'), base: stage('base', 'base note') },
    look: { tint: form?.tint, top: pics('topPics', 'top note'), heart: pics('heartPics', 'heart note'), base: pics('basePics', 'base note') },
    pair: { slug: form?.pair, why: words('why', 'the reason it pairs well', 10, true) },
    seo: { title: words('title', 'the Google title', 10), description: words('about', 'the Google description', 40) },
    ...(front && { photos: { front, ...(side && { side }) } }),
  };
  if (form?.second !== '' && !Object.hasOwn(FAMILY, String(form?.second))) bad('second', 'Choose the second scent family.');
  else if (form.second && form.second === form.family) bad('second', 'Choose two different scent families, or none for the second.');
  if (form?.pair === '') bad('pair', 'Choose another perfume that goes well with this one.', 'a perfume it pairs with');
  else if (!others.some((p) => p.slug === form?.pair)) bad('pair', 'Choose another perfume that goes well with this one.');
  return { perfume: out, problems };
}
export function cleanPerfume(form, about) {
  const { perfume, problems } = checkPerfume(form, about), first = problems.find((p) => !p.need || !form?.hidden);
  if (first) throw new OrderError(first.message, first.field);
  return perfume;
}
export const missing = (form, about) => checkPerfume(form, about).problems.filter((p) => p.need).map((p) => p.need);

// Numbers become text for the boxes on the screen.
export const settingsForm = ({ deliveryCharge: d, freeDeliveryAbove: f, ...rest }) => ({ ...rest, deliveryCharge: d === null ? '' : String(d), freeDeliveryAbove: f === null ? '' : String(f) });
const rupeesOrNothing = (form, field, called) => {
  const v = tidy(form?.[field]);
  if (!/^\d{0,5}$/.test(v)) throw new OrderError(`Write ${called} in rupees, numbers only, or leave the box empty.`, field);
  return v === '' ? null : Number(v);
};
export function cleanSettings(form, products) {
  const phone = tidy(form?.phone).replace(/\D/g, '').replace(/^(?:0091|91|0)(?=\d{10}$)/, '');
  if (!/^[1-9]\d{9}$/.test(phone)) throw new OrderError('Write the shop phone with 10 digits. For a landline, include the city code.', 'phone');
  let whatsapp;
  try { whatsapp = cleanPhone(form.whatsapp); } catch { throw new OrderError('Write the WhatsApp number as a 10 digit Indian mobile number.', 'whatsapp'); }
  const topBar = tidy(form.topBar);
  if (topBar.length < 5 || topBar.length > MAX.topBar) throw new OrderError(`Write a top bar message of 5 to ${MAX.topBar} letters.`, 'topBar');
  const deliveryCharge = rupeesOrNothing(form, 'deliveryCharge', 'the delivery charge'), freeDeliveryAbove = rupeesOrNothing(form, 'freeDeliveryAbove', 'the amount for free delivery');
  if (freeDeliveryAbove === 0) throw new OrderError('For free delivery on every order, write 0 as the delivery charge and leave this box empty.', 'freeDeliveryAbove');
  const place = Object.fromEntries([['street', 'the shop and street', 5, 120], ['city', 'the city', 2, 40], ['state', 'the state', 2, 40], ['hours', 'the opening hours', 0, 80]].map(([k, called, min, max]) => {
    const v = tidy(form[k]);
    if (v.length < min || v.length > max) throw new OrderError(v.length > max ? `Keep ${called} under ${max} letters.` : `Please fill in ${called}.`, k);
    return [k, v];
  }));
  const map = tidy(form.map), instagram = tidy(form.instagram).replace(/^(https:\/\/)?(www\.)?instagram\.com\//i, '').replace(/^@|\/.*$/g, '');
  if (!/^https:\/\/\S+$/.test(map) || map.length > 500) throw new OrderError('Paste the link from Google Maps. It starts with https://', 'map');
  if (!/^[\w.]{1,30}$/.test(instagram)) throw new OrderError('Write only the Instagram name, for example cavinza.in', 'instagram');
  const hero = Array.isArray(form.hero) ? form.hero : [], found = hero.map((s) => products.find((p) => p.slug === s));
  if (hero.length !== 5 || new Set(hero).size !== 5 || found.includes(undefined)) throw new OrderError('Choose five different perfumes for the home page.', 'hero');
  const long = found.find((p) => !twoWords(p.name));
  if (long) throw new OrderError(`${long.name} cannot be used here, because the name needs exactly two words.`, 'hero');
  if (typeof form.cod !== 'boolean' || typeof form.upi !== 'boolean' || !(form.cod || form.upi)) throw new OrderError('Keep at least one way to pay switched on.', 'pay');
  return { phone, whatsapp, topBar, ...place, map, instagram, deliveryCharge, freeDeliveryAbove, hero, cod: form.cod, upi: form.upi };
}

// One page of text: [[heading, text], ...]. The number at the end of the field name says which part is wrong.
export function cleanPage(form, id = '') {
  const items = Array.isArray(form?.items) ? form.items : [];
  if (!items.length) throw new OrderError('Keep at least one part on this page.');
  if (items.length > 40) throw new OrderError('Keep to 40 parts on one page.');
  const out = items.map((it) => [tidy(it?.[0]), tidy(it?.[1])]);
  out.forEach(([h, t], i) => {
    if (h.length < 3 || h.length > MAX.heading) throw new OrderError(`Write a heading of 3 to ${MAX.heading} letters.`, id + 'h' + i);
    if (h.includes('](')) throw new OrderError('Links do not work in a heading. Please put the link in the text.', id + 'h' + i);
    if (out.findIndex((x) => x[0].toLowerCase() === h.toLowerCase()) !== i) throw new OrderError('Another part already has this heading.', id + 'h' + i);
    if (t.length < 10 || t.length > MAX.text) throw new OrderError(`Write a text of 10 to ${MAX.text} letters.`, id + 't' + i);
    if (badLink(t)) throw new OrderError(LINK_HELP, id + 't' + i);
  });
  return out;
}
