'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';
import SectionHeader from '@/components/ui/SectionHeader';

export default function ContactPreview() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];

  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <SectionHeader
          tag={config.labels.contact}
          title="Find Us & Get In Touch"
          subtitle="We're easy to reach. Visit us, call us, or drop a message."
        />

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact Info */}
          <div className="space-y-4">
            {[
              { icon: Phone, label: 'Phone', value: biz.phone, href: `tel:${biz.phone}` },
              { icon: Mail, label: 'Email', value: biz.email, href: `mailto:${biz.email}` },
              { icon: MapPin, label: 'Address', value: `${biz.address}, ${biz.city}`, href: '#' },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all group">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="text-xs text-text-muted font-medium">{label}</div>
                  <div className="text-text font-semibold text-sm">{value}</div>
                </div>
              </a>
            ))}

            {/* Hours */}
            <div className="flex items-start gap-4 p-4 rounded-2xl border border-border">
              <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-primary">
                <Clock size={18} />
              </div>
              <div>
                <div className="text-xs text-text-muted font-medium mb-2">Working Hours</div>
                {biz.hours.map((h) => (
                  <div key={h.day} className="text-sm text-text">
                    <span className="font-medium">{h.day}:</span> {h.time}
                  </div>
                ))}
              </div>
            </div>

            <Link href="/contact" className="btn-primary w-full justify-center">
              {config.labels.inquiry} Form <ArrowRight size={16} />
            </Link>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-border h-80 bg-gradient-to-br from-primary-50 to-primary-100 flex flex-col items-center justify-center gap-3 text-center p-8">
            <div className="text-5xl">📍</div>
            <div className="font-bold text-text">{biz.name}</div>
            <div className="text-text-muted text-sm">{biz.address}</div>
            <div className="text-text-muted text-sm">{biz.city}</div>
            <a
              href={biz.mapEmbedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
