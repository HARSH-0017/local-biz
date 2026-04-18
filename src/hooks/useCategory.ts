'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import type { CategoryId } from '@/types';
import { DEFAULT_CATEGORY, getConfig } from '@/config';

interface CategoryContextValue {
  categoryId: CategoryId;
  setCategory: (id: CategoryId) => void;
  config: ReturnType<typeof getConfig>;
}

export const CategoryContext = createContext<CategoryContextValue>({
  categoryId: DEFAULT_CATEGORY,
  setCategory: () => {},
  config: getConfig(DEFAULT_CATEGORY),
});

export function useCategoryContext() {
  return useContext(CategoryContext);
}

export function useCategory(initial: CategoryId = DEFAULT_CATEGORY) {
  const [categoryId, setCategoryId] = useState<CategoryId>(initial);

  const setCategory = useCallback((id: CategoryId) => {
    setCategoryId(id);
  }, []);

  const config = getConfig(categoryId);

  return { categoryId, setCategory, config };
}
