'use client';
import { useEffect, useState } from 'react';
import { Switch } from './Form';

// Leaves this phone or computer out of the visitor numbers.
export default function Skip() {
  const [on, setOn] = useState(null);
  useEffect(() => { try { setOn(!localStorage.getItem('cavinza-skip')); } catch { /* storage is closed, so nothing is counted anyway */ } }, []);
  const flip = (yes) => { setOn(yes); if (yes) localStorage.removeItem('cavinza-skip'); else localStorage.setItem('cavinza-skip', '1'); };
  return on === null ? null : <Switch on={on} label="Count visits from this device" words={['My visits on this device are counted', 'My visits on this device are not counted']} onFlip={flip} />;
}
