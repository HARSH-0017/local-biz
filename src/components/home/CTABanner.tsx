'use client';

import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';

export default function CTABanner() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-800 via-primary to-primary-600 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-hero-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="relative container-pad text-center">
        <div className="text-4xl mb-4">{config.emoji}</div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
          {config.cta.main}
        </h2>
        <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
          {config.cta.sub}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
          >
            {config.cta.primaryButton} <ArrowRight size={18} />
          </Link>
          <a
            href={`tel:${biz.phone}`}
            className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/30 font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-colors"
          >
            <Phone size={18} />
            {config.cta.secondaryButton}
          </a>
        </div>
      </div>
    </section>
  );
}
