// Until the admin panel exists:
//   npm run orders                          lists the latest orders
//   npm run orders -- CVZ1024 packed        moves an order to a new step
import { MongoClient } from 'mongodb';
import { STEPS } from '../lib/order.js';

const [number, status] = process.argv.slice(2), allowed = [...STEPS.map((s) => s[0]), 'cancelled'];
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
const orders = client.db(process.env.MONGODB_DB || 'cavinza').collection('orders');
if (number) {
  if (!allowed.includes(status)) console.log('Use one of: ' + allowed.join(', '));
  else {
    const r = await orders.updateOne({ number: number.toUpperCase() }, { $set: { status }, $push: { history: { status, at: new Date() } } });
    console.log(r.matchedCount ? `${number} is now ${status}` : `No order called ${number}`);
  }
} else {
  for (const o of await orders.find().sort({ createdAt: -1 }).limit(30).toArray()) {
    console.log([o.number, o.status, `Rs ${o.total}`, o.pay, o.customer.name, o.customer.phone, `${o.customer.city} ${o.customer.pincode}`, o.items.map((i) => `${i.q} x ${i.names.join(' + ')}`).join('; ')].join(' | '));
  }
}
await client.close();
