import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cleanPerfume, cleanSettings, perfumeForm } from '../lib/clean.js';
import { canMove, dayStart, messageFor, nextStep, stepBack, when } from '../lib/desk.js';
import { checkPassword, cleanEmail, hashPassword } from '../lib/secrets.js';

const products = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url)));
const by = (slug) => products.find((p) => p.slug === slug), field = (f) => (e) => e.field === f;

test('every perfume survives the trip through the edit form', () => {
  for (const p of products) {
    const out = cleanPerfume(perfumeForm(p), p.slug, products, []);
    for (const k in out) assert.deepEqual(out[k], p[k], `${p.slug} ${k}`);
  }
});
test('bad perfume details are refused, box by box', () => {
  const form = perfumeForm(by('desert-angel')), hero = ['desert-angel'];
  for (const [k, v] of [['name', ''], ['name', 'Desert'], ['name', 'Blue velvet'], ['name', { $ne: 1 }], ['price', '0'], ['price', '-5'], ['price', '99.5'], ['inStock', 'yes'], ['family', 'toString'], ['second', 'Warm'], ['gender', 'x'], ['wear', null], ['top', ' , '], ['base', 'a'.repeat(31)], ['pair', 'desert-angel'], ['pair', 'nope'], ['description', 'short'], ['story', 'A long story with a bad link to [somewhere](https://example.com) else.'], ['story', 'A long story with a bad link to [somewhere](//example.com) else.'], ['title', 'x'.repeat(71)]]) {
    assert.throws(() => cleanPerfume({ ...form, [k]: v }, 'desert-angel', products, hero), field(k), `${k} ${v}`);
  }
  assert.throws(() => cleanPerfume(null, 'desert-angel', products, hero), field('name'));
  assert.deepEqual(cleanPerfume({ ...form, top: ' Cinnamon ,cinnamon, Nutmeg,' }, 'desert-angel', products, hero).notes.top, ['Cinnamon', 'Nutmeg']);
});
test('settings keep a way to pay and five two-word perfumes', () => {
  const good = { phone: '+91 99982 43556', whatsapp: '99982 43556', topBar: 'Come and smell them', hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'], cod: true, upi: false };
  assert.deepEqual(cleanSettings(good, products), { ...good, phone: '9998243556', whatsapp: '9998243556' });
  for (const [k, change] of [['phone', { phone: '123' }], ['whatsapp', { whatsapp: '0260 2412345' }], ['topBar', { topBar: '' }], ['hero', { hero: good.hero.slice(1) }], ['hero', { hero: ['floreille', ...good.hero.slice(1)] }], ['hero', { hero: ['rose-mist', ...good.hero.slice(1)] }], ['pay', { cod: false }]]) {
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
