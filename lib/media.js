import { randomBytes } from 'node:crypto';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { OrderError } from './order.js';

// Uploaded bottle pictures. This folder must stay in place when a new version of the site goes live.
const DIR = resolve(/* turbopackIgnore: true */ process.env.MEDIA_DIR || './media');
const file = (name) => join(/* turbopackIgnore: true */ DIR, name);
sharp.cache(false); sharp.concurrency(1);

// The original bottles stand on a see-through sheet of 540 x 945, inside a box of 440 x 820 that ends 65 above the
// bottom edge. New ones are placed the same way, so that all bottles line up on the website.
const SHEET = { width: 540, height: 945 }, BOX = { width: 440, height: 820 }, FLOOR = 880;

export async function saveBottle(bytes) {
  const open = () => sharp(bytes, { limitInputPixels: 40_000_000, failOn: 'error' });
  let front;
  try {
    const { format, width, height } = await open().metadata();
    if (!['jpeg', 'png', 'webp'].includes(format)) throw new OrderError('Please choose a JPG, PNG or WebP picture.');
    if (Math.min(width, height) < 200 || Math.max(width, height) < 400) throw new OrderError('This picture is too small. Please choose a larger one.');
    const { data, info } = await open().autoOrient().trim().resize({ ...BOX, fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
    front = await sharp({ create: { ...SHEET, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: data, left: Math.round((SHEET.width - info.width) / 2), top: FLOOR - info.height }]).webp({ quality: 84, alphaQuality: 90 }).toBuffer();
  } catch (e) {
    if (e instanceof OrderError) throw e;
    throw new OrderError('We could not open this picture. Please choose another JPG, PNG or WebP file.');
  }
  const id = randomBytes(8).toString('hex');
  await mkdir(DIR, { recursive: true });
  await writeFile(file(`${id}.webp`), front);
  await writeFile(file(`${id}-240.webp`), await sharp(front).resize({ width: 240 }).webp({ quality: 82, alphaQuality: 90 }).toBuffer());
  return id;
}
// A wide picture for a page. Phones get the small one.
export async function saveScene(bytes) {
  let wide, small;
  try {
    const open = () => sharp(bytes, { limitInputPixels: 40_000_000, failOn: 'error' }), { format, width, height } = await open().metadata();
    if (!['jpeg', 'png', 'webp'].includes(format)) throw new OrderError('Please choose a JPG, PNG or WebP picture.');
    if (Math.max(width, height) < 900) throw new OrderError('This picture is too small and would look blurred. Please choose one that is at least 900 wide.');
    const at = (w) => open().autoOrient().resize({ width: w, withoutEnlargement: true }).flatten({ background: '#FBEFF4' }).webp({ quality: 80 }).toBuffer();
    [wide, small] = [await at(1800), await at(760)];
  } catch (e) {
    if (e instanceof OrderError) throw e;
    throw new OrderError('We could not open this picture. Please choose another JPG, PNG or WebP file.');
  }
  const id = randomBytes(8).toString('hex');
  await mkdir(DIR, { recursive: true });
  await writeFile(file(`${id}.webp`), wide);
  await writeFile(file(`${id}-760.webp`), small);
  return id;
}
export const readMedia = async (name) => (/^[0-9a-f]{16}(-240|-760)?\.webp$/.test(name) ? readFile(file(name)).catch(() => null) : null);
const has = (name) => access(file(name)).then(() => true, () => false);
export const hasPhoto = (id) => has(`${id}-240.webp`);
export const hasScene = (id) => has(`${id}-760.webp`);
