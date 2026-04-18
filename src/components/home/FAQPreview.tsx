'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import SectionHeader from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils';

export default function FAQPreview() {
  const { config } = useCategoryContext();
  const [openId, setOpenId] = useState<string | null>(config.faqPreview[0]?.id ?? null);

  return (
    <section className="section-pad bg-surface">
      <div className="container-pad">
        <div className="max-w-3xl mx-auto">
          <SectionHeader tag={config.labels.faq} title="Frequently Asked Questions" />

          <div className="space-y-3 mb-10">
            {config.faqPreview.map((faq) => (
              <div key={faq.id} className="bg-white rounded-2xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-text hover:bg-surface transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={cn('text-primary shrink-0 transition-transform duration-200', openId === faq.id && 'rotate-180')}
                  />
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-5 text-body text-sm border-t border-border pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/faq" className="btn-secondary">
              View All FAQs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
