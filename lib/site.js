export const site = {
  name: 'Cavinza',
  url: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  indexable: process.env.ALLOW_INDEXING === 'true',
  instagram: 'https://www.instagram.com/cavinza.in/',
  address: 'Shop 22, Royal Millenium, near Royal Village, Kunta, Vapi, Gujarat',
  directions: 'https://www.google.com/maps/search/?api=1&query=Royal+Millenium+Kunta+Vapi+Gujarat',
};
// The number comes from the shop settings.
export const whatsapp = (number, text) => 'https://wa.me/' + number + (text ? '?text=' + encodeURIComponent(text) : '');
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
