// Small per-visitor limit for the order forms and the admin sign in. The app runs as one process, so memory is enough.
const hits = new Map();
// name keeps separate counts apart.
export function tooMany(req, max = 12, windowMs = 60_000, name = '') {
  const ip = name + (req.headers.get('x-real-ip') || 'local'), now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}
