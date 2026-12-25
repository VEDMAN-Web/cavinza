// Bottle pictures come in two sizes, so phones download the small one.
// A perfume uses the picture uploaded in the admin panel, or the original one.
export function Bottle({ p, side = false, alt = '', sizes = '90px', ...rest }) {
  const f = p.photos ? '/media/' + ((side && p.photos.side) || p.photos.front) : `/img/${p.slug}${side ? '-q' : ''}`;
  return <img src={`${f}.webp`} srcSet={`${f}-240.webp 240w, ${f}.webp 540w`} sizes={sizes} width="540" height="945" alt={alt} {...rest} />;
}
const SIZE = { 'scene-collection': [1800, 1000], 'scene-gift': [1500, 1100], 'scene-story': [1100, 1350], 'scene-trio': [1680, 1050] };
export function Scene({ name, alt = '', sizes = '(max-width: 760px) 100vw, 600px', ...rest }) {
  const [w, h] = SIZE[name] || [1800, 1100], f = SIZE[name] ? '/img/' + name : '/media/' + name; // uploaded in the admin panel, or original
  return <img src={`${f}.webp`} srcSet={`${f}-760.webp 760w, ${f}.webp ${w}w`} sizes={sizes} width={w} height={h} alt={alt} {...rest} />;
}
export const altOf = (p) => `${p.name} eau de parfum 50 ml bottle by Cavinza`;
