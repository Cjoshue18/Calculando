import { CtsInput, CtsResult } from './types';

export const RMV_PERU_2026 = 1230; // Remuneración Mínima Vital vigente desde oct. 2026: S/ 1,230 (D.S. N.° 015-2026-TR)
export const DEFAULT_ASIGNACION_FAMILIAR = 123.00; // 10% RMV

export function calculateCts(input: CtsInput): CtsResult {
  const baseSalary = Math.max(0, input.baseSalary || 0);
  const familyAllowance = input.hasFamilyAllowance ? (input.familyAllowanceAmount ?? DEFAULT_ASIGNACION_FAMILIAR) : 0;
  
  // 1/6 de la última gratificación percibida
  // Si no se especifica pero gana sueldo fijo, se asume 1 sueldo bruto completo con asignación
  const gratification = input.lastGratification !== undefined 
    ? Math.max(0, input.lastGratification) 
    : (baseSalary + familyAllowance);

  const gratificationSixth = Math.round((gratification / 6) * 100) / 100;

  // Remuneración Computable (Art. 6 y 18 D.S. 001-97-TR)
  const computableRemuneration = Math.round((baseSalary + familyAllowance + gratificationSixth) * 100) / 100;

  const months = Math.min(6, Math.max(0, input.workedMonths ?? 6));
  const days = Math.min(29, Math.max(0, input.workedDays ?? 0));

  // Cálculo fraccionado semestral
  // Por mes completo: (RC / 12)
  // Por día: (RC / 360)
  const monthsAmount = Math.round(((computableRemuneration / 12) * months) * 100) / 100;
  const daysAmount = Math.round(((computableRemuneration / 360) * days) * 100) / 100;
  const totalSemesterCts = Math.round((monthsAmount + daysAmount) * 100) / 100;

  // Régimen ordinario de retiro (excedente de 4 sueldos brutos)
  const intangibleAmount = Math.round((4 * baseSalary) * 100) / 100;
  const totalInAccount = Math.max(0, (input.accumulatedAccountBalance || 0) + totalSemesterCts);
  const withdrawableExcess = Math.max(0, Math.round((totalInAccount - intangibleAmount) * 100) / 100);
  const freeWithdrawal100 = totalInAccount;

  // LaTeX Canonical
  const canonicalLatex = '\\text{RC} = S_{\\text{base}} + \\text{AF} + \\frac{1}{6}\\text{Grati}, \\qquad \\text{CTS} = \\left(\\frac{\\text{RC}}{12} \\times M\\right) + \\left(\\frac{\\text{RC}}{360} \\times D\\right)';

  // LaTeX Substitution
  const substitutionLatex = `\\text{RC} = ${baseSalary.toFixed(2)} + ${familyAllowance.toFixed(2)} + ${gratificationSixth.toFixed(2)} = \\mathbf{S/\\;${computableRemuneration.toFixed(2)}}, \\quad \\text{CTS Total} = \\mathbf{S/\\;${totalSemesterCts.toFixed(2)}}`;

  const formulaSteps = [
    {
      label: 'Sueldo Básico Mensual',
      value: `S/ ${baseSalary.toFixed(2)}`,
    },
    ...(familyAllowance > 0 ? [{
      label: 'Asignación Familiar (10% RMV)',
      value: `+ S/ ${familyAllowance.toFixed(2)}`,
    }] : []),
    {
      label: 'Sexto de Gratificación (1/6)',
      value: `+ S/ ${gratificationSixth.toFixed(2)}`,
    },
    {
      label: 'Remuneración Computable (RC)',
      value: `S/ ${computableRemuneration.toFixed(2)}`,
    },
    {
      label: `Fracción por ${months} Mes(es) (RC / 12 × ${months})`,
      value: `S/ ${monthsAmount.toFixed(2)}`,
    },
    ...(days > 0 ? [{
      label: `Fracción por ${days} Día(s) (RC / 360 × ${days})`,
      value: `S/ ${daysAmount.toFixed(2)}`,
    }] : []),
    {
      label: 'Depósito Semestral de CTS',
      value: `S/ ${totalSemesterCts.toFixed(2)}`,
    },
  ];

  return {
    baseSalary,
    familyAllowance,
    gratificationSixth,
    computableRemuneration,
    monthsAmount,
    daysAmount,
    totalSemesterCts,
    intangibleAmount,
    withdrawableExcess,
    freeWithdrawal100,
    canonicalLatex,
    substitutionLatex,
    formulaSteps,
  };
}

export function validateCtsInput(input: CtsInput): Record<string, string> | null {
  const errors: Record<string, string> = {};

  if (input.baseSalary < 0) {
    errors.baseSalary = 'El sueldo básico no puede ser negativo.';
  }

  if (input.workedMonths !== undefined && (input.workedMonths < 0 || input.workedMonths > 6)) {
    errors.workedMonths = 'Los meses computables en el semestre deben estar entre 0 y 6.';
  }

  if (input.workedDays !== undefined && (input.workedDays < 0 || input.workedDays > 29)) {
    errors.workedDays = 'Los días adicionales deben estar entre 0 y 29.';
  }

  return Object.keys(errors).length > 0 ? errors : null;
}
