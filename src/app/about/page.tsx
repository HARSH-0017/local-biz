'use client';

import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';
import SectionHeader from '@/components/ui/SectionHeader';
import StatsSection from '@/components/home/StatsSection';
import CTABanner from '@/components/home/CTABanner';

function AboutContent() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">About Us</div>
          <h1 className="heading-xl mb-4">About {biz.name}</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">{config.hero.subheadline}</p>
        </div>
      </section>

      <StatsSection />

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-tag">Our Story</div>
              <h2 className="heading-lg mb-5">Built on Trust,<br />Driven by Excellence</h2>
              <p className="text-body mb-4">
                {biz.name} was founded with a single mission: to deliver world-class {config.serviceLabel.toLowerCase()} services 
                to the local community. Over the years, we've grown from a small practice into a trusted institution 
                with thousands of satisfied clients.
              </p>
              <p className="text-body mb-4">
                Our team of certified professionals brings deep expertise and genuine passion to every interaction.
                We continuously invest in the latest technology and training to ensure our clients receive the 
                best possible experience.
              </p>
              <p className="text-body">
                Today, we're proud to be one of the most recommended {config.name.toLowerCase()} providers in 
                {biz.city}, with a reputation built entirely on word-of-mouth and real results.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-4">{config.emoji}</div>
                <div className="font-bold text-text text-xl">{biz.name}</div>
                <div className="text-text-muted">{biz.city}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-surface">
        <div className="container-pad">
          <SectionHeader tag="Our Values" title="What We Stand For" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Excellence', desc: 'We pursue the highest standards in everything we do.' },
              { icon: '❤️', title: 'Care', desc: 'Every client is treated with warmth, respect, and dignity.' },
              { icon: '🔬', title: 'Expertise', desc: 'Continuous learning and certifications keep us at the forefront.' },
              { icon: '🤝', title: 'Integrity', desc: 'Transparent pricing, honest advice, and no hidden surprises.' },
            ].map((v) => (
              <div key={v.title} className="card p-6 text-center">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-text mb-2">{v.title}</h3>
                <p className="text-body text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageWrapper>
      <AboutContent />
    </PageWrapper>
  );
}
