import Policy, { policyMeta } from '@/components/Policy';

export const generateMetadata = () => policyMeta('terms');
export default function Page() {
  return <Policy slug="terms" />;
}
