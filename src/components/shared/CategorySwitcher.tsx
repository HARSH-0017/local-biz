'use client';

import { categoryList } from '@/config';
import { useCategoryContext } from '@/hooks/useCategory';
import { cn } from '@/lib/utils';
import type { CategoryId } from '@/types';

export default function CategorySwitcher() {
  const { categoryId, setCategory } = useCategoryContext();

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">
        Viewing as →
      </p>
      <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-2xl p-1.5 shadow-sm">
        {categoryList.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id as CategoryId)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
              categoryId === cat.id
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-muted hover:text-text hover:bg-white'
            )}
          >
            <span>{cat.emoji}</span>
            <span className="hidden sm:inline">{cat.name}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-text-muted">
        Switch categories to see how labels, content & forms adapt
      </p>
    </div>
  );
}
