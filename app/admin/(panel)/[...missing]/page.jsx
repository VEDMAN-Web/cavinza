import { notFound } from 'next/navigation';
import { signedIn } from '@/lib/admin';

export default async function Page() { await signedIn(); notFound(); }
