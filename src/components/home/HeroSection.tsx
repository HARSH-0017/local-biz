'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import CategorySwitcher from '@/components/shared/CategorySwitcher';

export default function HeroSection() {
  const { config } = useCategoryContext();
  const { hero, labels } = config;

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-50/60 to-transparent pointer-events-none" />

      <div className="relative container-pad py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-primary/20">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 className="heading-xl mb-5 whitespace-pre-line">
              {hero.headline}
            </h1>

            {/* Subheadline */}
            <p className="text-body text-lg mb-8 max-w-lg">
              {hero.subheadline}
            </p>

            {/* Highlights */}
            <ul className="flex flex-wrap gap-3 mb-8">
              {hero.highlights.map((h) => (
                <li key={h} className="flex items-center gap-1.5 text-sm font-medium text-text">
                  <CheckCircle2 size={16} className="text-primary shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
                {hero.primaryCTA}
                <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-secondary text-base px-7 py-3.5">
                {hero.secondaryCTA}
              </Link>
            </div>
          </div>

          {/* Right: Category Switcher + Visual */}
          <div className="flex flex-col items-center gap-8">
            {/* Switcher hero card */}
            <div className="w-full bg-white rounded-3xl border border-border shadow-card-hover p-8 text-center">
              <div className="text-5xl mb-4">{config.emoji}</div>
              <div className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">
                Currently showing
              </div>
              <div className="text-xl font-bold text-text mb-1">{config.name}</div>
              <div className="text-sm text-text-muted mb-6">{config.nav.tagline}</div>

              <div className="grid grid-cols-2 gap-3 text-left">
                {[
                  ['Services section', labels.services],
                  ['Team section', labels.team],
                  ['Book button', labels.booking],
                  ['Form label', labels.inquiry],
                ].map(([key, val]) => (
                  <div key={key} className="bg-surface rounded-xl p-3">
                    <div className="text-[10px] text-text-muted font-medium uppercase tracking-wide">{key}</div>
                    <div className="text-sm font-semibold text-text mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Switcher */}
            <CategorySwitcher />
          </div>
        </div>
      </div>
    </section>
  );
}
