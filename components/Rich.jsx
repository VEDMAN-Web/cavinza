import Link from 'next/link';

// Turns [words](/address) inside our content into real links.
export default function Rich({ children }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/).map((s, i) => {
    const m = i % 2 && s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : s;
  });
}
