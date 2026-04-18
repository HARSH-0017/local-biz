'use client';

import { useState } from 'react';
import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { useGalleryData } from '@/hooks/usePublicData';
import CTABanner from '@/components/home/CTABanner';
import { cn } from '@/lib/utils';

function GalleryContent() {
  const { config } = useCategoryContext();
  const { items } = useGalleryData();
  const tags = ['All', ...Array.from(new Set(items.map((i) => i.tag)))];
  const [activeTag, setActiveTag] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = activeTag === 'All' ? items : items.filter((i) => i.tag === activeTag);

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.gallery}</div>
          <h1 className="heading-xl mb-4">Our {config.labels.gallery}</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">
            A visual tour of our space, our work, and our results.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-pad">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
                  activeTag === tag
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface text-text-muted border border-border hover:border-primary hover:text-primary'
                )}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl group cursor-pointer aspect-[4/3]"
                onClick={() => setLightbox(item.imageUrl)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <p className="text-white/70 text-xs">{item.description}</p>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 text-text text-xs font-semibold px-2 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="Gallery" className="max-w-full max-h-full rounded-xl object-contain" />
          <button
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-xl"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
        </div>
      )}

      <CTABanner />
    </div>
  );
}

export default function GalleryPage() {
  return (
    <PageWrapper>
      <GalleryContent />
    </PageWrapper>
  );
}
