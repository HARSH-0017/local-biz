'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';
import { InquiryForm, BookingForm } from '@/components/shared/Forms';
import { cn } from '@/lib/utils';

function ContactContent() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];
  const [activeForm, setActiveForm] = useState<'inquiry' | 'booking'>('booking');

  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.contact}</div>
          <h1 className="heading-xl mb-4">Get In Touch</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Book an appointment, ask a question, or just say hello — we're here to help.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="heading-md mb-1">{biz.name}</h2>
                <p className="text-body text-sm">{biz.tagline}</p>
              </div>

              {[
                { icon: Phone, label: 'Phone', value: biz.phone, href: `tel:${biz.phone}` },
                { icon: Mail, label: 'Email', value: biz.email, href: `mailto:${biz.email}` },
                { icon: MapPin, label: 'Address', value: `${biz.address}, ${biz.city}`, href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-start gap-4 p-4 rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted font-medium">{label}</div>
                    <div className="text-text font-semibold text-sm">{value}</div>
                  </div>
                </a>
              ))}

              <div className="p-5 rounded-2xl border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center text-primary">
                    <Clock size={16} />
                  </div>
                  <span className="font-semibold text-text text-sm">Working Hours</span>
                </div>
                {biz.hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm py-1.5 border-b border-border last:border-0">
                    <span className="text-text-muted">{h.day}</span>
                    <span className="font-medium text-text">{h.time}</span>
                  </div>
                ))}
              </div>

              {/* WhatsApp quick contact */}
              <a
                href={`https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-whatsapp text-white font-semibold hover:opacity-90 transition-opacity"
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Right: Forms */}
            <div className="lg:col-span-3">
              {/* Tab switcher */}
              <div className="flex gap-2 mb-6 p-1.5 bg-surface rounded-2xl border border-border">
                {(['booking', 'inquiry'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveForm(tab)}
                    className={cn(
                      'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 capitalize',
                      activeForm === tab ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text'
                    )}
                  >
                    {tab === 'booking' ? `📅 ${config.labels.booking}` : `💬 ${config.labels.inquiry}`}
                  </button>
                ))}
              </div>

              <div className="card p-6">
                <h3 className="heading-md mb-6">
                  {activeForm === 'booking' ? config.labels.booking : config.labels.inquiry}
                </h3>
                {activeForm === 'booking' ? <BookingForm /> : <InquiryForm />}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageWrapper>
      <ContactContent />
    </PageWrapper>
  );
}
