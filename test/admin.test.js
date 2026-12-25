import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { faqs, policies } from '../content/help.js';
import { allPerfumes, collections } from '../content/collections.js';
import { posts } from '../content/journal.js';
import { notes } from '../content/notes.js';
import { fieldsOf, moving, original, pages } from '../content/pages.js';
import { cleanFields, cleanOrder, fromForm, partsOf, plainFields, toForm } from '../lib/words.js';
import { cleanAddress, cleanPage, cleanPerfume, cleanSettings, EMPTY, missing, perfumeForm, webAddress } from '../lib/clean.js';
import { canMove, dayStart, messageFor, nextStep, stepBack, when } from '../lib/desk.js';
import { checkPassword, cleanEmail, hashPassword } from '../lib/secrets.js';

const products = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url)));
const by = (slug) => products.find((p) => p.slug === slug), field = (f) => (e) => e.field === f;

const about = (slug, extra) => ({ slug, others: products.filter((p) => p.slug !== slug), hero: [], original: true, ...extra });

test('every perfume survives the trip through the edit form', () => {
  for (const { slug, order, ...p } of products) assert.deepEqual(cleanPerfume(perfumeForm(p), about(slug)), { ...p, hidden: false }, slug + order);
});
test('bad perfume details are refused, box by box', () => {
  const form = perfumeForm(by('desert-angel')), at = about('desert-angel', { hero: ['desert-angel'] });
  for (const [k, v] of [['name', ''], ['name', 'Desert'], ['name', 'Blue velvet'], ['name', { $ne: 1 }], ['price', '0'], ['price', '-5'], ['price', '99.5'], ['inStock', 'yes'], ['family', 'toString'], ['second', 'Warm'], ['gender', 'x'], ['wear', null], ['top', ' , '], ['base', 'a'.repeat(31)], ['pair', 'desert-angel'], ['pair', 'nope'], ['description', 'short'], ['story', 'A long story with a bad link to [somewhere](javascript:x) else.'], ['story', 'A long story with a bad link to [somewhere](//example.com) else.'], ['title', 'x'.repeat(71)], ['tint', 'green'], ['topPics', []], ['topPics', ['rose', 'rose']], ['basePics', ['constructor']], ['heartPics', ['rose', 'lime', 'wood', 'salt']], ['front', '../../etc/passwd']]) {
    assert.throws(() => cleanPerfume({ ...form, [k]: v }, at), field(k), `${k} ${v}`);
  }
  assert.throws(() => cleanPerfume(null, at), field('name'));
  assert.deepEqual(cleanPerfume({ ...form, top: ' Cinnamon ,cinnamon, Nutmeg,' }, at).notes.top, ['Cinnamon', 'Nutmeg']);
});
test('an unfinished perfume can wait while hidden, and says what is missing', () => {
  const at = about('', { original: false }), draft = { ...EMPTY, name: 'Amber Dusk' };
  assert.equal(cleanPerfume(draft, at).price, null);
  assert.throws(() => cleanPerfume({ ...draft, hidden: false }, at), field('front'));
  assert.throws(() => cleanPerfume({ ...draft, price: 'abc' }, at), field('price'));
  assert.ok(missing(draft, at).includes('a front picture') && missing(draft, at).includes('the price'));
  assert.deepEqual(missing({ ...perfumeForm(by('valore')), name: 'Amber Dusk', front: '0123456789abcdef' }, at), []);
  assert.throws(() => cleanPerfume({ ...draft, side: '0123456789abcdef' }, at), field('front'));
});
test('web addresses are made from names and never clash', () => {
  assert.equal(webAddress("  Salt & Solace No. 5 "), 'salt-and-solace-no-5'); assert.equal(webAddress('Rosé d\'Été'), 'rose-dete');
  assert.equal(cleanAddress('amber-dusk', ['men']), 'amber-dusk');
  for (const v of ['men', 'Amber', 'a--b', '-a', '', 'a/b', null]) assert.throws(() => cleanAddress(v, ['men']), field('slug'));
});
test('pages keep good links and refuse broken ones', () => {
  const ok = [['Returns', 'Write to us or read [this page](/track) or [that](https://example.com/a).']];
  assert.deepEqual(cleanPage({ items: ok }), ok);
  for (const { body } of Object.values(policies)) assert.deepEqual(cleanPage({ items: body }), body);
  assert.deepEqual(cleanPage({ items: faqs }), faqs);
  for (const [items, f] of [[[], undefined], [[['A', 'Long enough text']], 'h0'], [[...ok, ...ok], 'h1'], [[['Returns', 'x']], 't0'], [[['Returns', 'Read [this](http://example.com) now']], 't0'], [[['Returns', 'Read [this](track) now please']], 't0']]) assert.throws(() => cleanPage({ items }), field(f));
});
const known = { perfumes: products.map((p) => p.slug), hasPicture: async (id) => id === '0123456789abcdef' };
test('every page, guide, note and collection survives the trip through its edit form', async () => {
  for (const [id, def] of Object.entries(pages)) { const { order, off, ...first } = original(id); assert.deepEqual(await cleanFields(fieldsOf(def), first, known), first, id); }
  for (const [kind, list] of Object.entries({ journal: posts, notes: notes.map((n) => ({ exclude: [], ...n })), collections: [...collections, { ...allPerfumes, slug: 'all' }] })) {
    for (const x of list) { const back = fromForm[kind](await cleanFields(plainFields(partsOf(kind, x.slug)), toForm[kind](x), known)); assert.deepEqual({ ...x, ...back }, { ...x, ...(kind === 'collections' && { lead: x.lead || '' }) }, x.slug); }
  }
});
test('bad words, pictures and addresses are refused, box by box', async () => {
  const { order, off, ...first } = original('home'), bad = (k, v) => assert.rejects(cleanFields(fieldsOf(pages.home), { ...first, [k]: v }, known), field(k), `${k} ${v}`);
  for (const [k, v] of [['famH', ''], ['famH', 'a'.repeat(101)], ['famH', 'A [link](/x)'], ['famP', 'A text with a bad [link](javascript:x)'], ['star', 'nope'], ['giftPic', '../../x'], ['giftPic', 'fedcba9876543210'], ['newTo', 'javascript:alert(1)'], ['newTo', '//evil.example'], ['title', { $ne: 1 }]]) await bad(k, v);
  assert.equal((await cleanFields(fieldsOf(pages.home), { ...first, giftPic: '0123456789abcdef' }, known)).giftPic, '0123456789abcdef');
  const ids = moving(pages.home).map((p) => p.id);
  assert.deepEqual(cleanOrder(ids, { order: [...ids].reverse(), off: ['news', 'x'] }), { order: [...ids].reverse(), off: ['news'] });
  for (const o of [ids.slice(1), [...ids.slice(1), 'x'], null]) assert.throws(() => cleanOrder(ids, { order: o }));
});
test('settings keep a way to pay and five two-word perfumes', () => {
  const good = { phone: '+91 99982 43556', whatsapp: '99982 43556', topBar: 'Come and smell them', street: 'Shop 22, Royal Millenium', city: 'Vapi', state: 'Gujarat', hours: '', map: 'https://maps.app.goo.gl/x', instagram: 'cavinza.in', hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'], cod: true, upi: false, deliveryCharge: '80', freeDeliveryAbove: '' };
  assert.deepEqual(cleanSettings(good, products), { ...good, deliveryCharge: 80, freeDeliveryAbove: null, phone: '9998243556', whatsapp: '9998243556' });
  for (const [k, change] of [['street', { street: '' }], ['map', { map: 'javascript:x' }], ['instagram', { instagram: 'a b' }], ['phone', { phone: '123' }], ['whatsapp', { whatsapp: '0260 2412345' }], ['topBar', { topBar: '' }], ['hero', { hero: good.hero.slice(1) }], ['hero', { hero: ['floreille', ...good.hero.slice(1)] }], ['hero', { hero: ['rose-mist', ...good.hero.slice(1)] }], ['pay', { cod: false }], ['deliveryCharge', { deliveryCharge: '-5' }], ['freeDeliveryAbove', { freeDeliveryAbove: '0' }]]) {
    assert.throws(() => cleanSettings({ ...good, ...change }, products), field(k));
  }
});
test('orders move one step at a time', () => {
  const o = (status, ...before) => ({ status, history: [...before, status].map((s) => ({ status: s })) });
  assert.equal(nextStep(o('placed')), 'confirmed'); assert.equal(stepBack(o('placed')), undefined);
  assert.equal(nextStep(o('delivered')), undefined); assert.equal(stepBack(o('delivered')), 'shipped');
  assert.equal(nextStep(o('cancelled')), undefined); assert.equal(stepBack(o('cancelled', 'placed', 'confirmed')), 'confirmed');
  assert.ok(canMove(o('packed'), 'cancelled')); assert.ok(!canMove(o('placed'), 'delivered')); assert.ok(!canMove(o('delivered'), 'cancelled')); assert.ok(!canMove(o('placed'), undefined));
});
test('messages fit the step and the way to pay', () => {
  const o = { number: 'CVZ1001', status: 'placed', total: 999, pay: 'cod', customer: { name: 'Asha Patel', pincode: '396191' }, items: [{ q: 1, names: ['Desert Angel'] }] };
  assert.match(messageFor(o, null, ''), /^Hello Asha, this is Cavinza\. Thank you.*\n\n1 x Desert Angel[^]*checking the delivery charge/);
  assert.match(messageFor(o, 80, ''), /Delivery to 396191: ₹80\nTotal: ₹1,079, cash on delivery/);
  assert.match(messageFor(o, 0, ''), /396191: free\nTotal: ₹999/);
  assert.match(messageFor({ ...o, status: 'shipped' }, 80, 'https://x.in'), /₹1,079 ready in cash\.\nYou can follow it here: https:\/\/x\.in\/track\?order=CVZ1001/);
  assert.doesNotMatch(messageFor({ ...o, status: 'shipped', pay: 'upi' }, 80, ''), /cash/);
});
test('days start at midnight in India', () => {
  const now = Date.parse('2026-12-24T19:00:00Z'); // 00:30 on 25 December in India
  assert.equal(dayStart(0, now).toISOString(), '2026-12-24T18:30:00.000Z');
  assert.match(when(new Date('2026-12-24T18:00:00Z'), now), /^Yesterday, 11:30/);
});
test('passwords and emails', async () => {
  const stored = await hashPassword('correct horse');
  assert.ok(await checkPassword('correct horse', stored)); assert.ok(!(await checkPassword('wrong horse', stored))); assert.ok(!(await checkPassword('anything', undefined)));
  assert.equal(cleanEmail(' Suraj@Example.com '), 'suraj@example.com');
  for (const v of ['', 'x', 'a@b', { $gt: '' }, null]) assert.equal(cleanEmail(v), null);
});
