import { cache } from 'react';
import { faqs, policies } from '../content/help';
import { db } from './db';

const DEFAULTS = {
  phone: '9998243556', whatsapp: '9998243556', cod: true, upi: true, deliveryCharge: null, freeDeliveryAbove: null,
  hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'],
};

// Everything about the shop that can be changed in the admin panel.
// Until something is saved, this is the website as it was designed.
// The collection holds two documents: 'shop' for the settings, and 'pages' for the text of the help pages.
export const getSettings = cache(async () => {
  const docs = await db().collection('settings').find().toArray(), pages = docs.find((d) => d._id === 'pages') || {}, s = { ...DEFAULTS, ...docs.find((d) => d._id === 'shop') };
  s.topBar ??= `Smell all ${await db().collection('products').countDocuments({ hidden: { $ne: true } })} perfumes at our shop in Kunta, Vapi`;
  return {
    phone: '+91' + s.phone, phoneText: `+91 ${s.phone.slice(0, 5)} ${s.phone.slice(5)}`, whatsapp: '91' + s.whatsapp, topBar: s.topBar, hero: s.hero, cod: s.cod, upi: s.upi,
    deliveryCharge: s.deliveryCharge, freeDeliveryAbove: s.freeDeliveryAbove, faqs: pages.questions || faqs,
    policies: Object.fromEntries(Object.entries(policies).map(([slug, p]) => [slug, { ...p, body: pages[slug] || p.body }])),
  };
});
