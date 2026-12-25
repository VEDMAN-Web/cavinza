export const site = {
  name: 'Cavinza',
  url: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  indexable: process.env.ALLOW_INDEXING === 'true',
  phone: '+919998243556',
  phoneText: '+91 99982 43556',
  instagram: 'https://www.instagram.com/cavinza.in/',
  address: 'Shop 22, Royal Millenium, near Royal Village, Kunta, Vapi, Gujarat',
  directions: 'https://www.google.com/maps/search/?api=1&query=Royal+Millenium+Kunta+Vapi+Gujarat',
};
export const whatsapp = (text) => 'https://wa.me/919998243556' + (text ? '?text=' + encodeURIComponent(text) : '');
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
