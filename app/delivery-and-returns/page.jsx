import Policy, { policyMeta } from '@/components/Policy';

export const generateMetadata = () => policyMeta('delivery-and-returns');
export default function Page() {
  return <Policy slug="delivery-and-returns" />;
}
