'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { createBooking, createInquiry } from '@/lib/api';
import type { BookingFormData, InquiryFormData } from '@/types';

export function InquiryForm() {
  const { config, categoryId } = useCategoryContext();
  const [form, setForm] = useState<InquiryFormData>({
    name: '',
    phone: '',
    email: '',
    message: '',
    preferredService: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((currentForm) => ({ ...currentForm, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createInquiry({ ...form, category: categoryId });
      setSubmitted(true);
      setForm({
        name: '',
        phone: '',
        email: '',
        message: '',
        preferredService: '',
      });
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to submit your inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 className="text-green-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-text">Inquiry Received!</h3>
        <p className="text-body">We'll get back to you within 24 hours. Thank you!</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-2">Send Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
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
          <option value="">Select an option...</option>
          {config.booking.primaryOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Your Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us about your needs..."
          className="input-field resize-none"
        />
      </div>
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70">
        <Send size={16} /> {submitting ? 'Submitting...' : `Submit ${config.labels.inquiry}`}
      </button>
    </form>
  );
}

export function BookingForm() {
  const { config, categoryId } = useCategoryContext();
  const { booking } = config;
  const [form, setForm] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    primaryChoice: '',
    secondaryChoice: '',
    tertiary: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((currentForm) => ({ ...currentForm, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createBooking({ ...form, category: categoryId });
      setSubmitted(true);
      setForm({
        name: '',
        phone: '',
        email: '',
        primaryChoice: '',
        secondaryChoice: '',
        tertiary: '',
        notes: '',
      });
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to submit your booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 className="text-green-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-text">Booking Confirmed!</h3>
        <p className="text-body">We'll send a confirmation to your phone/email shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-2">Book Another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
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
          <option value="">Select...</option>
          {booking.primaryOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div>
        <label className="label">{booking.secondaryLabel}</label>
        {booking.secondaryOptions ? (
          <select name="secondaryChoice" value={form.secondaryChoice} onChange={handleChange} className="input-field">
            <option value="">Select...</option>
            {booking.secondaryOptions.map((option) => <option key={option}>{option}</option>)}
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
            <option value="">Select...</option>
            {booking.tertiaryOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        )}
      </div>
      <div>
        <label className="label">Additional Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Any special requirements or questions..."
          className="input-field resize-none"
        />
      </div>
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70">
        <Send size={16} /> {submitting ? 'Submitting...' : `Confirm ${config.labels.booking}`}
      </button>
    </form>
  );
}
