import { STEPS } from './order.js';
import { rupees } from './site.js';

// What the admin panel calls each step, and the button that moves an order there.
export const NAME = { placed: 'Order placed', confirmed: 'Confirmed', packed: 'Packed', shipped: 'On the way', delivered: 'Delivered', cancelled: 'Cancelled' };
export const DO = { confirmed: 'Confirm order', packed: 'Mark as packed', shipped: 'Mark as on the way', delivered: 'Mark as delivered' };

const at = (status) => STEPS.findIndex((s) => s[0] === status);
export const nextStep = (o) => (at(o.status) < 0 ? undefined : STEPS[at(o.status) + 1]?.[0]);
// One step back. A cancelled order goes back to the step it was on before.
export const stepBack = (o) => (o.status === 'cancelled' ? o.history.findLast((h) => h.status !== 'cancelled')?.status : STEPS[at(o.status) - 1]?.[0]);
export const canMove = (o, to) => !!to && (to === nextStep(o) || to === stepBack(o) || (to === 'cancelled' && !['cancelled', 'delivered'].includes(o.status)));

export const itemName = (l) => (l.box ? 'Gift box' : l.names[0]);
export const itemsText = (o) => o.items.map((l) => `${l.q} x ${itemName(l)}`).join(', ');

// The WhatsApp message for the step an order is on. delivery is a number, or null when it is not decided yet.
export function messageFor(o, delivery, siteUrl) {
  const pay = rupees(o.total + (delivery ?? 0)), cod = o.pay === 'cod', known = delivery !== null;
  const lines = {
    placed: [
      `thank you for your order ${o.number}.`, '',
      ...o.items.map((l) => `${l.q} x ${l.box ? `Gift box (${l.names.join(', ')})` : l.names[0]}`),
      `Perfumes: ${rupees(o.total)}`,
      ...(known ? [`Delivery to ${o.customer.pincode}: ${delivery ? rupees(delivery) : 'free'}`, `Total: ${pay}, ${cod ? 'cash on delivery' : 'by UPI'}`, '', 'Shall we go ahead and pack it?'] : ['', `We are checking the delivery charge and date for ${o.customer.pincode} and will write to you here.`]),
    ],
    confirmed: [`your order ${o.number} is confirmed. We will pack it by hand in Vapi and tell you when it leaves.`, ...(cod ? [] : [`We will send you a UPI payment request${known ? ` for ${pay}` : ''}.`])],
    packed: [`your order ${o.number} is packed and sealed. It goes to the courier next.`],
    shipped: [`your order ${o.number} is on the way.`, ...(cod ? [`Please keep ${known ? pay : 'the payment'} ready in cash.`] : []), `You can follow it here: ${siteUrl}/track?order=${o.number}`],
    delivered: [`your order ${o.number} has been delivered. We hope you love it. If anything is not right, just reply here.`],
    cancelled: [`your order ${o.number} has been cancelled. If that is a surprise, just reply here and we will help.`],
  }[o.status];
  return `Hello ${o.customer.name.split(' ')[0]}, this is Cavinza. ${lines[0][0].toUpperCase()}${lines.join('\n').slice(1)}`;
}

// Days and times are always shown and counted in Indian time.
const DAY = 24 * 60 * 60 * 1000, IST = 5.5 * 60 * 60 * 1000, zone = { timeZone: 'Asia/Kolkata' };
export const dayStart = (daysAgo = 0, now = Date.now()) => new Date(Math.floor((now + IST) / DAY) * DAY - IST - daysAgo * DAY);
export function when(date, now = Date.now()) {
  const time = date.toLocaleTimeString('en-IN', { ...zone, hour: 'numeric', minute: '2-digit' });
  if (date >= dayStart(0, now)) return 'Today, ' + time;
  if (date >= dayStart(1, now)) return 'Yesterday, ' + time;
  const year = date < dayStart(300, now) ? { year: 'numeric' } : {};
  return date.toLocaleDateString('en-IN', { ...zone, day: 'numeric', month: 'short', ...year }) + ', ' + time;
}
