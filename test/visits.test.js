import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanVisit, deviceOf, isRobot, sourceOf } from '../lib/visits.js';

const id = 'a'.repeat(16), ok = { v: id, s: id, kind: 'view', path: '/perfumes/rose-mist' };
test('only clean visits are counted, and private addresses are cut', () => {
  assert.equal(cleanVisit(ok).path, '/perfumes/rose-mist');
  assert.equal(cleanVisit({ ...ok, path: '/order/0123abcd' }).path, '/order');
  assert.equal(cleanVisit({ ...ok, kind: 'on', secs: 9999 }).secs, 60);
  assert.deepEqual(cleanVisit({ ...ok, kind: 'bag', slugs: ['rose-mist', { $ne: 1 }, '../x'] }).slugs, ['rose-mist']);
  for (const bad of [null, {}, { ...ok, v: 'x' }, { ...ok, s: { $gt: '' } }, { ...ok, path: '/admin/orders' }, { ...ok, path: '/x?y=<b>' }, { ...ok, path: 'javascript:1' }, { ...ok, kind: 'drop' }, { ...ok, kind: 'bag' }]) assert.equal(cleanVisit(bad), null);
});
test('sources, devices and robots', () => {
  const phone = 'Mozilla/5.0 (Linux; Android 15) Mobile Safari', from = (ref, utm = '', ua = phone) => sourceOf({ ref, utm }, ua, 'cavinza.in');
  assert.deepEqual([from('https://www.google.co.in/'), from('https://l.instagram.com/x'), from('', 'whatsapp'), from('https://cavinza.in/gifts'), from('https://news.example.org/a'), from('', '', phone + ' Instagram 300'), from('', '<script>')], ['Google', 'Instagram', 'WhatsApp', 'Typed or shared link', 'news.example.org', 'Instagram', 'Typed or shared link']);
  assert.deepEqual([deviceOf(phone), deviceOf('Mozilla/5.0 (Windows NT 10.0)'), deviceOf('Mozilla/5.0 (Linux; Android 14; SM-X200)')], ['Phone', 'Computer', 'Tablet']);
  assert.deepEqual([isRobot('Googlebot/2.1'), isRobot(''), isRobot(phone)], [true, true, false]);
});
