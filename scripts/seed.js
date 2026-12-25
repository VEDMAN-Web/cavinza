// Adds the perfumes in data/products.json to MongoDB.
// Perfumes that already exist are never touched, so prices and text changed in the admin panel stay as they are.
import { readFileSync } from 'node:fs';
import { MongoClient } from 'mongodb';

const products = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url)));
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
const db = client.db(process.env.MONGODB_DB || 'cavinza');
await db.collection('products').createIndex({ slug: 1 }, { unique: true });
await db.collection('orders').createIndexes([{ key: { number: 1 }, unique: true }, { key: { key: 1 }, unique: true }, { key: { ref: 1 }, unique: true }]);
let added = 0;
for (const p of products) added += (await db.collection('products').updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true })).upsertedCount;
console.log(`${added} perfumes added, ${products.length - added} already there`);
await client.close();
