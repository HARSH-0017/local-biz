'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { useTeamData } from '@/hooks/usePublicData';
import SectionHeader from '@/components/ui/SectionHeader';
import StarRating from '@/components/ui/StarRating';

export default function TeamPreview() {
  const { config } = useCategoryContext();
  const { items } = useTeamData();
  const team = items.slice(0, 3);

  return (
    <section className="section-pad bg-surface">
      <div className="container-pad">
        <SectionHeader
          tag={config.labels.team}
          title={`Meet Our ${config.teamRoleLabel}s`}
          subtitle="Our qualified team brings years of expertise and genuine care to every client."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {team.map((member) => (
            <div key={member.id} className="card overflow-hidden group">
              <div className="relative h-52 bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center gap-1">
                    <StarRating rating={member.rating} />
                    <span className="text-white text-xs font-semibold">{member.rating} ({member.reviewCount})</span>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-text text-lg leading-tight">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                <p className="text-body text-sm mb-3 line-clamp-2">{member.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {member.specialties.slice(0, 2).map((s) => (
                    <span key={s} className="text-[11px] font-medium bg-primary-50 text-primary px-2 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/team" className="btn-secondary">
            Meet Full Team <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
