'use client';

import { useEffect, useState } from 'react';
import { Trash2, CheckCircle, XCircle } from 'lucide-react';
import { allTestimonials } from '@/data';
import StarRating from '@/components/ui/StarRating';
import { cn } from '@/lib/utils';
import { deleteTestimonial, listTestimonials, updateTestimonial } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import type { CategoryId, Testimonial } from '@/types';

const categoryTabs: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'clinic', label: 'Clinic', emoji: '🏥' },
  { id: 'coaching', label: 'Coaching', emoji: '🎓' },
  { id: 'salon', label: 'Salon', emoji: '💄' },
];

export default function AdminTestimonialsPage() {
  const { token } = useAdminAuth();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('clinic');
  const [testimonials, setTestimonials] = useState<Record<CategoryId, Testimonial[]>>({
    clinic: [...allTestimonials.clinic],
    coaching: [...allTestimonials.coaching],
    salon: [...allTestimonials.salon],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    listTestimonials(activeCategory, false)
      .then((items) => {
        if (active) {
          setTestimonials((current) => ({ ...current, [activeCategory]: items }));
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load testimonials.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeCategory, token]);

  const list = testimonials[activeCategory];

  const handleDelete = async (id: number | string) => {
    if (!token) {
      return;
    }

    setError(null);

    try {
      await deleteTestimonial(id, token);
      setTestimonials((current) => ({
        ...current,
        [activeCategory]: current[activeCategory].filter((item) => item.id !== id),
      }));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete the testimonial.');
    }
  };

  const toggleVerified = async (review: Testimonial) => {
    if (!token) {
      return;
    }

    setError(null);

    try {
      const updatedReview = await updateTestimonial(review.id, { verified: !review.verified }, token);
      setTestimonials((current) => ({
        ...current,
        [activeCategory]: current[activeCategory].map((item) => (item.id === review.id ? updatedReview : item)),
      }));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update testimonial status.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-text">Manage Testimonials</h2>
        <p className="mt-0.5 text-sm text-text-muted">Review, verify, or remove client testimonials.</p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex w-fit gap-2 rounded-2xl border border-border bg-surface p-1.5">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id)}
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all',
              activeCategory === tab.id ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:text-text',
            )}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-white p-4 text-center">
          <div className="text-2xl font-bold text-text">{list.length}</div>
          <div className="mt-0.5 text-xs text-text-muted">Total Reviews</div>
        </div>
        <div className="rounded-2xl border border-border bg-white p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{list.filter((item) => item.verified).length}</div>
          <div className="mt-0.5 text-xs text-text-muted">Verified</div>
        </div>
        <div className="rounded-2xl border border-border bg-white p-4 text-center">
          <div className="text-2xl font-bold text-accent">
            {list.length ? (list.reduce((sum, item) => sum + item.rating, 0) / list.length).toFixed(1) : '-'}
          </div>
          <div className="mt-0.5 text-xs text-text-muted">Avg Rating</div>
        </div>
      </div>

      <div className="space-y-4">
        {list.map((review) => (
          <div key={review.id} className="flex gap-4 rounded-2xl border border-border bg-white p-5">
            <img src={review.imageUrl} alt={review.name} className="h-12 w-12 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-start justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-text">{review.name}</span>
                  <span className="ml-2 text-xs text-text-muted">· {review.role}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => toggleVerified(review)}
                    className={cn(
                      'rounded-lg p-1.5 transition-colors',
                      review.verified ? 'text-green-600 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-50',
                    )}
                    title={review.verified ? 'Mark unverified' : 'Mark verified'}
                  >
                    {review.verified ? <CheckCircle size={16} /> : <XCircle size={16} />}
                  </button>
                  <button onClick={() => handleDelete(review.id)} className="rounded-lg p-1.5 text-red-400 transition-colors hover:bg-red-50">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <StarRating rating={review.rating} />
                <span className="text-xs text-text-muted">{review.date}</span>
                <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs text-primary">{review.service}</span>
                {review.verified && <span className="text-xs font-medium text-green-600">Verified</span>}
              </div>
              <p className="line-clamp-2 text-sm italic text-body">"{review.content}"</p>
            </div>
          </div>
        ))}
        {!loading && list.length === 0 && (
          <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">No testimonials yet.</div>
        )}
        {loading && (
          <div className="rounded-2xl border border-border bg-white py-12 text-center text-text-muted">Loading testimonials...</div>
        )}
      </div>
    </div>
  );
}
