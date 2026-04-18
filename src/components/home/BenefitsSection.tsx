'use client';

import { useCategoryContext } from '@/hooks/useCategory';
import SectionHeader from '@/components/ui/SectionHeader';

export default function BenefitsSection() {
  const { config } = useCategoryContext();

  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <SectionHeader
          tag="Why Choose Us"
          title="What Sets Us Apart"
          subtitle="We combine expertise, technology, and genuine care to deliver outstanding results."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.benefits.map((benefit, i) => (
            <div key={i} className="flex gap-4 p-5 rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-200 group">
              <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-2xl shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                {benefit.icon}
              </div>
              <div>
                <h4 className="font-bold text-text mb-1">{benefit.title}</h4>
                <p className="text-body text-sm">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
