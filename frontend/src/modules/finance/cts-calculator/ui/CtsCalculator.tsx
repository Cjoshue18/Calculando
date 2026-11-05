import React, { useState, useMemo, useEffect } from 'react';
import { 
  PiggyBank, 
  Copy, 
  RotateCcw, 
  Printer, 
  Share2, 
  CheckCircle2, 
  HelpCircle,
  Wallet
} from 'lucide-react';
import { CtsInput } from '../domain/types';
import { ctsService } from '../adapters/LocalCtsAdapter';
import { MathView } from '@/components/ui/MathView';
import { Toast } from '@/components/ui/Toast';
import { useCopyToClipboard } from '@/core/hooks/useCopyToClipboard';
import { useUrlStateSync } from '@/core/hooks/useUrlStateSync';
import { useLanguage } from '@/context/LanguageContext';

export const CtsCalculator: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [baseSalaryStr, setBaseSalaryStr] = useState<string>('2500');
  const [hasFamilyAllowance, setHasFamilyAllowance] = useState<boolean>(false);
  const [workedMonths, setWorkedMonths] = useState<number>(6);
  const [workedDays, setWorkedDays] = useState<number>(0);
  const [accountBalanceStr, setAccountBalanceStr] = useState<string>('0');

  const { copy, copied } = useCopyToClipboard();
  const { getInitialState, syncStateToUrl } = useUrlStateSync<{ s: string; fa: string; m: number; d: number; b: string }>();

  // Read initial URL state
  useEffect(() => {
    const initial = getInitialState();
    if (initial) {
      if (initial.s) setBaseSalaryStr(initial.s);
      if (initial.fa !== undefined) setHasFamilyAllowance(initial.fa === '1');
      if (initial.m !== undefined) setWorkedMonths(Number(initial.m));
      if (initial.d !== undefined) setWorkedDays(Number(initial.d));
      if (initial.b) setAccountBalanceStr(initial.b);
    }
  }, [getInitialState]);

  // Sync to URL
  useEffect(() => {
    syncStateToUrl({
      s: baseSalaryStr,
      fa: hasFamilyAllowance ? '1' : '0',
      m: workedMonths,
      d: workedDays,
      b: accountBalanceStr,
    });
  }, [baseSalaryStr, hasFamilyAllowance, workedMonths, workedDays, accountBalanceStr, syncStateToUrl]);

  const salaryNum = parseFloat(baseSalaryStr) || 0;
  const balanceNum = parseFloat(accountBalanceStr) || 0;

  const input: CtsInput = useMemo(() => ({
    baseSalary: salaryNum,
    hasFamilyAllowance,
    workedMonths,
    workedDays,
    accumulatedAccountBalance: balanceNum,
  }), [salaryNum, hasFamilyAllowance, workedMonths, workedDays, balanceNum]);

  const result = useMemo(() => ctsService.calculate(input), [input]);

  const handleCopySummary = async () => {
    const summaryText = [
      `Cálculo de CTS Semestral - Calculando.me`,
      `Sueldo Básico: S/ ${result.baseSalary.toFixed(2)}`,
      result.familyAllowance > 0 ? `Asignación Familiar: S/ ${result.familyAllowance.toFixed(2)}` : null,
      `Sexto de Gratificación (1/6): S/ ${result.gratificationSixth.toFixed(2)}`,
      `Remuneración Computable (RC): S/ ${result.computableRemuneration.toFixed(2)}`,
      `Tiempo Laborado: ${workedMonths} mes(es) y ${workedDays} día(s)`,
      `Monto Total de CTS a Depositar: S/ ${result.totalSemesterCts.toFixed(2)}`,
      `Intangible Ordinario (4 Sueldos): S/ ${result.intangibleAmount.toFixed(2)}`,
      `Excedente de Libre Retiro Ordinario: S/ ${result.withdrawableExcess.toFixed(2)}`,
      `Calculado en: https://calculando.me/calculadora-cts`,
    ].filter(Boolean).join('\n');

    await copy(summaryText);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Mi cálculo de CTS para sueldo de S/ ${salaryNum.toFixed(2)}: Depósito semestral de S/ ${result.totalSemesterCts.toFixed(2)} (RC: S/ ${result.computableRemuneration.toFixed(2)}). Calcúlalo gratis aquí: https://calculando.me/calculadora-cts`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setBaseSalaryStr('2500');
    setHasFamilyAllowance(false);
    setWorkedMonths(6);
    setWorkedDays(0);
    setAccountBalanceStr('0');
  };

  return (
    <div className="space-y-6">
      {/* Main Calculator Card */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 sm:p-7 shadow-xs">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#f0f6f9] dark:bg-[#13222d] text-[#234968] dark:text-[#5d95b3]">
              <PiggyBank className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {isEn ? 'Peru CTS Severance Pay Calculator' : 'Calculadora de CTS (Perú)'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                {isEn 
                  ? 'Calculate your semiannual severance deposit (May & November), computable remuneration, and withdrawal limits (D.S. 001-97-TR).' 
                  : 'Cálculo oficial de Compensación por Tiempo de Servicios (Mayo y Noviembre), remuneración computable y excedente disponible.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Imprimir cálculo"
              title="Imprimir cálculo"
              className="p-1.5 rounded-md border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleWhatsAppShare}
              aria-label="Compartir en WhatsApp"
              title="Compartir en WhatsApp"
              className="p-1.5 rounded-md border border-slate-200 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 dark:border-zinc-700 text-xs text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEn ? 'Reset' : 'Restablecer'}</span>
            </button>
          </div>
        </div>

        {/* Inputs & Instant Breakdown Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-2">
                {isEn ? 'Monthly Base Salary (S/)' : 'Sueldo Básico Mensual en Planilla (S/)'}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-mono font-bold text-sm">
                  S/
                </span>
                <input
                  type="number"
                  step="50"
                  min="0"
                  value={baseSalaryStr}
                  onChange={(e) => setBaseSalaryStr(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 rounded-lg text-lg font-mono font-bold text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#5d95b3] transition-all tabular-nums"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Quick Salary Chips */}
            <div className="flex flex-wrap gap-1.5">
              {[1025, 1500, 2500, 3500, 5000, 7500].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setBaseSalaryStr(val.toString())}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors cursor-pointer"
                >
                  S/ {val.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Family Allowance checkbox */}
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800 space-y-2">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasFamilyAllowance}
                  onChange={(e) => setHasFamilyAllowance(e.target.checked)}
                  className="w-4 h-4 rounded text-[#234968] focus:ring-[#5d95b3] cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
                  {isEn 
                    ? 'Receives Family Allowance (10% Minimum Wage = S/ 102.50)' 
                    : 'Percibe Asignación Familiar (10% de la RMV = S/ 102.50)'}
                </span>
              </label>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 pl-6 leading-relaxed">
                Aplica para trabajadores con hijos menores de edad o mayores cursando estudios superiores (Ley 25129). Se suma a la remuneración computable.
              </p>
            </div>

            {/* Time worked in semester */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1.5 flex items-center justify-between">
                  <span>Meses Laborados</span>
                  <span className="text-[11px] font-mono text-[#234968] dark:text-[#5d95b3] font-bold">{workedMonths} / 6</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={workedMonths}
                    onChange={(e) => setWorkedMonths(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-[#234968] dark:accent-[#5d95b3]"
                  />
                  <span className="font-mono text-sm font-bold w-6 text-center text-slate-900 dark:text-white">
                    {workedMonths}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1.5">
                  Días Adicionales (0 - 29)
                </label>
                <input
                  type="number"
                  min="0"
                  max="29"
                  value={workedDays}
                  onChange={(e) => setWorkedDays(Math.min(29, Math.max(0, Number(e.target.value))))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 rounded-lg text-xs font-mono font-medium text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#5d95b3]"
                />
              </div>
            </div>

            {/* Optional Account balance */}
            <div className="pt-2 border-t border-slate-100 dark:border-zinc-800">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1.5 flex items-center justify-between">
                <span>Saldo Acumulado en Cuenta CTS (Opcional)</span>
                <span className="text-[10px] text-slate-400">Para calcular libre retiro</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 font-mono text-xs">
                  S/
                </span>
                <input
                  type="number"
                  min="0"
                  value={accountBalanceStr}
                  onChange={(e) => setAccountBalanceStr(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#5d95b3]"
                />
              </div>
            </div>

            {/* Quick Notice */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 text-blue-800 dark:text-blue-300 text-xs">
              <HelpCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#234968] dark:text-[#5d95b3]" />
              <p className="leading-relaxed">
                <strong>Fechas de depósito:</strong> Los empleadores tienen plazo legal improrrogable hasta el <strong>15 de mayo</strong> (periodo nov-abr) y el <strong>15 de noviembre</strong> (periodo may-oct) para depositar en tu entidad financiera.
              </p>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-6 bg-slate-50 dark:bg-zinc-950/80 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-zinc-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {isEn ? 'CTS Semiannual Deposit' : 'Depósito Semestral de CTS'}
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#234968] dark:text-[#5d95b3] hover:underline cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? (isEn ? 'Copied!' : '¡Copiado!') : (isEn ? 'Copy' : 'Copiar Resumen')}</span>
              </button>
            </div>

            {/* Main Result Hero */}
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Monto a Depositar en el Semestre
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono font-black text-2xl sm:text-3xl text-[#1c384a] dark:text-[#5d95b3] tabular-nums">
                    S/ {result.totalSemesterCts.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {workedMonths}m {workedDays > 0 ? `${workedDays}d` : ''}
                </span>
              </div>
            </div>

            {/* Breakdown Items */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                <span className="text-slate-600 dark:text-zinc-400">Sueldo Básico Mensual:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  S/ {result.baseSalary.toFixed(2)}
                </span>
              </div>

              {result.familyAllowance > 0 && (
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                  <span className="text-slate-600 dark:text-zinc-400">Asignación Familiar (10% RMV):</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                    + S/ {result.familyAllowance.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                <span className="text-slate-600 dark:text-zinc-400">Sexto de Gratificación (1/6):</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  + S/ {result.gratificationSixth.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#f0f6f9] dark:bg-[#13222d] border border-[#b7d2e0] dark:border-[#254157]">
                <span className="font-bold text-slate-900 dark:text-white">Remuneración Computable (RC):</span>
                <span className="font-mono font-bold text-[#1c384a] dark:text-[#5d95b3] text-sm tabular-nums">
                  S/ {result.computableRemuneration.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Availability / Withdrawal Card */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300">
                <Wallet className="w-4 h-4 text-[#234968] dark:text-[#5d95b3]" />
                <span>Disponibilidad y Retiro de CTS</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block">Intangible (4 Sueldos)</span>
                  <span className="font-mono font-bold text-slate-700 dark:text-zinc-300 text-xs tabular-nums">
                    S/ {result.intangibleAmount.toFixed(2)}
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="text-[10px] uppercase font-semibold text-emerald-800 dark:text-emerald-400 block">Excedente Libre</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 text-xs tabular-nums">
                    S/ {result.withdrawableExcess.toFixed(2)}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                Régimen regular: Puedes retirar el 100% del dinero que exceda el equivalente a 4 sueldos brutos intangibles.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KaTeX Mathematical Proof Section */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5d95b3]">
            Transparencia Matemática y Legal
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            📐 Formulación Oficial del D.S. N° 001-97-TR (Ley de CTS)
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            Fórmula de cálculo para la Remuneración Computable y la fracción de depósito semestral:
          </p>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2">
            Fórmula Formal de CTS
          </div>
          <MathView
            math={result.canonicalLatex}
            className="text-[#234968] dark:text-[#5d95b3] text-lg font-semibold py-1 overflow-x-auto"
          />
        </div>

        <div className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#234968] dark:text-[#5d95b3] mb-2">
            Sustitución con tus Valores
          </div>
          <MathView
            math={result.substitutionLatex}
            className="text-[#234968] dark:text-[#5d95b3] text-base font-bold py-1 overflow-x-auto"
          />
        </div>
      </div>

      <Toast message={isEn ? 'Summary copied to clipboard' : '¡Resumen copiado al portapapeles!'} isVisible={copied} />
    </div>
  );
};
