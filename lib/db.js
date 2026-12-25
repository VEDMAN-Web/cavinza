import { MongoClient } from 'mongodb';

// One client for the whole process. It connects on first use and reconnects by itself.
export function db() {
  globalThis._mongo ??= new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
  return globalThis._mongo.db(process.env.MONGODB_DB || 'cavinza');
}
