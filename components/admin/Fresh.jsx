'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Keeps the numbers on the screen up to date: every few seconds while somebody is looking, and at once when they come back.
export default function Fresh({ every = 20 }) {
  const { refresh } = useRouter();
  useEffect(() => {
    const look = () => { if (document.visibilityState === 'visible') refresh(); };
    const timer = setInterval(look, every * 1000);
    document.addEventListener('visibilitychange', look);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', look); };
  }, [refresh, every]);
}
