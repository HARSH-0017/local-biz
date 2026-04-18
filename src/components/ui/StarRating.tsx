import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
}

export default function StarRating({ rating, max = 5, size = 'sm', showValue = false }: StarRatingProps) {
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };

  return (
    <div className="flex items-center gap-1">
      <div className={cn('flex', sizes[size])}>
        {Array.from({ length: max }).map((_, i) => (
          <span key={i} className={i < Math.floor(rating) ? 'text-accent' : 'text-border'}>
            ★
          </span>
        ))}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-text-muted ml-0.5">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
