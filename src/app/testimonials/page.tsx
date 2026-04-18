'use client';

import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { useTestimonialsData } from '@/hooks/usePublicData';
import StarRating from '@/components/ui/StarRating';
import CTABanner from '@/components/home/CTABanner';
import { Quote } from 'lucide-react';

function TestimonialsContent() {
  const { config } = useCategoryContext();
  const { items: reviews } = useTestimonialsData();
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0.0';

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.testimonials}</div>
          <h1 className="heading-xl mb-4">What Our Clients Say</h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <StarRating rating={parseFloat(avgRating)} size="lg" />
            <span className="text-2xl font-bold text-text">{avgRating}</span>
            <span className="text-text-muted">({reviews.length} reviews)</span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-pad">
          {/* Summary bar */}
          <div className="grid grid-cols-3 gap-4 mb-14 max-w-lg mx-auto">
            {[5, 4, 3].map((star) => {
              const count = reviews.filter((r) => Math.floor(r.rating) === star).length;
              const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
              return (
                <div key={star} className="text-center">
                  <div className="text-xl font-bold text-text">{pct}%</div>
                  <div className="flex justify-center gap-0.5 my-1">
                    {Array.from({ length: star }).map((_, i) => (
                      <span key={i} className="text-accent text-xs">★</span>
                    ))}
                  </div>
                  <div className="text-xs text-text-muted">{star} star</div>
                </div>
              );
            })}
          </div>

          {/* Reviews grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card p-6 relative">
                <Quote size={32} className="text-primary-100 absolute top-4 right-4" />
                <div className="flex items-center gap-3 mb-4">
                  <img src={review.imageUrl} alt={review.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-primary-100" />
                  <div>
                    <div className="font-bold text-text">{review.name}</div>
                    <div className="text-text-muted text-xs mb-1">{review.role}</div>
                    <StarRating rating={review.rating} />
                  </div>
                </div>
                <p className="text-body text-sm italic leading-relaxed mb-4">
                  "{review.content}"
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs font-medium bg-primary-50 text-primary px-3 py-1 rounded-full">{review.service}</span>
                  <div className="flex items-center gap-2">
                    {review.verified && (
                      <span className="text-xs text-green-600 font-medium">✓ Verified</span>
                    )}
                    <span className="text-xs text-text-muted">{review.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google review CTA */}
          <div className="mt-12 text-center bg-surface rounded-2xl p-8 border border-border">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="font-bold text-text text-xl mb-2">Happy with our service?</h3>
            <p className="text-body mb-5">Leave us a review on Google and help others find us.</p>
            <a href="#" className="btn-accent">Leave a Google Review</a>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <PageWrapper>
      <TestimonialsContent />
    </PageWrapper>
  );
}
