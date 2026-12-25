import Policy, { policyMeta } from '@/components/Policy';

export const generateMetadata = () => policyMeta('privacy');
export default function Page() {
  return <Policy slug="privacy" />;
}
