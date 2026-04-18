'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import type { BookingFormData, InquiryFormData } from '@/types';

// ─── Inquiry Form ─────────────────────────────────────────────────────────────
export function InquiryForm() {
  const { config } = useCategoryContext();
  const [form, setForm] = useState<InquiryFormData>({
    name: '', phone: '', email: '', message: '', preferredService: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle2 className="text-green-500" size={32} />
        </div>
        <h3 className="font-bold text-text text-xl">Inquiry Received!</h3>
        <p className="text-body">We'll get back to you within 24 hours. Thank you!</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-2">Send Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name *</label>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="input-field" />
        </div>
        <div>
          <label className="label">Phone Number *</label>
          <input name="phone" value={form.phone} onChange={handleChange} required type="tel" placeholder="+91 98000 00000" className="input-field" />
        </div>
      </div>
      <div>
        <label className="label">Email Address</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="you@email.com" className="input-field" />
      </div>
      <div>
        <label className="label">{config.inquiryFormServiceLabel}</label>
        <select name="preferredService" value={form.preferredService} onChange={handleChange} className="input-field">
          <option value="">Select an option…</option>
          {config.booking.primaryOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Your Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your needs…" className="input-field resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">
        <Send size={16} /> Submit {config.labels.inquiry}
      </button>
    </form>
  );
}

// ─── Booking Form ─────────────────────────────────────────────────────────────
export function BookingForm() {
  const { config } = useCategoryContext();
  const { booking } = config;
  const [form, setForm] = useState<BookingFormData>({
    name: '', phone: '', email: '', primaryChoice: '', secondaryChoice: '', tertiary: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle2 className="text-green-500" size={32} />
        </div>
        <h3 className="font-bold text-text text-xl">Booking Confirmed!</h3>
        <p className="text-body">We'll send a confirmation to your phone/email shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-2">Book Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name *</label>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="input-field" />
        </div>
        <div>
          <label className="label">Phone *</label>
          <input name="phone" value={form.phone} onChange={handleChange} required type="tel" placeholder="+91 98000 00000" className="input-field" />
        </div>
      </div>
      <div>
        <label className="label">Email</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="you@email.com" className="input-field" />
      </div>
      <div>
        <label className="label">{booking.primaryLabel} *</label>
        <select name="primaryChoice" value={form.primaryChoice} onChange={handleChange} required className="input-field">
          <option value="">Select…</option>
          {booking.primaryOptions.map(opt => <option key={opt}>{opt}</option>)}
        </select>
      </div>
      <div>
        <label className="label">{booking.secondaryLabel}</label>
        {booking.secondaryOptions ? (
          <select name="secondaryChoice" value={form.secondaryChoice} onChange={handleChange} className="input-field">
            <option value="">Select…</option>
            {booking.secondaryOptions.map(opt => <option key={opt}>{opt}</option>)}
          </select>
        ) : (
          <input name="secondaryChoice" value={form.secondaryChoice} onChange={handleChange} placeholder={booking.secondaryLabel} className="input-field" />
        )}
      </div>
      <div>
        <label className="label">{booking.tertiaryLabel} *</label>
        {booking.tertiaryType === 'date' && (
          <input name="tertiary" value={form.tertiary} onChange={handleChange} required type="date" min={new Date().toISOString().split('T')[0]} className="input-field" />
        )}
        {booking.tertiaryType === 'datetime' && (
          <input name="tertiary" value={form.tertiary} onChange={handleChange} required type="datetime-local" min={new Date().toISOString().slice(0, 16)} className="input-field" />
        )}
        {booking.tertiaryType === 'select' && booking.tertiaryOptions && (
          <select name="tertiary" value={form.tertiary} onChange={handleChange} required className="input-field">
            <option value="">Select…</option>
            {booking.tertiaryOptions.map(opt => <option key={opt}>{opt}</option>)}
          </select>
        )}
      </div>
      <div>
        <label className="label">Additional Notes</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Any special requirements or questions…" className="input-field resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">
        <Send size={16} /> Confirm {config.labels.booking}
      </button>
    </form>
  );
}
