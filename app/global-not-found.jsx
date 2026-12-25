import Layout from './(site)/layout';
import NotFound, { metadata } from './(site)/not-found';

// The website and the admin panel have separate layouts, so an unknown address gets its page from here.
export { metadata };
export default function GlobalNotFound() {
  return <Layout><NotFound /></Layout>;
}
