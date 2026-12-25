'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Loads the latest orders when somebody comes back to the panel after using another app.
export default function Fresh() {
  const { refresh } = useRouter();
  useEffect(() => {
    const look = () => { if (document.visibilityState === 'visible') refresh(); };
    document.addEventListener('visibilitychange', look);
    return () => document.removeEventListener('visibilitychange', look);
  }, [refresh]);
}
