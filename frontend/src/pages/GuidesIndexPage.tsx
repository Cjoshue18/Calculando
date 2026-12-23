import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Calculator } from 'lucide-react';
import { guidesRegistry, GUIDE_CATEGORY_LABELS, GuideCategory } from '@/data/guides';
import { SEOHead } from '@/components/seo/SEOHead';
import { useLanguage } from '@/context/LanguageContext';

export const GuidesIndexPage: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory | 'all'>('all');

  const categories: (GuideCategory | 'all')[] = ['all', 'finance', 'academic', 'time'];

  const filteredGuides = guidesRegistry.filter(
    (guide) => selectedCategory === 'all' || guide.category === selectedCategory
  );

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SEOHead
        title="Guías Prácticas de Finanzas, Impuestos y Universidad (Perú) - Calculando"
        description="Guías paso a paso con normativa peruana vigente 2026 (UIT S/ 5,500, RMV S/ 1,230), ejemplos reales y tablas comparativas para acompañar cada calculadora."
        canonicalPath="/guias"
        schemaType="WebPage"
      />

      {/* Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{isEn ? 'Editorial Resource Center' : 'Centro de Guías Prácticas'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isEn
            ? 'Practical Guides on Finance, Taxes & University in Peru'
            : 'Guías Prácticas de Finanzas, Impuestos y Universidad en el Perú'}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          {isEn
            ? 'In-depth explanations backed by 2026 official standards (UIT S/ 5,500, RMV S/ 1,230, Law 30220), real worked examples, and direct links to our interactive calculators.'
            : 'Explicaciones completas respaldadas por normativa vigente 2026 (UIT S/ 5,500, RMV S/ 1,230, Ley Universitaria N.° 30220), tablas comparativas, casos resueltos y acceso directo a cada calculadora.'}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 dark:border-zinc-800 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#234968] text-white'
                : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-[#5d95b3]'
            }`}
          >
            {isEn ? GUIDE_CATEGORY_LABELS[cat].en : GUIDE_CATEGORY_LABELS[cat].es}
          </button>
        ))}
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGuides.map((guide) => {
          const catLabel = isEn
            ? GUIDE_CATEGORY_LABELS[guide.category].en
            : GUIDE_CATEGORY_LABELS[guide.category].es;

          return (
            <article
              key={guide.slug}
              className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 shadow-xs hover:border-[#5d95b3] dark:hover:border-[#5d95b3] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3]">
                    {catLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{guide.readingTimeMinutes} min</span>
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                  <Link
                    to={`/guias/${guide.slug}`}
                    className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                  >
                    {guide.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/guias/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#234968] dark:text-[#5d95b3] hover:underline"
                >
                  <span>{isEn ? 'Read full guide' : 'Leer guía completa'}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>

                <Link
                  to={guide.relatedToolSlug}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-[11px] font-medium text-slate-700 dark:text-zinc-300 hover:border-[#5d95b3] transition-colors"
                >
                  <Calculator className="w-3 h-3 text-[#5d95b3]" strokeWidth={1.5} />
                  <span>{guide.relatedToolName}</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};

export default GuidesIndexPage;
