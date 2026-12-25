import Link from 'next/link';
import { readyFaq } from '@/lib/text';
import { crumbs, Data, meta, plain } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { whatsapp } from '@/lib/site';
import Faq from '@/components/Faq';
import P from '@/components/P';

export const metadata = meta({ path: '/questions', title: 'Perfume Questions Answered | Cavinza Help', description: 'Payment, delivery, storage, choosing a scent and more. Clear answers to the questions people ask before they buy a Cavinza perfume.' });
export default async function Page() {
  const { faqs, whatsapp: number } = await getSettings();
  return (
    <div className="in"><Data items={[{ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }, crumbs([['Questions', '/questions']])]} />
      <section className="top dk sk"><div className="w topg"><h1>Questions and answers</h1><P>Everything people usually ask before they buy, answered in a few plain sentences. Still wondering about something? Message us on WhatsApp and we will help.</P></div></section>
      <section className="sec lt"><div className="w" style={{ maxWidth: 928 }}><Faq items={await readyFaq(faqs)} /><div className="row" style={{ marginTop: 34 }}><a className="btn bg" href={whatsapp(number)}>Ask on WhatsApp</a><Link className="btn bo" href="/contact">Other ways to reach us</Link></div></div></section>
    </div>
  );
}
