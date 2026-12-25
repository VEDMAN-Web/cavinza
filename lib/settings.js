import { cache } from 'react';
import { db } from './db';

const DEFAULTS = {
  phone: '9998243556', whatsapp: '9998243556', cod: true, upi: true,
  hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'],
};

// The shop settings that an owner can change. Until something is saved, this is the website as it was designed.
export const getSettings = cache(async () => {
  const s = { ...DEFAULTS, ...(await db().collection('settings').findOne({ _id: 'shop' }, { projection: { _id: 0 } })) };
  s.topBar ??= `Smell all ${await db().collection('products').countDocuments()} perfumes at our shop in Kunta, Vapi`;
  return { phone: '+91' + s.phone, phoneText: `+91 ${s.phone.slice(0, 5)} ${s.phone.slice(5)}`, whatsapp: '91' + s.whatsapp, topBar: s.topBar, hero: s.hero, cod: s.cod, upi: s.upi };
});
