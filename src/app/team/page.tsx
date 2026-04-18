'use client';

import PageWrapper from '@/components/shared/PageWrapper';
import { useCategoryContext } from '@/hooks/useCategory';
import { allTeam } from '@/data';
import SectionHeader from '@/components/ui/SectionHeader';
import StarRating from '@/components/ui/StarRating';
import CTABanner from '@/components/home/CTABanner';

function TeamContent() {
  const { config, categoryId } = useCategoryContext();
  const team = allTeam[categoryId];

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-surface to-primary-50 border-b border-border">
        <div className="container-pad text-center">
          <div className="section-tag justify-center">{config.labels.team}</div>
          <h1 className="heading-xl mb-4">Meet Our {config.teamRoleLabel}s</h1>
          <p className="text-body text-lg max-w-2xl mx-auto">
            Certified, experienced, and passionate professionals dedicated to your success.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div key={member.id} className="card overflow-hidden flex flex-col sm:flex-row group">
                <div className="sm:w-44 h-52 sm:h-auto bg-gradient-to-br from-primary-50 to-primary-100 shrink-0 overflow-hidden">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-text text-xl">{member.name}</h3>
                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <StarRating rating={member.rating} showValue />
                    </div>
                  </div>
                  <p className="text-primary font-semibold text-sm mb-1">{member.role}</p>
                  <p className="text-xs text-text-muted mb-3">🏅 {member.experience} experience · {member.reviewCount} reviews</p>
                  <p className="text-body text-sm mb-4 flex-1">{member.bio}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((s) => (
                      <span key={s} className="text-xs font-medium bg-primary-50 text-primary px-2.5 py-1 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}

export default function TeamPage() {
  return (
    <PageWrapper>
      <TeamContent />
    </PageWrapper>
  );
}
