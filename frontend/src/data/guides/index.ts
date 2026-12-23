import academicGuidesData from './academic.json';
import financeGuidesData from './finance.json';
import timeGuidesData from './time.json';
import { GuideArticle, GuideCategory } from './types';

export type { GuideArticle, GuideCategory, GuideSection, GuideTable } from './types';

const academicGuides = academicGuidesData as GuideArticle[];
const financeGuides = financeGuidesData as GuideArticle[];
const timeGuides = timeGuidesData as GuideArticle[];

export const guidesRegistry: GuideArticle[] = [
  ...financeGuides,
  ...academicGuides,
  ...timeGuides,
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guidesRegistry.find((guide) => guide.slug === slug);
}

export function getRelatedGuides(currentSlug: string, category: GuideCategory, limit = 2): GuideArticle[] {
  const sameCategory = guidesRegistry.filter((g) => g.slug !== currentSlug && g.category === category);
  const others = guidesRegistry.filter((g) => g.slug !== currentSlug && g.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}

export const GUIDE_CATEGORY_LABELS: Record<GuideCategory | 'all', { es: string; en: string }> = {
  all: { es: 'Todas', en: 'All' },
  academic: { es: 'Académico', en: 'Academic' },
  finance: { es: 'Finanzas & Laboral', en: 'Finance & Labor' },
  time: { es: 'Tiempo & Jornada', en: 'Time & Shifts' },
};
