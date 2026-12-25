import { cache } from 'react';
import { faqs, policies } from '../content/help';
import { db } from './db';

export const DEFAULTS = {
  phone: '9998243556', whatsapp: '9998243556', cod: true, upi: true, deliveryCharge: null, freeDeliveryAbove: null,
  street: 'Shop 22, Royal Millenium, near Royal Village, Kunta', city: 'Vapi', state: 'Gujarat', hours: '', map: 'https://www.google.com/maps/search/?api=1&query=Royal+Millenium+Kunta+Vapi+Gujarat', instagram: 'cavinza.in',
  hero: ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'],
};

// The top bar counts the perfumes by itself until somebody writes another message.
export const autoBar = async () => `Smell all ${await db().collection('products').countDocuments({ hidden: { $ne: true } })} perfumes at our shop in Kunta, Vapi`;

// Everything about the shop that can be changed in the admin panel.
// Until something is saved, this is the website as it was designed.
// The collection holds two documents: 'shop' for the settings, and 'pages' for the text of the help pages.
export const getSettings = cache(async () => {
  const docs = await db().collection('settings').find().toArray(), pages = docs.find((d) => d._id === 'pages') || {}, { _id, ...s } = { ...DEFAULTS, ...docs.find((d) => d._id === 'shop') };
  s.topBar ??= await autoBar();
  return {
    ...s, phone: '+91' + s.phone, phoneText: `+91 ${s.phone.slice(0, 5)} ${s.phone.slice(5)}`, whatsapp: '91' + s.whatsapp, address: `${s.street}, ${s.city}, ${s.state}`, faqs: pages.questions || faqs,
    policies: Object.fromEntries(Object.entries(policies).map(([slug, p]) => [slug, { ...p, body: pages[slug] || p.body }])),
  };
});
