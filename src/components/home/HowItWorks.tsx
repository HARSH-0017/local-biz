'use client';

import { useCategoryContext } from '@/hooks/useCategory';
import SectionHeader from '@/components/ui/SectionHeader';

export default function HowItWorks() {
  const { config } = useCategoryContext();

  return (
    <section className="section-pad bg-surface">
      <div className="container-pad">
        <SectionHeader
          tag="How It Works"
          title="Simple Steps to Get Started"
          subtitle="We've made the process as smooth and stress-free as possible."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {config.howItWorks.map((step, i) => (
            <div key={step.step} className="flex flex-col items-center text-center relative">
              {/* Step number circle */}
              <div className="relative mb-5">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/20 shadow-card flex flex-col items-center justify-center relative z-10">
                  <div className="text-2xl">{step.icon}</div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center z-20">
                  {step.step}
                </div>
              </div>
              <h3 className="font-bold text-text text-base mb-2">{step.title}</h3>
              <p className="text-body text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
