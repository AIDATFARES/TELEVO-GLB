import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import CTASection from '@/components/CTASection';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { pageSeo } from '@/data/seo';
import { graph, webPageLd, breadcrumbLd, serviceLd, faqLd, plainText } from '@/lib/jsonld';

export const metadata = buildMetadata({ ...pageSeo['/contact'], path: '/contact' });

export default function ContactPage() {
  const breadcrumbs = [{ label: 'Contact', href: '/contact' }];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/contact', name: pageSeo['/contact'].title, description: pageSeo['/contact'].description, type: 'ContactPage' }), breadcrumbLd([{ name: 'Contact', path: '/contact' }]))} />

      <PageHeader
        badge="24/7 Dedicated IPTV Helpdesk"
        title="We're Here to Help You"
        titleAccent="Stream Smarter With Televo IPTV"
        description="Have a question about compatible IPTV players, playlist formats, or payment confirmation? Reach our support specialists directly on WhatsApp or submit your inquiry below."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 bg-brand-bg">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <ContactForm />
        </div>
      </section>

      <CTASection
        title="Ready to Start Streaming With Televo IPTV?"
        subtitle={
          <>
            Browse our flexible <Link href="/pricing" className="text-white hover:text-brand-primary underline decoration-brand-primary/40 underline-offset-2 transition-colors">subscription plans</Link> and experience buffer-free 4K <Link href="/channels" className="text-white hover:text-brand-primary underline decoration-brand-primary/40 underline-offset-2 transition-colors">live TV and sports</Link> today.
          </>
        }
      />
    </>
  );
}
