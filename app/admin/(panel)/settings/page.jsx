import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { twoWords } from '@/lib/clean';
import { getProducts } from '@/lib/products';
import { getSettings } from '@/lib/settings';
import SettingsForm from '@/components/admin/SettingsForm';

export const metadata = { title: 'Settings' };
export default async function Page() {
  await signedIn('owner');
  const { phone, whatsapp, topBar, hero, cod, upi } = await getSettings();
  const choices = (await getProducts()).filter((p) => twoWords(p.name)).map((p) => ({ slug: p.slug, name: p.name, tint: p.look.tint }));
  return <SettingsForm start={{ phone: phone.slice(-10), whatsapp: whatsapp.slice(-10), topBar, hero, cod, upi }} choices={choices} help={help} />;
}
