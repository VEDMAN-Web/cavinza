import { db } from '@/lib/db';
import { tooMany } from '@/lib/limit';
import { cleanPhone, OrderError } from '@/lib/order';

export async function POST(req) {
  try {
    if (tooMany(req)) throw new OrderError('Too many tries. Please wait a minute and try again.', undefined, 429);
    const body = await req.json().catch(() => null);
    const digits = typeof body?.number === 'string' ? body.number.replace(/\D/g, '') : '';
    if (!/^\d{4,9}$/.test(digits)) throw new OrderError('Enter your order number, for example CVZ1024.', 'number');
    const phone = cleanPhone(body.phone);
    const o = await db().collection('orders').findOne({ number: 'CVZ' + digits, 'customer.phone': phone });
    if (!o) throw new OrderError('We could not find that order. Check the order number and the mobile number you used at checkout.', undefined, 404);
    return Response.json({ number: o.number, status: o.status, history: o.history, total: o.total, items: o.items.map(({ names, q, box }) => ({ names, q, box })) });
  } catch (e) {
    if (e instanceof OrderError) return Response.json({ message: e.message, field: e.field }, { status: e.status });
    console.error('track failed', e);
    return Response.json({ message: 'We could not check that just now. Please try again in a moment.' }, { status: 500 });
  }
}
