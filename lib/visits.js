// Counts visits without names, addresses or cookies. A visitor is a random number kept in their own browser.
// visits: one document per visit { _id, v, at, last, secs, pages, from, device, landing, now, again, perfume, bag, checkout, order }
// views:  one document per page view, or per perfume added to a bag { at, v, kind, path, slug }
const ID = /^[0-9a-f]{16}$/, SLUG = /^[a-z0-9-]{1,60}$/;
const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');

export function cleanVisit(b) {
  if (!b || !ID.test(b.v) || !ID.test(b.s) || !['view', 'on', 'bag', 'order'].includes(b.kind)) return null;
  let path = text(b.path, 160);
  if (!/^\/[\w\-/]*$/.test(path) || /^\/(admin|api)(\/|$)/.test(path)) return null;
  path = path.replace(/^\/order\/.*/, '/order').replace(/(.)\/$/, '$1'); // the address of an order is private
  const slugs = b.kind === 'bag' && Array.isArray(b.slugs) ? b.slugs.filter((s) => typeof s === 'string' && SLUG.test(s)).slice(0, 3) : [];
  if (b.kind === 'bag' && !slugs.length) return null;
  return { v: b.v, s: b.s, kind: b.kind, path, slugs, again: b.again === true, ref: text(b.ref, 200), utm: text(b.utm, 40), secs: Number.isInteger(b.secs) ? Math.min(60, Math.max(0, b.secs)) : 0 };
}

const PLACES = [[/google\./, 'Google'], [/instagram/, 'Instagram'], [/facebook|^fb$|(^|\.)fb\./, 'Facebook'], [/whatsapp|^wa(\.me)?$/, 'WhatsApp'], [/youtu/, 'YouTube'], [/bing\./, 'Bing'], [/duckduckgo/, 'DuckDuckGo'], [/yahoo/, 'Yahoo'], [/chatgpt|openai/, 'ChatGPT'], [/pinterest/, 'Pinterest'], [/linkedin/, 'LinkedIn']];
// Where a visit came from: the word in a tagged link, the page before, or the app the site was opened in.
export function sourceOf({ utm, ref }, ua, own) {
  const host = URL.canParse(ref) ? new URL(ref).hostname.replace(/^www\./, '') : '', word = (utm || (host === own ? '' : host)).toLowerCase();
  const known = PLACES.find(([p]) => p.test(word));
  if (known) return known[1];
  if (/^[\w.-]{2,40}$/.test(word)) return word;
  return /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV/.test(ua) ? 'Facebook' : 'Typed or shared link';
}
export const deviceOf = (ua) => (/iPad|Tablet|Android(?!.*Mobile)/.test(ua) ? 'Tablet' : /Mobi|iPhone|Android/.test(ua) ? 'Phone' : 'Computer');
export const isRobot = (ua) => !ua || /bot|crawl|spider|slurp|headless|lighthouse|preview|externalhit|^whatsapp|curl|wget|python|axios|node/i.test(ua);
