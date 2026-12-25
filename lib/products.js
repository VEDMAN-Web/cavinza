import { cache } from 'react';
import { db } from './db';

export const getProducts = cache(async () => {
  const list = await db().collection('products').find({ hidden: { $ne: true } }, { projection: { _id: 0 } }).sort({ order: 1 }).toArray();
  if (!list.length) throw new Error('No perfumes in the database. Run "npm run seed" first.');
  return list;
});

export const getProduct = async (slug) => (await getProducts()).find((p) => p.slug === slug);

// What the browser needs for cards, search, bag and the scent finder.
export const lite = ({ slug, name, price, inStock, families, gender, wear, short, line, notes, look, photos }) =>
  ({ slug, name, price, inStock, families, gender, wear, short, line, notes, look, photos });
