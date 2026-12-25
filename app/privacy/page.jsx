import Policy, { policyMeta } from '@/components/Policy';

export const metadata = policyMeta('privacy');
export default function Page() {
  return <Policy slug="privacy" />;
}
