'use client';

export default function Error({ reset }) {
  return <main className="door"><div className="glass stack"><h1>Something went wrong</h1><p>Nothing was lost. Try once more, and if it happens again wait a minute.</p><button className="btn bg" onClick={reset}>Try again</button></div></main>;
}
