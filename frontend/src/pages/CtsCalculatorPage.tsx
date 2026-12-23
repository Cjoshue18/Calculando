import React from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { CtsCalculator } from '@/modules/finance/cts-calculator/ui/CtsCalculator';
import { ToolEducationalSection } from '@/components/ui/ToolEducationalSection';
import { FAQItem } from '@/components/seo/SEOHead';
import { useLanguage } from '@/context/LanguageContext';

const ctsFaqsEs: FAQItem[] = [
  {
    question: '¿Cuándo se deposita la CTS en el Perú?',
    answer: 'La Compensación por Tiempo de Servicios (CTS) se deposita dos veces al año de forma obligatoria en la entidad bancaria elegida por el trabajador: hasta el 15 de mayo (por el periodo laborado del 1 de noviembre al 30 de abril) y hasta el 15 de noviembre (por el periodo laborado del 1 de mayo al 31 de octubre).',
  },
  {
    question: '¿Qué conceptos integran la Remuneración Computable (RC) de la CTS?',
    answer: 'Conforme al Art. 6 del D.S. 001-97-TR, la remuneración computable se compone del sueldo básico mensual, la asignación familiar (S/ 123.00 desde octubre de 2026 con RMV de S/ 1,230) y un sexto (1/6) de la última gratificación ordinaria percibida en julio o diciembre. Si el trabajador percibe comisiones u horas extras regulares (al menos 3 meses en el semestre), se incorpora su promedio.',
  },
  {
    question: '¿Cómo se calcula la CTS si trabajé menos de 6 meses?',
    answer: 'Si no laboraste el semestre completo pero cuentas con al menos un mes completo de servicios, la CTS se calcula de forma proporcional: cada mes completo equivale a un doceavo (RC / 12) y cada día adicional equivale a un treintavo de ese doceavo (RC / 360). Quienes tienen menos de un mes de servicios al cierre del periodo no perciben depósito semestral; sus días se computan para el siguiente periodo.',
  },
  {
    question: '¿Cuánto dinero puedo retirar de mi cuenta CTS?',
    answer: 'En el régimen regular (D.S. 008-2011-TR), el trabajador puede disponer del 100% del dinero que exceda a cuatro sueldos brutos intangibles. Asimismo, bajo normas extraordinarias de libre disponibilidad (como la Ley 32027), se autoriza el retiro de hasta el 100% de los fondos acumulados hasta el 31 de diciembre.',
  },
  {
    question: '¿Los trabajadores de pequeña o microempresa tienen derecho a CTS?',
    answer: 'En el régimen laboral especial de la Microempresa (acreditadas en el REMYPE), los trabajadores no perciben CTS. En el régimen de la Pequeña Empresa, los trabajadores perciben CTS calculada a razón del 50% del régimen común (equivalente a 15 remuneraciones diarias por año de servicio).',
  },
];

const ctsFaqsEn: FAQItem[] = [
  {
    question: 'When is CTS deposited in Peru?',
    answer: 'Peruvian severance pay (CTS) is deposited twice annually into the employees designated bank: on May 15th (for the November-April period) and on November 15th (for the May-October period).',
  },
  {
    question: 'What is the Computable Remuneration for Peruvian CTS?',
    answer: 'Under D.S. 001-97-TR, computable remuneration includes the base monthly salary, family allowance, and one-sixth (1/6) of the most recent legal gratification bonus.',
  },
  {
    question: 'What are the CTS withdrawal rules?',
    answer: 'Under regular Peruvian labor law, employees may withdraw any amount exceeding 4 gross monthly salaries. Extraordinary relief laws periodically allow up to 100% withdrawals.',
  },
];

export const CtsCalculatorPage: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const faqs = isEn ? ctsFaqsEn : ctsFaqsEs;

  return (
    <ToolLayout
      category={isEn ? 'Finance & Labor' : 'Finanzas & Laboral'}
      toolName={isEn ? 'CTS Severance Pay Calculator' : 'Calculadora de CTS'}
      seoTitle={isEn ? 'Peru CTS Severance Pay Calculator (May & Nov) - Calculando' : 'Calculadora de CTS Mayo y Noviembre (Perú) - Calculando'}
      seoDescription={isEn ? 'Calculate your Peruvian CTS severance deposit for May and November, computable remuneration, family allowance, and 4-salary withdrawal limits (D.S. 001-97-TR).' : 'Calcula el depósito de CTS de mayo y noviembre en Perú. Desglose de remuneración computable, sexto de gratificación, asignación familiar y libre disponibilidad de fondos (D.S. 001-97-TR).'}
      canonicalPath="/calculadora-cts"
      faqs={faqs}
    >
      <CtsCalculator />

      <ToolEducationalSection
        badge={isEn ? 'Labor Law & D.S. 001-97-TR' : 'Legislación Laboral y D.S. 001-97-TR'}
        title={isEn ? 'How Peru CTS Severance Pay Is Calculated' : 'Cómo se calcula la Compensación por Tiempo de Servicios (CTS) en el Perú'}
        subtitle={isEn ? 'Official formulas for computable salary, semiannual fractioning, and withdrawal thresholds.' : 'Guía práctica para entender la remuneración computable, sexto de gratificación y depósito semestral en el banco.'}
        regulatoryFramework={{
          title: isEn ? 'Legal Framework (Decreto Supremo N° 001-97-TR)' : 'Marco Legal: TUO de la Ley de CTS (D.S. N° 001-97-TR y D.S. 004-97-TR)',
          description: isEn
            ? 'The Compensation for Length of Service (CTS) is a statutory social benefit designed to protect formal private-sector workers in Peru upon employment termination.'
            : 'La Compensación por Tiempo de Servicios (CTS) tiene la calidad de beneficio social de previsión de las contingencias que origina el cese en el trabajo y de promoción del trabajador y su familia en el régimen de la actividad privada (D.L. 728).',
          points: [
            isEn
              ? 'Computable Remuneration (RC): Base salary plus family allowance plus 1/6 of the last gratification received.'
              : 'Remuneración Computable (RC): Está integrada por la remuneración básica más la asignación familiar (S/ 123.00 vigente desde octubre 2026) más un sexto (1/6) de la última gratificación legal percibida (Art. 6 y 18).',
            isEn
              ? 'Semiannual Calculation: Each full month equals RC / 12, while additional days equal RC / 360.'
              : 'Cálculo por meses y días: Por cada mes calendario completo laborado en el semestre se deposita 1/12 de la RC. La fracción de días se computa a razón de 1/360 de la RC.',
            isEn
              ? 'Intangible Limit: Regular rules protect 4 gross salaries from withdrawals, allowing free withdrawal only of the excess balance.'
              : 'Monto intangible de 4 sueldos: Conforme al D.S. 008-2011-TR, son intangibles cuatro remuneraciones brutas. El trabajador puede disponer libremente del excedente acumulado en su cuenta.',
          ],
        }}
        workedExample={{
          title: isEn ? 'Worked Real Example: Base Salary S/ 2,500 with Full 6 Months' : 'Caso de Estudio Resuelto: Sueldo Básico de S/ 2,500 con Asignación Familiar',
          scenario: isEn
            ? 'A full-time private sector employee earns S/ 2,500 base per month, receives family allowance (S/ 123.00), and worked the complete 6 months of the semester.'
            : 'Un trabajador en planilla del régimen general percibe un sueldo básico de S/ 2,500.00 al mes, tiene hijos menores (asignación familiar de S/ 123.00 con RMV de S/ 1,230) y laboró el semestre completo (6 meses). Su última gratificación fue de S/ 2,623.00.',
          steps: [
            {
              label: isEn ? 'Step 1 - Sixth of Gratification' : 'Paso 1 - Sexto de Gratificación (1/6)',
              detail: 'S/ 2,623.00 ÷ 6 = S/ 437.17.',
            },
            {
              label: isEn ? 'Step 2 - Computable Remuneration' : 'Paso 2 - Remuneración Computable (RC)',
              detail: 'S/ 2,500.00 (básico) + S/ 123.00 (asig. familiar) + S/ 437.17 (1/6 grati) = S/ 3,060.17.',
            },
            {
              label: isEn ? 'Step 3 - Semiannual CTS Deposit' : 'Paso 3 - Depósito Semestral de CTS',
              detail: '(S/ 3,060.17 ÷ 12) × 6 meses completos = S/ 1,530.09.',
            },
            {
              label: isEn ? 'Step 4 - Intangible Reserve' : 'Paso 4 - Fondo Intangible (4 Sueldos Brutos)',
              detail: '4 × S/ 2,500.00 = S/ 10,000.00 que deben permanecer protegidos en la cuenta para retiro ordinario.',
            },
          ],
          conclusion: isEn
            ? 'The employer deposits S/ 1,530.09 into the workers CTS bank account by May 15th or November 15th.'
            : 'El empleador deposita exactamente S/ 1,530.09 en la cuenta bancaria de CTS del trabajador antes de la fecha límite.',
        }}
        faqs={faqs}
        relatedGuide={{
          slug: '/guias/guia-cts-2026-peru-calculo-fechas-retiro',
          title: 'Guía CTS 2026 en Perú: RMV S/ 1,230, fechas y libre retiro',
          summary: 'Comparativa entre régimen general, pequeña y microempresa, conceptos computables y reglas de disponibilidad.',
        }}
      />
    </ToolLayout>
  );
};

export default CtsCalculatorPage;
