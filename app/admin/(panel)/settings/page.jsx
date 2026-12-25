import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { settingsForm, twoWords } from '@/lib/clean';
import { allPerfumes, picOf } from '@/lib/perfumes';
import { getSettings } from '@/lib/settings';
import SettingsForm from '@/components/admin/SettingsForm';

export const metadata = { title: 'Settings' };
export default async function Page() {
  await signedIn('owner');
  const { phone, whatsapp, topBar, deliveryCharge, freeDeliveryAbove, hero, cod, upi, street, city, state, hours, map, instagram } = await getSettings();
  const choices = (await allPerfumes()).filter((p) => twoWords(p.name) && (!p.hidden || hero.includes(p.slug))).map((p) => ({ slug: p.slug, name: p.hidden ? `${p.name} (hidden)` : p.name, tint: p.look.tint, pic: picOf(p) }));
  return <SettingsForm start={settingsForm({ phone: phone.slice(-10), whatsapp: whatsapp.slice(-10), topBar, street, city, state, hours, map, instagram, hero, cod, upi, deliveryCharge, freeDeliveryAbove })} choices={choices} help={help} />;
}
