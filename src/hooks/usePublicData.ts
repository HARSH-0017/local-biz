'use client';

import { useEffect, useState } from 'react';
import { allGallery, allServices, allTeam, allTestimonials } from '@/data';
import { listGalleryItems, listServices, listTeamMembers, listTestimonials } from '@/lib/api';
import type { CategoryId, GalleryItem, Service, TeamMember, Testimonial } from '@/types';
import { useCategoryContext } from '@/hooks/useCategory';

type CategoryCollections<T> = Record<CategoryId, T[]>;

const loadServices = (categoryId: CategoryId) => listServices(categoryId);
const loadTeamMembers = (categoryId: CategoryId) => listTeamMembers(categoryId);
const loadVerifiedTestimonials = (categoryId: CategoryId) => listTestimonials(categoryId, true);
const loadGalleryItems = (categoryId: CategoryId) => listGalleryItems(categoryId);

function useCategoryCollection<T>(
  loadItems: (categoryId: CategoryId) => Promise<T[]>,
  fallbackItems: CategoryCollections<T>,
) {
  const { categoryId } = useCategoryContext();
  const [items, setItems] = useState<T[]>(fallbackItems[categoryId]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);

    loadItems(categoryId)
      .then((nextItems) => {
        if (active) {
          setItems(nextItems);
        }
      })
      .catch(() => {
        if (active) {
          setItems(fallbackItems[categoryId]);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [categoryId, fallbackItems, loadItems]);

  return { items, loading };
}

export function useServicesData() {
  return useCategoryCollection<Service>(loadServices, allServices);
}

export function useTeamData() {
  return useCategoryCollection<TeamMember>(loadTeamMembers, allTeam);
}

export function useTestimonialsData() {
  return useCategoryCollection<Testimonial>(loadVerifiedTestimonials, allTestimonials);
}

export function useGalleryData() {
  return useCategoryCollection<GalleryItem>(loadGalleryItems, allGallery);
}
