import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

export default function SectionHeader({ tag, title, subtitle, center = true, className }: SectionHeaderProps) {
  return (
    <div className={cn(center && 'text-center', 'mb-12', className)}>
      {tag && (
        <div className={cn('section-tag', center && 'justify-center')}>
          <span className="w-5 h-px bg-primary inline-block" />
          {tag}
          <span className="w-5 h-px bg-primary inline-block" />
        </div>
      )}
      <h2 className="heading-lg">{title}</h2>
      {subtitle && <p className="text-body mt-3 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
