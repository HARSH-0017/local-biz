'use client';

import { useState } from 'react';
import { Trash2, CheckCircle, XCircle } from 'lucide-react';
import { allTestimonials } from '@/data';
import type { Testimonial, CategoryId } from '@/types';
import StarRating from '@/components/ui/StarRating';
import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/utils';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

export default function AdminTestimonialsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [testimonials, setTestimonials] = useState<Record<CategoryId, Testimonial[]>>({
    clinic: [...allTestimonials.clinic],
    coaching: [...allTestimonials.coaching],
    salon: [...allTestimonials.salon],
  });

  const list = testimonials[activeCategory];

  const handleDelete = (id: string) => {
    setTestimonials((prev) => ({ ...prev, [activeCategory]: prev[activeCategory].filter((t) => t.id !== id) }));
  };

  const toggleVerified = (id: string) => {
    setTestimonials((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].map((t) => t.id === id ? { ...t, verified: !t.verified } : t),
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text font-display">Manage Testimonials</h2>
        <p className="text-text-muted text-sm mt-0.5">Review, verify, or remove client testimonials.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-surface p-1.5 rounded-2xl border border-border w-fit">
        {categoryTabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveCategory(tab.id)}
            className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
              activeCategory === tab.id ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text'
            )}>
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-border p-4 text-center">
          <div className="text-2xl font-bold text-text">{list.length}</div>
          <div className="text-xs text-text-muted mt-0.5">Total Reviews</div>
        </div>
        <div className="bg-white rounded-2xl border border-border p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{list.filter(t => t.verified).length}</div>
          <div className="text-xs text-text-muted mt-0.5">Verified</div>
        </div>
        <div className="bg-white rounded-2xl border border-border p-4 text-center">
          <div className="text-2xl font-bold text-accent">
            {list.length ? (list.reduce((s, t) => s + t.rating, 0) / list.length).toFixed(1) : '—'}
          </div>
          <div className="text-xs text-text-muted mt-0.5">Avg Rating</div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {list.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl border border-border p-5 flex gap-4">
            <img src={review.imageUrl} alt={review.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <span className="font-bold text-text text-sm">{review.name}</span>
                  <span className="text-text-muted text-xs ml-2">· {review.role}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleVerified(review.id)}
                    className={cn('p-1.5 rounded-lg transition-colors', review.verified ? 'text-green-600 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-50')}
                    title={review.verified ? 'Mark unverified' : 'Mark verified'}
                  >
                    {review.verified ? <CheckCircle size={16} /> : <XCircle size={16} />}
                  </button>
                  <button onClick={() => handleDelete(review.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <StarRating rating={review.rating} />
                <span className="text-xs text-text-muted">{review.date}</span>
                <span className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded-full">{review.service}</span>
                {review.verified && <span className="text-xs text-green-600 font-medium">✓ Verified</span>}
              </div>
              <p className="text-body text-sm line-clamp-2 italic">"{review.content}"</p>
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className="py-12 text-center text-text-muted bg-white rounded-2xl border border-border">No testimonials yet.</div>
        )}
      </div>
    </div>
  );
}
