'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { useGalleryData } from '@/hooks/usePublicData';
import SectionHeader from '@/components/ui/SectionHeader';

export default function GalleryPreview() {
  const { config } = useCategoryContext();
  const { items } = useGalleryData();
  const previewItems = items.slice(0, 4);

  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <SectionHeader
          tag={config.labels.gallery}
          title="A Glimpse Inside"
          subtitle="See our space, our work, and what we're proud of."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {previewItems.map((item, i) => (
            <div
              key={item.id}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              style={{ minHeight: i === 0 ? '320px' : '150px' }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-semibold">{item.title}</p>
                <span className="text-xs text-white/70 bg-white/20 px-2 py-0.5 rounded-full mt-1 inline-block">{item.tag}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/gallery" className="btn-secondary">
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
