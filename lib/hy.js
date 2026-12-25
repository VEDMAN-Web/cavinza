import gb from 'hyphen/en-gb';
import us from 'hyphen/en-us';

const SHY = '\u00ad', opts = { minWordLength: 5 };
// British and American rules each miss breaks that the other knows, so both are used.
function word(w) {
  const at = new Set();
  for (const { hyphenateSync } of [gb, us]) { let n = 0; for (const c of hyphenateSync(w, opts)) c === SHY ? at.add(n) : n++; }
  return [...w].map((c, i) => (at.has(i) ? SHY + c : c)).join('');
}

// Justified text needs break points inside long words, or the gaps between words grow.
// The last word of a paragraph is left whole. Link addresses are never touched.
export function hy(text) {
  const cut = text.trimEnd().lastIndexOf(' ');
  return text.slice(0, cut).split(/(\]\([^)]*\)|\+91[\d ]+)/).map((s, i) => (i % 2 ? s : s.replace(/[A-Za-z]{5,}/g, word))).join('') + text.slice(cut);
}
