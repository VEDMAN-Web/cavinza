import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import Shell from '@/components/admin/Shell';

export default async function Layout({ children }) {
  const me = await signedIn(), waiting = await db().collection('orders').countDocuments({ status: 'placed' }), narrow = (await cookies()).get('cavinza-menu')?.value === 'slim';
  return <><a className="skip" href="#main">Skip to content</a><Suspense><Shell me={me} waiting={waiting} narrow={narrow}>{children}</Shell></Suspense></>;
}
