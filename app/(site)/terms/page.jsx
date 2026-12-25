import Policy, { policyMeta } from '@/components/Policy';

export const metadata = policyMeta('terms');
export default function Page() {
  return <Policy slug="terms" />;
}
