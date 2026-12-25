// npm run admin:owner -- name@example.com
// Makes this person an owner of the admin panel and prints a one-time link where they choose a password.
import { MongoClient } from 'mongodb';
import { cleanEmail, newLink } from '../lib/secrets.js';

const email = cleanEmail(process.argv[2]);
if (!email) { console.log('Write the email address: npm run admin:owner -- name@example.com'); process.exit(1); }
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
const db = client.db(process.env.MONGODB_DB || 'cavinza');
await db.collection('sessions').createIndex({ until: 1 }, { expireAfterSeconds: 0 }); // MongoDB removes old sessions by itself
const { url, link } = newLink((process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''));
await db.collection('people').updateOne({ _id: email }, { $set: { role: 'owner', link }, $setOnInsert: { createdAt: new Date() } }, { upsert: true });
console.log(`${email} is an owner. This link works once, for 24 hours:\n${url}`);
await client.close();
