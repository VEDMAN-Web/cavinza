export const site = {
  name: 'Cavinza',
  url: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  indexable: process.env.ALLOW_INDEXING === 'true',
};
// The number comes from the shop settings.
export const whatsapp = (number, text) => 'https://wa.me/' + number + (text ? '?text=' + encodeURIComponent(text) : '');
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
