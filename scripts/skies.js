// Draws the soft hero backgrounds as tiny pictures, which are far quicker to show than live gradients.
// Run it again after changing a colour in lib/scent.js: node scripts/skies.js
import sharp from 'sharp';
import { TINTS } from '../lib/scent.js';

const PAPER = [255, 251, 252], WHITE = [255, 255, 255], W = 64;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const part = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));

for (const [name, hexes] of Object.entries(TINTS)) {
  const [one, two, three] = hexes.map(rgb);
  for (const phone of [false, true]) {
    const H = phone ? 128 : 32, wide = phone ? 0.15 : 0.04, pixels = [];
    const clouds = [[one, 0.23, 0.54, 0.59, 0.34], [three, 0.21, 0.48, 0.13, 0.62], [two, 0.2, 0.5, 0.88, 0.62]];
    const stops = phone ? [mix(WHITE, one, 0.6), mix(WHITE, two, 0.58), mix(WHITE, three, 0.45), 0.6] : [mix(WHITE, one, 0.55), mix(WHITE, two, 0.45), PAPER, 0.7];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = (i + 0.5) / W, y = (j + 0.5) / H;
      let c = y < stops[3] ? mix(stops[0], stops[1], y / stops[3]) : mix(stops[1], stops[2], (y - stops[3]) / (1 - stops[3]));
      for (const [colour, w, h, cx, cy] of clouds) {
        const far = Math.hypot((x - cx) / (w + wide), (y - cy) / h);
        c = mix(c, colour, far < 0.7 ? 1 - part(far, 0.4, 0.7) / 2 : 0.5 - part(far, 0.7, 1) / 2);
      }
      if (!phone) c = mix(c, PAPER, part(y, 0.62, 1));
      pixels.push(...c.map(Math.round));
    }
    await sharp(Uint8Array.from(pixels), { raw: { width: W, height: H, channels: 3 } }).webp({ lossless: true, effort: 6 }).toFile(`public/img/sky-${name}${phone ? '-m' : ''}.webp`);
  }
}
