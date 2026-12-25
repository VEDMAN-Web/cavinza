// Adds the perfumes in data/products.json to MongoDB.
// Perfumes that already exist keep their price and stock, so running it again is safe.
import { readFileSync } from 'node:fs';
import { MongoClient } from 'mongodb';

const products = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url)));
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
const db = client.db(process.env.MONGODB_DB || 'cavinza');
await db.collection('products').createIndex({ slug: 1 }, { unique: true });
await db.collection('orders').createIndexes([{ key: { number: 1 }, unique: true }, { key: { key: 1 }, unique: true }, { key: { ref: 1 }, unique: true }]);
for (const { price, inStock, ...p } of products) {
  await db.collection('products').updateOne({ slug: p.slug }, { $set: p, $setOnInsert: { price, inStock } }, { upsert: true });
}
console.log(`${products.length} perfumes ready`);
await client.close();
