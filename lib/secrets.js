import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const slow = promisify(scrypt), COST = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const DAY = 24 * 60 * 60 * 1000;

export async function hashPassword(password) {
  const salt = randomBytes(16);
  return salt.toString('hex') + ':' + (await slow(password, salt, 64, COST)).toString('hex');
}
// Without a stored password it still does the same work, so the time taken does not tell which emails exist.
export async function checkPassword(password, stored) {
  const [salt, key] = (stored || '00:' + '0'.repeat(128)).split(':');
  const same = timingSafeEqual(await slow(password, Buffer.from(salt, 'hex'), 64, COST), Buffer.from(key, 'hex'));
  return same && !!stored;
}

// Only the hash of a token is kept. The token itself lives in the cookie or in the link that was sent.
export const newToken = () => randomBytes(32).toString('base64url');
export const hashToken = (token) => createHash('sha256').update(token).digest('hex');
export const daysFromNow = (n) => new Date(Date.now() + n * DAY);
// A one-time link for choosing a password. The token sits after the #, so it never reaches a server log.
export function newLink(origin) {
  const token = newToken();
  return { url: `${origin}/admin/welcome#${token}`, link: { hash: hashToken(token), until: daysFromNow(1) } };
}

export const cleanEmail = (v) => {
  const email = typeof v === 'string' ? v.trim().toLowerCase() : '';
  return email.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
};
