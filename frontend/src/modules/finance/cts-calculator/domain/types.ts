export type CtsPeriod = 'mayo' | 'noviembre';

export interface CtsInput {
  baseSalary: number; // Sueldo básico mensual (S/)
  hasFamilyAllowance?: boolean; // ¿Percibe asignación familiar? (10% RMV = S/ 123.00)
  familyAllowanceAmount?: number; // Monto asignación familiar (default 123.00)
  lastGratification?: number; // Monto de la última gratificación recibida
  workedMonths?: number; // Meses completos trabajados en el semestre (0 a 6)
  workedDays?: number; // Días adicionales trabajados (0 a 29)
  accumulatedAccountBalance?: number; // Saldo total histórico acumulado en cuenta CTS
}

export interface CtsResult {
  baseSalary: number;
  familyAllowance: number;
  gratificationSixth: number;
  computableRemuneration: number; // Remuneración computable total
  monthsAmount: number; // Monto por meses completos
  daysAmount: number; // Monto por días
  totalSemesterCts: number; // CTS total a depositar en el semestre
  intangibleAmount: number; // 4 sueldos intangibles (régimen ordinario)
  withdrawableExcess: number; // Excedente de libre retiro (régimen ordinario)
  freeWithdrawal100: number; // Retiro total bajo ley extraordinaria
  canonicalLatex: string;
  substitutionLatex: string;
  formulaSteps: { label: string; value: string }[];
}
