import React from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { RentaQuintaCalculator } from '@/modules/finance/renta-quinta/ui/RentaQuintaCalculator';
import { ToolEducationalSection } from '@/components/ui/ToolEducationalSection';
import { FAQItem } from '@/components/seo/SEOHead';
import { useLanguage } from '@/context/LanguageContext';

const rentaQuintaFaqsEs: FAQItem[] = [
  {
    question: '¿A partir de qué sueldo mensual se retiene impuesto a la renta de 5ta categoría?',
    answer: 'Para el ejercicio tributario 2026 con UIT oficial de S/ 5,500 (D.S. N.° 301-2025-EF), la deducción inafecta obligatoria de 7 UIT equivale a S/ 38,500 al año. En un régimen común (12 sueldos ordinarios más 2 gratificaciones con bonificación del 9%), se empieza a retener a partir de un sueldo mensual aproximado de S/ 2,715. Por debajo de ese ingreso, la retención en boleta es de S/ 0.00.',
  },
  {
    question: '¿Cuáles son los tramos y tasas progresivas del impuesto a la renta de 5ta categoría?',
    answer: 'La Ley del Impuesto a la Renta (Art. 53) fija una escala progresiva acumulativa: Tramo 1 (hasta 5 UIT): 8%; Tramo 2 (más de 5 hasta 20 UIT): 14%; Tramo 3 (más de 20 hasta 35 UIT): 17%; Tramo 4 (más de 35 hasta 45 UIT): 20%; y Tramo 5 (más de 45 UIT): 30%. Solo pagas la tasa superior por el excedente de cada tramo.',
  },
  {
    question: '¿Qué gastos adicionales permiten deducir hasta 3 UIT adicionales?',
    answer: 'Conforme a la normativa de SUNAT, los trabajadores pueden deducir hasta 3 UIT adicionales (S/ 16,500 en 2026) por consumos acreditados con DNI en boletas electrónicas: 15% en restaurantes, bares y hoteles; 30% en servicios profesionales o de oficios (4ta categoría); 30% en servicios médicos y odontológicos; 30% en alquiler de inmuebles; y 100% de aportaciones a EsSalud por trabajadoras del hogar.',
  },
  {
    question: '¿Por qué la retención en mi boleta cambia a lo largo de los meses?',
    answer: 'El empleador no retiene una cuota fija, sino que aplica el procedimiento de retención mensual progresivo fijado en el Artículo 40 del Reglamento del Impuesto a la Renta: entre enero y marzo el impuesto proyectado se divide entre 12; en abril se descuenta lo retenido y se divide entre 9; en mayo-julio entre 8; en agosto entre 5; en setiembre-noviembre entre 4; y en diciembre se efectúa la regularización final.',
  },
  {
    question: '¿Las gratificaciones legales y las utilidades están afectas a 5ta categoría?',
    answer: 'Sí. Tanto las gratificaciones ordinarias de Fiestas Patrias y Navidad como la participación en utilidades de la empresa forman parte de la renta bruta anual de quinta categoría y se computan para el cálculo del impuesto del ejercicio.',
  },
];

const rentaQuintaFaqsEn: FAQItem[] = [
  {
    question: 'What is the salary threshold for 5th category payroll tax in Peru?',
    answer: 'Under Peruvian tax law in 2026, employees enjoy a statutory tax-free exemption of 7 UIT (PEN 38,500 for the official PEN 5,500 UIT). For workers receiving 14 monthly wages plus the 9% healthcare bonus, tax withholding begins above approximately PEN 2,715 gross per month.',
  },
  {
    question: 'How do progressive tax brackets work for Peruvian employees?',
    answer: 'Tax rates scale progressively: 8% for the first 5 UIT of net taxable income, 14% between 5 and 20 UIT, 17% between 20 and 35 UIT, 20% between 35 and 45 UIT, and 30% above 45 UIT.',
  },
  {
    question: 'What additional deductions can workers claim up to 3 UIT?',
    answer: 'Peruvian tax agency SUNAT allows deducting up to 3 additional UITs for expenses registered with National ID (DNI): 15% on restaurants and hotels, 30% on professional independent services, 30% on dental/medical fees, and 30% on housing rent.',
  },
];

export const RentaQuintaPage: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const faqs = isEn ? rentaQuintaFaqsEn : rentaQuintaFaqsEs;

  return (
    <ToolLayout
      category={isEn ? 'Finance & Taxes' : 'Finanzas & Impuestos'}
      toolName={isEn ? '5th Category Income Tax Calculator' : 'Calculadora de Renta de 5ta Categoría'}
      seoTitle={isEn ? 'Peru 5th Category Income Tax Calculator (SUNAT) - Calculando' : 'Calculadora de Renta de 5ta Categoría 2026 (Planilla SUNAT) - Calculando'}
      seoDescription={isEn ? 'Calculate your Peruvian 5th category payroll tax withholdings, 7 UIT deductions, progressive brackets (8%-30%), and net take-home salary according to SUNAT rules.' : 'Calcula la retención mensual del Impuesto a la Renta de 5ta categoría en boleta de pago (Perú). Deducción de 7 UIT, tramos progresivos del 8% al 30% y gratificaciones de ley.'}
      canonicalPath="/calculadora-renta-quinta-categoria"
      faqs={faqs}
    >
      <RentaQuintaCalculator />

      <ToolEducationalSection
        badge={isEn ? 'Tax Regulations & SUNAT' : 'Normativa Tributaria y SUNAT'}
        title={isEn ? 'How Peru 5th Category Payroll Tax Works' : 'Cómo funciona el Impuesto a la Renta de Quinta Categoría en el Perú'}
        subtitle={isEn ? 'Clear rules for projected income, legal deductions, and monthly payroll tax withholdings.' : 'Guía práctica para entender la deducción de 7 UIT, tramos escalonados y descuentos en tu boleta de pago.'}
        regulatoryFramework={{
          title: isEn ? 'Legal Framework (Decreto Supremo N° 179-2004-EF & D.L. 728)' : 'Marco Legal: TUO de la Ley del Impuesto a la Renta (D.S. 179-2004-EF)',
          description: isEn
            ? 'Fifth category tax applies to dependent employment income earned under a subordination contract in the private or public sector in Peru.'
            : 'El Impuesto a la Renta de Quinta Categoría grava las remuneraciones obtenidas por el trabajo dependiente en relación de subordinación, incluyendo sueldos, gratificaciones, horas extras y bonificaciones.',
          points: [
            isEn
              ? 'Statutory Deduction: The first 7 UIT of annual gross income are completely exempt from tax under Article 46.'
              : 'Deducción inafecta de 7 UIT: El Artículo 46 de la Ley otorga a todo trabajador dependiente una deducción fija automática equivalente a 7 UIT anuales (S/ 38,500 para la UIT 2026 de S/ 5,500).',
            isEn
              ? 'Progressive Brackets: Tax applies incrementally only to the income exceeding the 7 UIT threshold across 5 tax brackets (8% to 30%).'
              : 'Escala Progresiva Acumulativa: De conformidad con el Artículo 53, el impuesto se aplica de forma escalonada. Quien entra al segundo tramo solo paga el 14% por la porción que supera las 5 UIT.',
            isEn
              ? 'Monthly Withholding Algorithm: Employers project annual income each month and adjust withholdings incrementally under Article 40 regulations.'
              : 'Algoritmo de retención mensual en boleta: Conforme al Artículo 40 del Reglamento, el empleador efectúa retenciones fraccionadas según el mes del año para evitar cobros abruptos en un solo periodo.',
          ],
        }}
        workedExample={{
          title: isEn ? 'Worked Real Example: Monthly Salary S/ 5,000 with Gratifications' : 'Caso de Estudio Resuelto: Sueldo Bruto Mensual de S/ 5,000 en Planilla',
          scenario: isEn
            ? 'An employee earns S/ 5,000 gross per month with legal July and December gratifications (including the 9% EsSalud extraordinary bonus) and the official 2026 UIT of S/ 5,500.'
            : 'Un trabajador en planilla percibe un sueldo bruto mensual de S/ 5,000.00 con derecho a dos gratificaciones legales completas (Julio y Diciembre con bonificación extraordinaria del 9% según Ley 30334) y UIT 2026 de S/ 5,500.',
          steps: [
            {
              label: isEn ? 'Step 1 - Projected Annual Gross Income' : 'Paso 1 - Renta Bruta Anual Proyectada',
              detail: '(12 × 5,000) + (2 × 5,000 × 1.09) = 60,000 + 10,900 = S/ 70,900.00.',
            },
            {
              label: isEn ? 'Step 2 - 7 UIT Statutory Deduction' : 'Paso 2 - Deducción Inafecta de 7 UIT',
              detail: '7 × S/ 5,500 = S/ 38,500.00.',
            },
            {
              label: isEn ? 'Step 3 - Net Taxable Income' : 'Paso 3 - Renta Neta Imponible',
              detail: '70,900.00 - 38,500.00 = S/ 32,400.00 sujeta a impuesto.',
            },
            {
              label: isEn ? 'Step 4 - Progressive Bracket Breakdown' : 'Paso 4 - Aplicación de Tramos Progresivos',
              detail: 'Tramo 1 (hasta 5 UIT = S/ 27,500 al 8%): S/ 2,200.00. Tramo 2 (exceso de S/ 4,900 al 14%): S/ 686.00. Impuesto Anual Total: S/ 2,886.00.',
            },
            {
              label: isEn ? 'Step 5 - Average Monthly Withholding' : 'Paso 5 - Retención Mensual en Boleta',
              detail: 'S/ 2,886.00 ÷ 12 meses = S/ 240.50 promedio mensual descontado en la boleta de pago.',
            },
          ],
          conclusion: isEn
            ? 'The employee has an annual tax liability of S/ 2,886.00 (an effective tax rate of only 4.07% over gross earnings), withheld at approximately S/ 240.50 per month.'
            : 'El trabajador paga S/ 2,886.00 de impuesto anual (una tasa efectiva de solo 4.07% sobre sus ingresos brutos totales), lo que equivale a un descuento promedio en boleta de S/ 240.50 al mes.',
        }}
        faqs={faqs}
        relatedGuide={{
          slug: '/guias/renta-quinta-categoria-2026-uit-5500-sunat',
          title: 'Impuesto a la Renta de 5ta Categoría 2026: UIT S/ 5,500 y tabla de tramos',
          summary: 'Revisa los divisores mensuales del Art. 40, gastos deducibles de hasta 3 UIT (S/ 16,500) y dos casos resueltos paso a paso.',
        }}
      />
    </ToolLayout>
  );
};

export default RentaQuintaPage;
