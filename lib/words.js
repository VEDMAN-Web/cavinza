import { kinds } from '../content/pages.js';
import { badLink, cleanPage, INGREDIENTS, LINK_HELP, MOODS, tidy } from './clean.js';
import { OrderError } from './order.js';

// Most letters for each kind of box. The edit screens show the same numbers.
export const LONG = { line: 100, button: 40, address: 200, title: 70, about: 200, text: 1200 };
const isUpload = (v) => /^[0-9a-f]{16}$/.test(v);

// Checks one set of fields. perfumes: slugs, hasPicture: tells whether an uploaded picture exists.
// Kinds that end with a question mark may stay empty.
export async function cleanFields(fields, form, { perfumes, hasPicture }) {
  const out = {};
  for (const [key, [type, label, first]] of Object.entries(fields)) {
    const kind = type.replace('?', ''), free = type.endsWith('?'), v = form?.[key], fail = (m) => { throw new OrderError(m, key); };
    if (kind === 'list') out[key] = cleanPage({ items: v }, key + '-');
    else if (kind === 'perfumes') {
      if (!Array.isArray(v) || !v.length || v.length > 8 || new Set(v).size !== v.length || v.some((s) => !perfumes.includes(s))) fail('Choose one to eight perfumes.');
      out[key] = v;
    } else if (kind === 'perfume') out[key] = perfumes.includes(v) ? v : fail('Choose a perfume.');
    else if (kind === 'ingredient') out[key] = typeof v === 'string' && Object.hasOwn(INGREDIENTS, v) ? v : fail('Choose an ingredient picture.');
    else if (kind === 'mood') out[key] = typeof v === 'string' && Object.hasOwn(MOODS, v) ? v : fail('Choose a colour mood.');
    else if (kind === 'picture') out[key] = v === first || (typeof v === 'string' && isUpload(v) && (await hasPicture(v))) ? v : fail('Please choose the picture again.');
    else {
      const t = tidy(v), min = kind === 'button' ? 2 : kind === 'text' || kind === 'about' ? 10 : 3;
      if (!t && free) { out[key] = ''; continue; }
      if (t.length < min) fail(t ? `Write a little more in this box: ${label}.` : `Please fill in this box: ${label}.`);
      if (t.length > LONG[kind]) fail(`This is too long. Keep it under ${LONG[kind]} letters.`);
      if (kind === 'address' && !/^(\/(?!\/)|https:\/\/)\S*$/.test(t)) fail('An address starts with / for this website, or with https:// for another one.');
      if (kind === 'text' ? badLink(t) : t.includes('](')) fail(kind === 'text' ? LINK_HELP : 'Links do not work in this box. Please take the link out.');
      out[key] = t;
    }
  }
  return out;
}

// The order of the sections of a page, and which of them are hidden.
export function cleanOrder(ids, { order, off }) {
  if (!Array.isArray(order) || order.length !== ids.length || ids.some((x) => !order.includes(x))) throw new OrderError('Please open this page again and repeat the change.');
  return { order, off: ids.filter((x) => Array.isArray(off) && off.includes(x)) };
}

// The edit screen uses flat fields. These turn a guide, a note or a collection into them and back.
const words = (t) => t.toLowerCase().split(',').map((x) => x.trim()).filter(Boolean);
export const toForm = {
  journal: (p) => ({ heading: p.title, topic: p.topic, lead: p.lead, body: p.body, perfumes: p.perfumes, title: p.seo.title, description: p.seo.description }),
  notes: (n) => ({ heading: n.name, match: n.match, exclude: (n.exclude || []).join(', '), icon: n.icon, tint: n.tint, smells: n.smells, does: n.does, choose: n.choose, title: n.title, description: n.description }),
  collections: (c) => ({ heading: c.name, chip: c.chip || '', intro: c.intro, more: c.heading, lead: c.lead || '', body1: c.body[0], body2: c.body[1], title: c.title, description: c.description }),
};
export const fromForm = {
  journal: ({ heading, title, description, ...f }) => ({ ...f, title: heading, seo: { title, description } }),
  notes: ({ heading, match, exclude, ...f }) => ({ ...f, name: heading, match: match.toLowerCase(), exclude: words(exclude) }),
  collections: ({ heading, more, body1, body2, ...f }) => ({ ...f, name: heading, heading: more, body: [body1, body2] }),
};
export const EMPTY = {
  journal: { heading: '', topic: '', lead: '', body: [['', '']], perfumes: [], title: '', description: '' },
  notes: { heading: '', match: '', exclude: '', icon: 'rose', tint: 'pink', smells: '', does: '', choose: '', title: '', description: '' },
};
// The page with every perfume has no filter button.
export const partsOf = (kind, slug) => (slug === 'all' ? kinds[kind].parts.map((p) => ({ ...p, fields: Object.fromEntries(Object.entries(p.fields).filter(([k]) => k !== 'chip')) })) : kinds[kind].parts);
export const plainFields = (parts) => Object.assign({}, ...parts.map((p) => p.fields));
