import { Link } from 'react-router-dom';
import { Calculator, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { toolRegistry } from '@/core/registry/toolRegistry';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-10 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          {/* Brand & Manifesto */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold tracking-tight">
              <div className="w-6 h-6 rounded-md bg-[#234968] text-white flex items-center justify-center">
                <Calculator className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span className="text-base">Calculando</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              {t('footer.manifesto')}
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400 dark:text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={1.5} />
              <span>{t('footer.privacy')}</span>
            </div>
          </div>

          {/* All Tools */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-3">
              {t('footer.tools')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400">
              {toolRegistry.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.slug}
                    className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                  >
                    {language === 'en' ? tool.defaultNameEn : tool.defaultNameEs}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & Resources */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-3">
              {t('footer.guides')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400">
              <li>
                <Link
                  to="/guias"
                  className="font-semibold text-[#234968] dark:text-[#5d95b3] hover:underline transition-colors"
                >
                  {language === 'en' ? 'View all guides' : 'Ver todas las guías'}
                </Link>
              </li>
              <li>
                <Link
                  to="/guias/renta-quinta-categoria-2026-uit-5500-sunat"
                  className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                >
                  {language === 'en' ? '5th Category Tax 2026 (UIT S/ 5,500)' : 'Renta de 5ta Categoría 2026 (UIT S/ 5,500)'}
                </Link>
              </li>
              <li>
                <Link
                  to="/guias/guia-cts-2026-peru-calculo-fechas-retiro"
                  className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                >
                  {language === 'en' ? 'CTS 2026 Calculation & Deadlines' : 'Guía CTS 2026: Cálculo y Fechas'}
                </Link>
              </li>
              <li>
                <Link
                  to="/guias/como-calcular-nota-final-redondeo-universidades-peru"
                  className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                >
                  {language === 'en' ? 'University Rounding Rules (Peru)' : 'Redondeo en Universidades del Perú'}
                </Link>
              </li>
              <li>
                <Link
                  to="/guias/tea-vs-tcea-prestamos-bancos-peru-sbs"
                  className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors"
                >
                  {language === 'en' ? 'TEA vs TCEA Explained (SBS)' : 'TEA vs TCEA en Bancos (SBS)'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Project & Legal Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-3">
              {t('footer.legal')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400">
              <li>
                <Link to="/sobre-nosotros" className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors">
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <Link to="/privacidad" className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors">
                  {t('footer.privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link to="/terminos-condiciones" className="hover:text-[#234968] dark:hover:text-[#5d95b3] transition-colors">
                  {t('footer.termsOfService')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-zinc-500">
          <div>
            © {new Date().getFullYear()} Calculando. {t('common.mitLicense')}.
          </div>
          <div>
            {t('common.madeWith')}
          </div>
        </div>
      </div>
    </footer>
  );
};
