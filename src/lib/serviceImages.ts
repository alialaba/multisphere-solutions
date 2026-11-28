import { photos, type Photo } from '@/assets/images';
import type { ServiceSlug } from '@/config/site';

/** Photo used for each service area (cards, showcase, detail pages). */
export const serviceImage: Record<ServiceSlug, Photo> = {
  'educational-consultancy': photos.serviceEducation,
  'research-data-policy': photos.serviceResearch,
  'training-human-capital': photos.serviceTraining,
  'hr-organisational-development': photos.serviceHr,
  'digital-marketing-communication': photos.serviceDigital,
};
