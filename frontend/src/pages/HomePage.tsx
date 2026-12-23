import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  BookOpen,
  Clock,
  GraduationCap,
  Briefcase,
  Landmark,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { toolRegistry, ToolCategory } from '@/core/registry/toolRegistry';
import { guidesRegistry, GUIDE_CATEGORY_LABELS } from '@/data/guides';
import { useLanguage } from '@/context/LanguageContext';
import { FloatingMathSymbols } from '@/components/home/FloatingMathSymbols';
import { AnimatedCatalogBand } from '@/components/home/AnimatedCatalogBand';
import { SEOHead } from '@/components/seo/SEOHead';

const homeFaqsEs = [
  {
    question: '¿Las calculadoras de Calculando están actualizadas a la normativa peruana 2026?',
    answer: 'Sí. Las herramientas laborales y tributarias incorporan la UIT 2026 de S/ 5,500 (D.S. N.° 301-2025-EF) y la Remuneración Mínima Vital de S/ 1,230 vigente desde octubre de 2026 (D.S. N.° 015-2026-TR), con asignación familiar de S/ 123.00.',
  },
  {
    question: '¿Qué sucede con los datos que ingreso en cada calculadora?',
    answer: 'Todos los cálculos se ejecutan localmente en la memoria de tu navegador con JavaScript. Ninguna nota, sueldo, factura ni simulación de préstamo se envía a bases de datos externas.',
  },
  {
    question: '¿Puedo verificar cómo se obtiene cada resultado matemático?',
    answer: 'Sí. Cada calculadora incluye la ecuación formal renderizada con KaTeX, la sustitución con tus propios valores y el enlace a una guía editorial detallada con ejemplos resueltos y normativa de referencia.',
  },
  {
    question: '¿El uso de las herramientas y guías tiene algún costo o requiere registro?',
    answer: 'No. Todas las calculadoras y guías de Calculando son de acceso libre y gratuito, sin creación de cuentas ni suscripciones.',
  },
];

const homeFaqsEn = [
  {
    question: 'Are Calculando tools updated to 2026 Peruvian regulations?',
    answer: 'Yes. Tax and labor tools incorporate the official 2026 UIT of S/ 5,500 (D.S. N. 301-2025-EF) and the S/ 1,230 Minimum Wage effective October 2026 (D.S. N. 015-2026-TR), including the S/ 123.00 family allowance.',
  },
  {
    question: 'What happens to the numbers I enter in each calculator?',
    answer: 'Every calculation runs locally inside your browser memory using JavaScript. No grades, salaries, invoices, or loan figures are sent to external databases.',
  },
  {
    question: 'Can I verify how each formula produces the result?',
    answer: 'Yes. Each tool displays the canonical equation in KaTeX, the substitution with your values, and links directly to an in-depth guide with worked examples.',
  },
  {
    question: 'Is there any cost or account registration required?',
    answer: 'No. All calculators and editorial guides are completely free and open to use without sign-ups or subscriptions.',
  },
];

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = toolRegistry.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const name = isEn ? tool.defaultNameEn : tool.defaultNameEs;
    const description = isEn ? tool.defaultDescriptionEn : tool.defaultDescriptionEs;
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const categories: { id: ToolCategory; label: string }[] = [
    { id: 'all', label: t('common.categories.all') },
    { id: 'academic', label: t('common.categories.academic') },
    { id: 'finance', label: t('common.categories.finance') },
    { id: 'time', label: t('common.categories.time') },
  ];

  const featuredGuides = guidesRegistry.slice(0, 6);
  const homeFaqs = isEn ? homeFaqsEn : homeFaqsEs;

  return (
    <div className="flex-1 flex flex-col">
      <SEOHead
        title="Calculando - Cálculos rápidos. Sin rodeos."
        description="Suite web de herramientas de cálculo académico, financiero y laboral para Perú (2026). Procesamiento local en tu navegador, fórmulas verificables y guías prácticas."
        canonicalPath="/"
        schemaType="SoftwareApplication"
        faqs={homeFaqs}
      />

      {/* 1. HERO SECTION */}
      <section className="relative pt-10 sm:pt-16 pb-12 sm:pb-16 overflow-hidden">
        <FloatingMathSymbols />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234968] dark:bg-[#5d95b3] text-white dark:text-zinc-950 text-xs font-semibold tracking-tight shadow-xs mb-5 animate-in fade-in slide-in-from-top-2 duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5d95b3] dark:bg-zinc-950 animate-pulse" />
            <span>{t('home.eyebrow')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-[-0.045em] leading-[1.08] text-balance">
            {t('home.headline1')}
            <br className="hidden sm:inline" />
            <span className="text-[#5d95b3]"> {t('home.headline2')}</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-400 tracking-[-0.02em] max-w-2xl mx-auto leading-relaxed text-balance">
            {t('home.subcopy')}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/calculadora-nota-final"
              className="px-6 py-3 bg-[#234968] hover:bg-[#1a374e] text-white rounded-md text-sm font-bold tracking-tight shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <span>{t('home.ctaCalculate')}</span>
              <ArrowRight className="w-4 h-4 text-[#5d95b3]" strokeWidth={1.5} />
            </Link>
            <Link
              to="/guias"
              className="px-5 py-3 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-800 rounded-md text-sm font-medium tracking-tight transition-colors inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#5d95b3]" strokeWidth={1.5} />
              <span>{isEn ? 'Explore practical guides' : 'Explorar guías prácticas'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED CATALOG BAND */}
      <section id="catalogo" className="relative w-full">
        <div className="relative w-full py-12 sm:py-16 bg-[#1c384a] dark:bg-[#13222d] border-y border-[#234968] overflow-hidden shadow-inner flex flex-col items-center justify-center">
          <AnimatedCatalogBand />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c384a]/75 via-[#234968]/60 to-[#5d95b3]/70 mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl w-full mx-auto px-4 sm:px-6 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('home.catalogTitle')}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200">
              {t('home.catalogSub')}
            </p>

            <div className="mt-6 max-w-lg mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" strokeWidth={1.5} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('common.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-md text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#5d95b3] shadow-lg transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-white text-[#1c384a] shadow-md'
                      : 'bg-black/30 hover:bg-black/45 text-white/90 border border-white/15'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. TOOL CATALOG GRID */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => {
              const Icon = tool.icon;
              const name = isEn ? tool.defaultNameEn : tool.defaultNameEs;
              const description = isEn ? tool.defaultDescriptionEn : tool.defaultDescriptionEs;
              const badge = isEn ? tool.badgeEn || tool.badge : tool.badge;

              return (
                <Link
                  key={tool.id}
                  to={tool.slug}
                  className="group p-5 bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 rounded-lg hover:border-[#5d95b3] dark:hover:border-[#5d95b3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3] group-hover:bg-[#234968] group-hover:text-white dark:group-hover:bg-[#5d95b3] dark:group-hover:text-zinc-950 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      {badge && (
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-400 font-semibold">
                          {badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#234968] dark:group-hover:text-[#5d95b3] transition-colors">
                      {name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-[#234968] dark:text-[#5d95b3]">
                    <span>{t('common.openCalculator')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. USER-CENTRIC PILLARS */}
      <section className="border-t border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3] flex items-center justify-center shrink-0 mt-0.5">
                <Zap className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t('home.feature1Title')}
                </h4>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  {t('home.feature1Desc')}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t('home.feature2Title')}
                </h4>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  {t('home.feature2Desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHICH TOOL TO CHOOSE BY PROFILE */}
      <section className="border-t border-slate-200 dark:border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isEn ? 'Which tool fits your need?' : '¿Qué herramienta elegir según tu necesidad?'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              {isEn
                ? 'Quick access to calculators and official 2026 rules organized by user profile.'
                : 'Acceso directo a nuestras calculadoras y fórmulas oficiales 2026 organizadas por perfil.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-[#234968] dark:text-[#5d95b3]">
                <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isEn ? 'University Students' : 'Estudiantes universitarios'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? 'Project your final exam score on the 0-20 scale, track credit-weighted GPA (PPS/PPA), and convert grades to 4.0 US GPA or ECTS for international scholarships.'
                  : 'Calcula cuánto necesitas en el examen final en escala vigesimal (0-20), obtén tu PPS/PPA ponderado por créditos y homologa tus notas a GPA 4.0 o ECTS para becas.'}
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs font-semibold text-[#234968] dark:text-[#5d95b3]">
                <Link to="/calculadora-nota-final" className="hover:underline">Calculadora de Nota Final</Link>
                <Link to="/promedio-ponderado-acumulado" className="hover:underline">Promedio Ponderado por Créditos</Link>
                <Link to="/conversor-notas-gpa-vigesimal" className="hover:underline">Conversor Vigesimal a GPA y ECTS</Link>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-[#234968] dark:text-[#5d95b3]">
                <Briefcase className="w-5 h-5" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isEn ? 'Salaried Employees' : 'Trabajadores en planilla'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? 'Estimate monthly 5th category payroll tax withholding (2026 UIT S/ 5,500), May/November CTS deposits (RMV S/ 1,230), and overtime or shift hours.'
                  : 'Estima tu retención mensual de Renta de 5ta Categoría (UIT 2026 de S/ 5,500), tu depósito semestral de CTS (RMV S/ 1,230) y horas decimales de tu jornada.'}
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs font-semibold text-[#234968] dark:text-[#5d95b3]">
                <Link to="/calculadora-renta-quinta-categoria" className="hover:underline">Calculadora de Renta de 5ta Categoría</Link>
                <Link to="/calculadora-cts" className="hover:underline">Calculadora de CTS</Link>
                <Link to="/sumador-horas-minutos" className="hover:underline">Sumador y Restador de Horas</Link>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-[#234968] dark:text-[#5d95b3]">
                <Landmark className="w-5 h-5" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isEn ? 'Business & Personal Finance' : 'Emprendedores y finanzas'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? 'Extract 18% IGV correctly from gross invoices, compute Banco de la Nación SPOT detractions, and compare bank loans with exact TEA to TEM conversions.'
                  : 'Desglosa correctamente el IGV (18%) desde el total facturado, calcula detracciones SPOT de SUNAT y evalúa préstamos bancarios comparando TEA, TEM y TCEA real.'}
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs font-semibold text-[#234968] dark:text-[#5d95b3]">
                <Link to="/calculadora-igv-detracciones" className="hover:underline">Calculadora de IGV y Detracciones</Link>
                <Link to="/calculadora-tea-tcea" className="hover:underline">Calculadora TEA / TCEA</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED EDITORIAL GUIDES */}
      <section className="border-t border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#234968] dark:text-[#5d95b3] mb-1.5">
                <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{isEn ? 'Editorial Resource Center' : 'Centro de Guías'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {isEn ? 'Featured Practical Guides' : 'Guías Prácticas Destacadas'}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                {isEn
                  ? 'Clear step-by-step explanations with 2026 Peruvian tax, labor, and university standards.'
                  : 'Explicaciones claras con tablas, ejemplos resueltos y normativa peruana vigente en 2026.'}
              </p>
            </div>
            <Link
              to="/guias"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#234968] dark:text-[#5d95b3] hover:underline shrink-0"
            >
              <span>{isEn ? 'View all guides' : 'Ver todas las guías'}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guias/${guide.slug}`}
                className="p-5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg hover:border-[#5d95b3] dark:hover:border-[#5d95b3] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3]">
                      {isEn
                        ? GUIDE_CATEGORY_LABELS[guide.category].en
                        : GUIDE_CATEGORY_LABELS[guide.category].es}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-zinc-400 tabular-nums">
                      <Clock className="w-3 h-3" strokeWidth={1.5} />
                      <span>{guide.readingTimeMinutes} min</span>
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                    {guide.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800 text-xs font-semibold text-[#234968] dark:text-[#5d95b3] inline-flex items-center gap-1">
                  <span>{isEn ? 'Read guide' : 'Leer guía'}</span>
                  <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMPACT HOME FAQ */}
      <section className="border-t border-slate-200 dark:border-zinc-800 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 rounded-md bg-slate-100 dark:bg-zinc-800 text-[#234968] dark:text-[#5d95b3]">
                <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {isEn ? 'Frequently Asked Questions' : 'Preguntas frecuentes sobre Calculando'}
              </h2>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-zinc-800">
              {homeFaqs.map((faq, idx) => (
                <details key={idx} open={idx === 0} className="group py-3.5">
                  <summary className="list-none w-full flex items-center justify-between text-left gap-4 font-semibold text-xs sm:text-sm text-slate-800 dark:text-zinc-200 hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors cursor-pointer [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      strokeWidth={1.5}
                      className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#234968] dark:group-open:text-[#5d95b3]"
                    />
                  </summary>
                  <div className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed pl-1 pr-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
