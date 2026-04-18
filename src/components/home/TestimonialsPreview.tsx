'use client';

import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { useTestimonialsData } from '@/hooks/usePublicData';
import SectionHeader from '@/components/ui/SectionHeader';
import StarRating from '@/components/ui/StarRating';

export default function TestimonialsPreview() {
  const { config } = useCategoryContext();
  const { items } = useTestimonialsData();
  const reviews = items.slice(0, 3);

  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <SectionHeader
          tag={config.labels.testimonials}
          title="What Our Clients Say"
          subtitle="Real stories from real people who trusted us with their needs."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {reviews.map((review) => (
            <div key={review.id} className="card p-6 relative">
              <Quote size={28} className="text-primary-100 absolute top-4 right-4" />
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={review.imageUrl}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-text text-sm">{review.name}</div>
                  <div className="text-text-muted text-xs">{review.role}</div>
                </div>
              </div>
              <StarRating rating={review.rating} />
              <p className="text-body text-sm mt-3 line-clamp-4 italic">"{review.content}"</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <span className="text-xs font-medium bg-primary-50 text-primary px-2 py-0.5 rounded-full">
                  {review.service}
                </span>
                {review.verified && (
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">✓ Verified</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/testimonials" className="btn-secondary">
            Read All Reviews <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
