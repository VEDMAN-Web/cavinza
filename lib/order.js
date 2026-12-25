export class OrderError extends Error {
  constructor(message, field, status = 400) { super(message); this.field = field; this.status = status; }
}

export const PAY = {
  cod: ['Cash on delivery', 'Pay when the parcel reaches you'],
  upi: ['UPI', 'We send you a payment request on WhatsApp after we confirm'],
};

// Rupees for delivery, 0 when it is free, or null while the shop still has to agree it with the customer.
export const deliveryFor = (total, { deliveryCharge, freeDeliveryAbove }) => (deliveryCharge == null ? null : freeDeliveryAbove != null && total >= freeDeliveryAbove ? 0 : deliveryCharge);
export const payChoices = (s) => Object.entries(PAY).filter(([k]) => s[k]);

export const STEPS = [
  ['placed', 'Order placed', 'We have received your order'],
  ['confirmed', 'Confirmed', 'Delivery charge and date agreed with you'],
  ['packed', 'Packed in Vapi', 'Wrapped and sealed by hand'],
  ['shipped', 'On the way', 'With the courier'],
  ['delivered', 'Delivered', 'Handed over at your door'],
];

const text = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

export function cleanPhone(v) {
  const d = text(v, 30).replace(/\D/g, '').replace(/^(?:0091|91|0)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(d)) throw new OrderError('Enter a 10 digit Indian mobile number.', 'phone');
  return d;
}

export function cleanCustomer(c = {}) {
  const name = text(c?.name, 80), address = text(c?.address, 240), pincode = text(c?.pincode, 10).replace(/\s/g, ''), city = text(c?.city, 60);
  if (name.length < 2) throw new OrderError('Enter your full name.', 'name');
  const phone = cleanPhone(c?.phone);
  if (address.length < 8) throw new OrderError('Enter your flat, building and street.', 'address');
  if (!/^[1-9]\d{5}$/.test(pincode)) throw new OrderError('Enter a 6 digit PIN code.', 'pincode');
  if (city.length < 2) throw new OrderError('Enter your city.', 'city');
  return { name, phone, address, pincode, city };
}

// Prices always come from the database, never from the browser.
export function priceItems(items, products) {
  if (!Array.isArray(items) || !items.length) throw new OrderError('Your bag is empty.');
  if (items.length > 20) throw new OrderError('That is a big order. Please send it to us on WhatsApp.');
  return items.map((it) => {
    const slugs = Array.isArray(it?.slugs) ? it.slugs : [], q = it?.q;
    if (slugs.length !== 1 && slugs.length !== 3) throw new OrderError('A gift box needs three perfumes.');
    if (!Number.isInteger(q) || q < 1 || q > 10) throw new OrderError('Choose between 1 and 10 of each perfume.');
    const found = slugs.map((s) => products.find((p) => p.slug === s));
    if (found.includes(undefined)) throw new OrderError('One of the perfumes in your bag is no longer available. Please remove it and try again.');
    const out = found.find((p) => !p.inStock);
    if (out) throw new OrderError(`${out.name} is out of stock. Please remove it and try again.`);
    const price = found.reduce((a, p) => a + p.price, 0), names = found.map((p) => p.name);
    return { slugs, names, box: slugs.length === 3, note: slugs.length === 3 ? text(it.note, 120) : '', price, q, amount: price * q };
  });
}
export const totalOf = (lines) => lines.reduce((a, l) => a + l.amount, 0);
