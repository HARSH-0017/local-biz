'use client';

import Link from 'next/link';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { useServicesData } from '@/hooks/usePublicData';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ServicesPreview() {
  const { config } = useCategoryContext();
  const { items } = useServicesData();
  const services = items.slice(0, 3);

  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <SectionHeader
          tag={config.labels.services}
          title={`Our ${config.serviceLabel}s`}
          subtitle={`Choose from our range of professional ${config.serviceLabel.toLowerCase()}s delivered by certified specialists.`}
        />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {services.map((svc) => (
            <div key={svc.id} className="card p-6 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center text-2xl">
                  {svc.icon}
                </div>
                {svc.badge && <Badge variant="accent">{svc.badge}</Badge>}
              </div>

              <h3 className="font-bold text-text text-lg mb-2">{svc.name}</h3>
              <p className="text-body text-sm mb-4 line-clamp-2">{svc.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  {svc.duration && (
                    <div className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock size={12} />
                      {svc.duration}
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                    <Tag size={12} />
                    {svc.price}
                  </div>
                </div>
                <Link href="/services" className="text-primary text-xs font-semibold hover:underline flex items-center gap-1">
                  Details <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-secondary">
            View All {config.labels.services} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
