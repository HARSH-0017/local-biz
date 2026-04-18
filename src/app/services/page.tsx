'use client';

import Link from 'next/link';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { allServices } from '@/data';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import CTABanner from '@/components/home/CTABanner';

function ServicesContent() {
  const { config, categoryId } = useCategoryContext();
  const services = allServices[categoryId];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.services}</div>
          <h1 className="heading-xl mb-4">Our {config.serviceLabel}s</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Expert {config.serviceLabel.toLowerCase()} services designed for the best possible outcomes.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div key={svc.id} className="card p-6 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-3xl">
                    {svc.icon}
                  </div>
                  {svc.badge && <Badge variant="accent">{svc.badge}</Badge>}
                </div>
                <h3 className="font-bold text-text text-lg mb-2">{svc.name}</h3>
                <p className="text-body text-sm mb-4 flex-1">{svc.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    {svc.duration && (
                      <div className="flex items-center gap-1 text-xs text-text-muted">
                        <Clock size={12} /> {svc.duration}
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-sm font-bold text-primary">
                      <Tag size={13} /> {svc.price}
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary text-xs py-2 px-4">
                    Book <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <PageWrapper>
      <ServicesContent />
    </PageWrapper>
  );
}
