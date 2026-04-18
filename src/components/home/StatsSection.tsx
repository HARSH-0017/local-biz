'use client';

import { useCategoryContext } from '@/hooks/useCategory';

export default function StatsSection() {
  const { config } = useCategoryContext();

  return (
    <section className="bg-primary text-white py-12">
      <div className="container-pad">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {config.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="text-3xl">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold font-display">{stat.value}</div>
              <div className="text-primary-200 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
