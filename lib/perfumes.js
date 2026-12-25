import { cache } from 'react';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { db } from './db';

// Every perfume, hidden ones too. Only for the admin panel.
export const allPerfumes = cache(() => db().collection('products').find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray());

// The first perfumes have their bottle pictures in public/img. New ones only have uploaded pictures.
export const hasOriginal = (slug) => existsSync(join(process.cwd(), 'public', 'img', `${slug}.webp`));
export const picOf = (p) => (p.photos?.front ? `/media/${p.photos.front}-240.webp` : hasOriginal(p.slug) ? `/img/${p.slug}-240.webp` : '');
