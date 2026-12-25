// Small per-visitor limit for the two order forms. The app runs as one process, so memory is enough.
const hits = new Map();
export function tooMany(req, max = 12, windowMs = 60_000) {
  const ip = req.headers.get('x-real-ip') || 'local', now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}
