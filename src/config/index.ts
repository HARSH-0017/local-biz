import type { CategoryId, CategoryConfig } from '@/types';
import { clinicConfig } from './clinic';
import { coachingConfig } from './coaching';
import { salonConfig } from './salon';

export { clinicConfig, coachingConfig, salonConfig };

export const allConfigs: Record<CategoryId, CategoryConfig> = {
  clinic: clinicConfig,
  coaching: coachingConfig,
  salon: salonConfig,
};

export const categoryList: { id: CategoryId; name: string; emoji: string }[] = [
  { id: 'clinic', name: 'Clinic / Dental / Physio', emoji: '🏥' },
  { id: 'coaching', name: 'Coaching / IELTS / Skill', emoji: '🎓' },
  { id: 'salon', name: 'Salon / Spa / Bridal', emoji: '💄' },
];

export function getConfig(id: CategoryId): CategoryConfig {
  return allConfigs[id];
}

export const DEFAULT_CATEGORY: CategoryId = 'clinic';
