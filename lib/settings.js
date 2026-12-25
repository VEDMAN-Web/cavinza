import { cache } from 'react';
import { faqs, policies } from '@/content/help';
import { db } from './db';

const DEFAULTS = {
  phone: '9998243556', whatsapp: '9998243556', cod: true, upi: true, deliveryCharge: null, freeDeliveryAbove: null,
  hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'], faqs, policies,
};
export const getSettings = cache(async () => {
  const s = { ...DEFAULTS, ...(await db().collection('settings').findOne({ _id: 'shop' }, { projection: { _id: 0 } })) };
  s.topBar ??= `Smell all ${await db().collection('products').countDocuments({ hidden: { $ne: true } })} perfumes at our shop in Kunta, Vapi`;
  return { ...s, phone: '+91' + s.phone, phoneText: `+91 ${s.phone.slice(0, 5)} ${s.phone.slice(5)}`, whatsapp: '91' + s.whatsapp };
});
