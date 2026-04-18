'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';
import CTABanner from '@/components/home/CTABanner';
import { cn } from '@/lib/utils';

// Extended FAQ for the full page (uses config preview + more)
const extraFAQs = [
  { id: 'x1', question: 'Do you offer any discounts or packages?', answer: 'Yes! We offer seasonal promotions, loyalty discounts for returning clients, and special package deals. Follow us on Instagram or subscribe to our newsletter to stay updated.' },
  { id: 'x2', question: 'Can I reschedule or cancel my booking?', answer: 'Yes. We request at least 24 hours notice for cancellations or reschedules. No-shows may forfeit the booking deposit. Please call or WhatsApp us to make changes.' },
  { id: 'x3', question: 'Is parking available?', answer: 'Yes, free parking is available at our premises. We also have easy access via public transport — please see our contact page for directions.' },
  { id: 'x4', question: 'Do you have facilities for seniors and differently-abled individuals?', answer: 'Absolutely. Our facility is ground-floor accessible with wide doorways, a ramp, and staff trained to assist. Please inform us when booking so we can prepare accordingly.' },
];

function FAQContent() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];
  const allFAQs = [...config.faqPreview, ...extraFAQs];
  const [openId, setOpenId] = useState<string | null>(allFAQs[0].id);

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.faq}</div>
          <h1 className="heading-xl mb-4">Frequently Asked Questions</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Find quick answers below. Can't find what you're looking for? Contact us directly.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto space-y-3">
            {allFAQs.map((faq) => (
              <div key={faq.id} className={cn('rounded-2xl border overflow-hidden transition-all duration-200', openId === faq.id ? 'border-primary/30 shadow-card' : 'border-border')}>
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-text hover:bg-surface transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={18} className={cn('text-primary shrink-0 transition-transform duration-200 ml-4', openId === faq.id && 'rotate-180')} />
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-5 text-body text-sm border-t border-border pt-4 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-14 max-w-3xl mx-auto bg-surface rounded-2xl p-8 border border-border text-center">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-bold text-text text-xl mb-2">Still have questions?</h3>
            <p className="text-body mb-6">Our team is available 7 days a week. Reach us on WhatsApp or phone.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={`tel:${biz.phone}`} className="btn-primary">📞 Call Us Now</a>
              <a href={`https://wa.me/${biz.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-white px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}

export default function FAQPage() {
  return (
    <PageWrapper>
      <FAQContent />
    </PageWrapper>
  );
}
