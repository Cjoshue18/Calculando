export type GuideCategory = 'academic' | 'finance' | 'time';

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
  callout?: {
    title: string;
    text: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: GuideCategory;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  relatedToolSlug: string;
  relatedToolName: string;
  summary: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}
