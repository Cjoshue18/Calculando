import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Clock,
  Calendar,
  BookOpen,
  Calculator,
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Info,
} from 'lucide-react';
import { getGuideBySlug, getRelatedGuides, GUIDE_CATEGORY_LABELS } from '@/data/guides';
import { SEOHead } from '@/components/seo/SEOHead';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedGuides = getRelatedGuides(guide.slug, guide.category, 2);

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SEOHead
        title={guide.seoTitle}
        description={guide.description}
        canonicalPath={`/guias/${guide.slug}`}
        schemaType="Article"
        datePublished={guide.publishedAt}
        dateModified={guide.updatedAt}
        faqs={guide.faqs}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
          <li>
            <Link to="/" className="flex items-center hover:text-slate-900 dark:hover:text-white transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
              <span>Inicio</span>
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3 h-3 text-slate-400" strokeWidth={1.5} />
          </li>
          <li>
            <Link to="/guias" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Guías
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3 h-3 text-slate-400" strokeWidth={1.5} />
          </li>
          <li className="font-semibold text-[#234968] dark:text-[#5d95b3] truncate max-w-[260px] sm:max-w-md" aria-current="page">
            {guide.title}
          </li>
        </ol>
      </nav>

      <article className="space-y-8">
        {/* Article Header */}
        <header className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-2.5 py-0.5 rounded-md font-mono font-semibold bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3]">
              {GUIDE_CATEGORY_LABELS[guide.category].es}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-zinc-400 font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{guide.readingTimeMinutes} min de lectura</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-zinc-400 font-mono tabular-nums">
              <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Actualizado: {guide.updatedAt}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            {guide.summary}
          </p>

          {/* Companion Calculator CTA */}
          <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
              <Calculator className="w-4 h-4 text-[#5d95b3] shrink-0" strokeWidth={1.5} />
              <span>¿Prefieres calcular tu caso exacto al instante?</span>
            </div>
            <Link
              to={guide.relatedToolSlug}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#234968] hover:bg-[#1c384a] text-white text-xs font-semibold rounded-md transition-colors"
            >
              <span>Abrir {guide.relatedToolName}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </header>

        {/* Table of Contents */}
        <nav aria-label="Tabla de contenido" className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#5d95b3]" strokeWidth={1.5} />
            <span>Contenido de esta guía</span>
          </div>
          <ol className="space-y-1.5 text-xs sm:text-sm">
            {guide.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-[#234968] dark:text-[#5d95b3] hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#preguntas-frecuentes" className="text-[#234968] dark:text-[#5d95b3] hover:underline">
                Preguntas frecuentes
              </a>
            </li>
          </ol>
        </nav>

        {/* Article Sections */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 sm:p-8 shadow-xs space-y-10">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-[15px] text-slate-700 dark:text-zinc-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto pt-1">
                  <table className="w-full text-xs sm:text-sm border-collapse border border-slate-200 dark:border-zinc-800 rounded-lg">
                    {section.table.caption && (
                      <caption className="text-left text-xs font-mono text-slate-500 dark:text-zinc-400 mb-2">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead className="bg-slate-50 dark:bg-zinc-950">
                      <tr>
                        {section.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="py-2.5 px-3 text-left font-semibold text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-800"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="odd:bg-white even:bg-slate-50/60 dark:odd:bg-zinc-900 dark:even:bg-zinc-950/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 ${
                                cIdx > 0 && /[\d%]|S\//.test(cell) ? 'font-mono tabular-nums' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.callout && (
                <div className="p-4 rounded-lg bg-[#f0f6f9] dark:bg-[#13222d] border border-[#b7d2e0] dark:border-[#254157] flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#234968] dark:text-[#5d95b3] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div className="text-xs sm:text-sm text-[#1c384a] dark:text-[#d1e5f0] leading-relaxed">
                    <span className="font-bold">{section.callout.title}: </span>
                    <span>{section.callout.text}</span>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQs Section (always in DOM with native details/summary) */}
        <section id="preguntas-frecuentes" className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 sm:p-8 shadow-xs scroll-mt-24">
          <div className="flex items-center gap-2 mb-5">
            <div className="p-2 rounded-md bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3]">
              <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-zinc-800">
            {guide.faqs.map((faq, idx) => (
              <details key={idx} open={idx === 0} className="group py-3.5">
                <summary className="list-none w-full flex items-center justify-between text-left gap-4 font-semibold text-xs sm:text-sm text-slate-800 dark:text-zinc-200 hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors cursor-pointer [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    strokeWidth={1.5}
                    className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#234968] dark:group-open:text-[#5d95b3]"
                  />
                </summary>
                <div className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed pl-1 pr-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA & Related Guides */}
        <section className="space-y-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Pon en práctica lo aprendido con tu propio caso
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                Todos los cálculos se ejecutan en tu navegador sin registro ni envío de tus datos.
              </p>
            </div>
            <Link
              to={guide.relatedToolSlug}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#234968] hover:bg-[#1c384a] text-white text-xs font-semibold rounded-md transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Ir a {guide.relatedToolName}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                to={`/guias/${rel.slug}`}
                className="p-5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg hover:border-[#5d95b3] transition-colors space-y-1.5"
              >
                <span className="text-[11px] font-mono font-semibold text-[#234968] dark:text-[#5d95b3]">
                  {GUIDE_CATEGORY_LABELS[rel.category].es} - {rel.readingTimeMinutes} min
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {rel.title}
                </h4>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
};

export default GuideDetailPage;
