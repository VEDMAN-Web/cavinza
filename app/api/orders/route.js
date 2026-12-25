import { randomBytes } from 'node:crypto';
import { db } from '@/lib/db';
import { tooMany } from '@/lib/limit';
import { cleanCustomer, deliveryFor, OrderError, payChoices, priceItems, totalOf } from '@/lib/order';
import { getSettings } from '@/lib/settings';
import { rupees } from '@/lib/site';

export async function POST(req) {
  try {
    if (tooMany(req)) throw new OrderError('Too many tries. Please wait a minute and try again.', undefined, 429);
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') throw new OrderError('Something was missing. Please try again.');
    const { ref, pay } = body;
    if (typeof ref !== 'string' || !/^[0-9a-f]{24}$/.test(ref)) throw new OrderError('Please reload the page and try again.');
    const settings = await getSettings();
    if (!payChoices(settings).some(([k]) => k === pay)) throw new OrderError('Choose how you would like to pay.');
    const customer = cleanCustomer(body.customer);

    const orders = db().collection('orders'), before = await orders.findOne({ ref });
    if (before) return Response.json({ key: before.key, number: before.number });

    const products = await db().collection('products').find({ hidden: { $ne: true } }).toArray();
    const items = priceItems(body.items, products), total = totalOf(items), delivery = deliveryFor(total, settings);
    if (body.total !== total + (delivery || 0)) throw new OrderError(`A price has changed since you opened the site. The new total is ${rupees(total + (delivery || 0))}. Reload the page to continue.`, undefined, 409);

    const { seq } = await db().collection('counters').findOneAndUpdate({ _id: 'order' }, [{ $set: { seq: { $add: [{ $ifNull: ['$seq', 1000] }, 1] } } }], { upsert: true, returnDocument: 'after' });
    const now = new Date(), order = { ref, key: randomBytes(16).toString('hex'), number: 'CVZ' + seq, items, total, delivery, pay, customer, status: 'placed', history: [{ status: 'placed', at: now }], createdAt: now };
    try { await orders.insertOne(order); } catch (e) {
      if (e.code !== 11000) throw e; // two identical requests arrived together
      const twin = await orders.findOne({ ref });
      return Response.json({ key: twin.key, number: twin.number });
    }
    return Response.json({ key: order.key, number: order.number }, { status: 201 });
  } catch (e) {
    if (e instanceof OrderError) return Response.json({ message: e.message, field: e.field }, { status: e.status });
    console.error('order failed', e);
    return Response.json({ message: 'Your order did not go through. Please try again, or send it to us on WhatsApp.' }, { status: 500 });
  }
}
