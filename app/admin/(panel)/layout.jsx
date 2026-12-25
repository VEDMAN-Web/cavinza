import { signedIn } from '@/lib/admin';
import Nav from '@/components/admin/Nav';

export default async function Layout({ children }) {
  return <><a className="skip" href="#main">Skip to content</a><Nav me={await signedIn()} /><main id="main" className="w">{children}</main></>;
}
