import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanCustomer, cleanPhone, deliveryFor, payChoices, priceItems, totalOf } from '../lib/order.js';

const products = [['a', 999], ['b', 500], ['c', 700]].map(([slug, price]) => ({ slug, name: slug, price, inStock: true }));
const good = { name: 'Asha Patel', phone: '+91 98765 43210', address: '12 Lake View, Main Road', pincode: '396 191', city: 'Vapi' };

test('phone numbers are reduced to ten digits', () => {
  for (const v of ['98765 43210', '+91 98765 43210', '09876543210', '919876543210']) assert.equal(cleanPhone(v), '9876543210');
  for (const v of ['12345', '1234567890', '', null, { $ne: 1 }]) assert.throws(() => cleanPhone(v));
});
test('customer details are checked field by field', () => {
  assert.deepEqual(cleanCustomer(good), { ...good, phone: '9876543210', pincode: '396191' });
  for (const [field, value] of [['name', ''], ['phone', '1'], ['address', 'x'], ['pincode', '012345'], ['city', '']]) {
    assert.throws(() => cleanCustomer({ ...good, [field]: value }), (e) => e.field === field);
  }
  assert.throws(() => cleanCustomer(null));
});
test('prices come from the database, boxes add up three perfumes', () => {
  const lines = priceItems([{ slugs: ['a'], q: 2, price: 1 }, { slugs: ['a', 'b', 'c'], q: 1, note: ' With  love ' }], products);
  assert.equal(totalOf(lines), 1998 + 2199);
  assert.equal(lines[1].note, 'With love');
});
test('bad bags are refused', () => {
  for (const items of [[], null, [{ slugs: ['zzz'], q: 1 }], [{ slugs: ['a'], q: 0 }], [{ slugs: ['a'], q: 1.5 }], [{ slugs: ['a', 'b'], q: 1 }], [{ slugs: ['a'], q: 99 }]]) assert.throws(() => priceItems(items, products));
  assert.throws(() => priceItems([{ slugs: ['a'], q: 1 }], [{ ...products[0], inStock: false }]), /out of stock/);
});
test('delivery charge follows the shop settings', () => {
  assert.equal(deliveryFor(999, { deliveryCharge: null, freeDeliveryAbove: null }), null);
  assert.equal(deliveryFor(999, { deliveryCharge: 80, freeDeliveryAbove: null }), 80);
  assert.equal(deliveryFor(999, { deliveryCharge: 80, freeDeliveryAbove: 1500 }), 80);
  assert.equal(deliveryFor(1500, { deliveryCharge: 80, freeDeliveryAbove: 1500 }), 0);
  assert.equal(deliveryFor(999, { deliveryCharge: 0, freeDeliveryAbove: null }), 0);
});
test('only payment types that are switched on are offered', () => {
  assert.deepEqual(payChoices({ cod: true, upi: false }).map((x) => x[0]), ['cod']);
});
