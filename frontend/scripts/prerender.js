import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

const routes = [
  {
    path: '/',
    title: 'Calculando - Cálculos rápidos. Sin rodeos.',
    description: 'Suite web de herramientas de cálculo académico, financiero y de tiempo. 100% precisa, rápida y sin rodeos.',
    schemaType: 'SoftwareApplication',
    heading: 'Calculando - Cálculos matemáticos rápidos y sin rodeos técnicos',
    contentHtml: `
      <header class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Calculando - Cálculos rápidos. Sin rodeos.</h1>
        <p class="text-lg text-slate-600">Suite web de herramientas de ingeniería, finanzas y cálculo académico con procesamiento 100% en tu navegador y privacidad absoluta.</p>
      </header>
      <main class="space-y-6">
        <section>
          <h2 class="text-2xl font-semibold mb-4">Catálogo de Herramientas Matemáticas y Financieras</h2>
          <ul class="space-y-3 list-disc pl-5">
            <li><a href="/calculadora-nota-final" class="font-bold hover:underline">Calculadora de Nota Final</a> - Determina con precisión cuánto necesitas sacar en el examen final para aprobar según la escala vigesimal (0-20).</li>
            <li><a href="/promedio-ponderado-acumulado" class="font-bold hover:underline">Promedio Ponderado por Créditos</a> - Cálculo riguroso de PPS y PPA universitario conforme a la Ley Universitaria N° 30220.</li>
            <li><a href="/sumador-horas-minutos" class="font-bold hover:underline">Sumador y Restador de Horas</a> - Aritmética sexagesimal exacta y conversión automática a horas decimales para planillas laborales.</li>
            <li><a href="/calculadora-igv-detracciones" class="font-bold hover:underline">Calculadora de IGV y Detracciones</a> - Desglose formal de Base Imponible, 18% IGV y retenciones del Sistema SPOT del Banco de la Nación (SUNAT).</li>
            <li><a href="/calculadora-tea-tcea" class="font-bold hover:underline">Calculadora TEA / TCEA</a> - Simulación de cuotas bancarias en sistema francés, conversión TEA a TEM y cronograma de pagos.</li>
            <li><a href="/calculadora-renta-quinta-categoria" class="font-bold hover:underline">Calculadora de Renta de 5ta Categoría</a> - Retención mensual proyectada en boleta de planilla con deducción inafecta de 7 UIT (Art. 46 LIR) y tramos progresivos SUNAT.</li>
            <li><a href="/conversor-notas-gpa-vigesimal" class="font-bold hover:underline">Conversor Vigesimal a GPA y ECTS</a> - Equivalencia oficial de notas de 0 a 20 a GPA 4.0 de EE.UU. (WES) y escala europea ECTS para becas y posgrados.</li>
            <li><a href="/calculadora-cts" class="font-bold hover:underline">Calculadora de CTS</a> - Depósito semestral de mayo y noviembre, remuneración computable y libre retiro conforme al D.S. 001-97-TR.</li>
          </ul>
        </section>
        <section class="mt-8 border-t pt-6 text-sm text-slate-600">
          <h3 class="text-lg font-semibold mb-2">Compromiso de Privacidad y Rendimiento</h3>
          <p>Todas las operaciones aritméticas se ejecutan localmente en la memoria RAM de tu dispositivo. Ningún dato viaja a servidores externos ni se almacena en bases de datos comerciales.</p>
        </section>
      </main>
    `,
  },
  {
    path: '/calculadora-nota-final',
    title: 'Calculadora de Nota Final Universitaria (Escala 0-20) - Calculando',
    description: 'Calcula con precisión matemática cuánto necesitas sacar en tu examen final para aprobar tu curso en escala vigesimal (0-20). Desglose paso a paso y redondeo institucional.',
    schemaType: 'MathSolver',
    heading: 'Calculadora de Nota Final Universitaria',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora de Nota Final Universitaria (Escala 0-20)</h1>
          <p class="text-slate-600">Calcula con exactitud matemática el puntaje que requieres en tu examen final para aprobar la asignatura según el sílabo y la escala vigesimal peruana.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Marco Normativo y Sistema Vigesimal en el Perú</h2>
          <p>En el sistema universitario peruano (conforme a la Ley Universitaria N° 30220), la calificación de asignaturas se rige por la escala vigesimal (0 a 20), donde la nota mínima aprobatoria regular es 11 (u 10.5 en facultades con regla de redondeo favorable al estudiante).</p>
          <p>La suma ponderada de todas las evaluaciones (prácticas calificadas, laboratorios, talleres, examen parcial y examen final) debe equivaler estrictamente al 100% de la carga académica.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Fórmula de Despeje Aritmético</h2>
          <p>Nota Requerida = (Nota Mínima Aprobatoria - Puntos Acumulados) / Peso Porcentual del Examen Final.</p>
          <p>Caso de estudio resuelto: Si tienes 6.9 puntos acumulados sobre 10 y el examen final vale 40% (0.40), necesitas (11.0 - 6.9) / 0.40 = 10.25 para aprobar.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Preguntas Frecuentes sobre Notas Universitarias</h2>
          <div class="space-y-2">
            <h3 class="font-bold">¿Cómo se calcula cuánto necesito en el examen final?</h3>
            <p>Se multiplica cada nota obtenida por su peso porcentual y se restan del puntaje aprobatorio requerido. El residuo se divide entre el porcentaje del examen final.</p>
            <h3 class="font-bold">¿La nota 10.5 redondea a 11 en las universidades peruanas?</h3>
            <p>En la gran mayoría de universidades e institutos del Perú regulados por Sunedu, la fracción de 0.5 o superior favorece al alumno únicamente en el promedio final consolidado en actas.</p>
          </div>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cómo se calcula cuánto necesito en el examen final?',
        a: 'Se multiplica cada nota obtenida por su peso porcentual correspondiente y se suman los resultados para obtener los puntos acumulados. Luego, esta suma se resta de la nota mínima aprobatoria. Finalmente, el puntaje restante se divide entre el porcentaje asignado al examen final.',
      },
      {
        q: '¿La nota 10.5 redondea a 11 en las universidades peruanas?',
        a: 'En la gran mayoría de universidades e institutos del Perú regulados por Sunedu, la fracción de 0.5 o superior favorece al alumno únicamente en el promedio final consolidado en actas.',
      },
    ],
  },
  {
    path: '/promedio-ponderado-acumulado',
    title: 'Calculadora de Promedio Ponderado por Créditos (PPA y PPS) - Calculando',
    description: 'Calcula con rigor tu Promedio Ponderado Semestral (PPS) y Acumulado (PPA) según créditos universitarios. Tabla interactiva, desglose formal y orden de mérito.',
    schemaType: 'MathSolver',
    heading: 'Calculadora de Promedio Ponderado por Créditos',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora de Promedio Ponderado por Créditos (PPA y PPS)</h1>
          <p class="text-slate-600">Calcula tu promedio semestral y acumulado ponderando cada calificación por el valor de créditos de la asignatura conforme a la Ley Universitaria N° 30220.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Créditos Universitarios y Orden de Mérito</h2>
          <p>El promedio ponderado multiplica la nota final de cada materia por su número de créditos, dividiendo la suma total de puntos entre el total de créditos matriculados.</p>
          <p>Fórmula: Promedio Ponderado = Suma(Nota_i × Créditos_i) / Suma(Créditos_i).</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Diferencia entre Promedio Simple y Ponderado</h2>
          <p>El promedio simple trata todos los cursos como iguales. El promedio ponderado reconoce el peso crediticio: un curso troncal de 5 créditos influye 2.5 veces más que una asignatura de 2 créditos en el orden de mérito.</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cuál es la diferencia entre promedio simple y promedio ponderado?',
        a: 'El promedio ponderado toma en cuenta el peso crediticio de cada materia: un curso de 5 créditos impacta más en el récord que un electivo de 2 créditos.',
      },
    ],
  },
  {
    path: '/sumador-horas-minutos',
    title: 'Sumador y Restador de Horas y Minutos (Cálculo Sexagesimal) - Calculando',
    description: 'Suma y resta horas, minutos y segundos sexagesimales. Convierte a horas decimales para planillas laborales, horas extras y cálculo de hora de fin de turno.',
    schemaType: 'MathSolver',
    heading: 'Sumador y Restador de Horas y Minutos',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Sumador y Restador de Horas y Minutos</h1>
          <p class="text-slate-600">Aritmética de tiempo sexagesimal (base 60) con conversión automática a horas decimales para liquidaciones laborales y cálculo de jornada de trabajo.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Aritmética Sexagesimal y Planillas Laborales</h2>
          <p>30 minutos equivalen exactamente a 0.50 horas decimales. Sumar minutos como decimales directos (por ejemplo, 7.30h en lugar de 7.50h) distorsiona el cómputo de haberes en planillas.</p>
          <p>La herramienta normaliza automáticamente minutos superiores a 60 sumando horas enteras y ajusta turnos nocturnos que cruzan la medianoche.</p>
        </section>
      </article>
    `,
  },
  {
    path: '/calculadora-igv-detracciones',
    title: 'Calculadora de IGV 18% y Detracciones SUNAT (Perú) - Calculando',
    description: 'Calcula Base Imponible, 18% IGV y monto de detracción SPOT del Banco de la Nación para facturas en Perú. Desglose formal y tasas SUNAT vigentes.',
    schemaType: 'MathSolver',
    heading: 'Calculadora de IGV y Detracciones SUNAT',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora de IGV 18% y Detracciones SUNAT (Perú)</h1>
          <p class="text-slate-600">Desglose instantáneo de Base Imponible, 18% IGV y retención del Sistema de Pago de Obligaciones Tributarias (SPOT) del Banco de la Nación.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Normativa Tributaria: IGV y Régimen SPOT</h2>
          <p>Para desglosar el IGV del monto total facturado se divide entre 1.18: Base Imponible = Total / 1.18. El IGV es la diferencia. Restar el 18% directamente sobre el total produce un error aritmético y contable.</p>
          <p>La detracción aplica a servicios y contratos que superen el umbral legal de S/ 700 soles. La tasa general para servicios empresariales es del 12% (Anexo 3 R.S. 183-2004/SUNAT).</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Caso Práctico Resuelto de Facturación</h2>
          <p>Factura de servicio por S/ 1,500.00 con detracción del 12%: Base imponible = S/ 1,271.19. IGV (18%) = S/ 228.81. Detracción SPOT (12% del total) = S/ 180.00 abonados al Banco de la Nación. Neto a pagar al proveedor = S/ 1,320.00.</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cómo se desglosa el IGV del monto total facturado?',
        a: 'Para extraer la Base Imponible se divide el monto total entre 1.18: Base = Total / 1.18. Luego, el IGV es la diferencia: IGV = Total - Base.',
      },
      {
        q: '¿A partir de qué monto aplica la detracción en el Perú?',
        a: 'De acuerdo con el SPOT (D.L. 940 de SUNAT), la gran mayoría de servicios comerciales están sujetos a detracción cuando el importe total del comprobante de pago supera los S/ 700.00.',
      },
    ],
  },
  {
    path: '/calculadora-tea-tcea',
    title: 'Calculadora TEA y Simulador de Préstamos TCEA (Perú) - Calculando',
    description: 'Simula cuotas mensuales de préstamos personales y bancarios en Perú (sistema francés). Convierte TEA a TEM, desglosa intereses, seguro de desgravamen y TCEA real.',
    schemaType: 'MathSolver',
    heading: 'Calculadora TEA / TCEA y Simulador de Préstamos',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora TEA y Simulador de Préstamos TCEA (Perú)</h1>
          <p class="text-slate-600">Simulación de cuotas bancarias bajo el sistema de amortización francés, conversión exacta de TEA a TEM y proyección de seguro de desgravamen.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Marco SBS: Tasa Efectiva Anual (TEA) vs Costo Efectivo (TCEA)</h2>
          <p>La Tasa Efectiva Mensual se calcula mediante la fórmula exponencial TEM = (1 + TEA)^(1/12) - 1. La TCEA representa el costo efectivo integral incluyendo intereses compensatorios, comisiones y pólizas de desgravamen.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Sistema de Amortización Francés</h2>
          <p>Bajo este método bancario estándar, la cuota periódica total permanece constante. Al inicio del cronograma se amortiza una mayor proporción de intereses y menor capital, invirtiéndose gradualmente hacia el final del plazo.</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cuál es la diferencia entre TEA y TCEA?',
        a: 'La TEA es la tasa que cobra el banco solo por los intereses del dinero prestado. La TCEA incluye la TEA más el seguro de desgravamen, comisiones y gastos operativos.',
      },
    ],
  },
  {
    path: '/calculadora-renta-quinta-categoria',
    title: 'Calculadora de Renta de 5ta Categoría 2026 (Planilla SUNAT) - Calculando',
    description: 'Calcula la retención mensual del Impuesto a la Renta de 5ta categoría en boleta de pago (Perú). Deducción de 7 UIT, tramos progresivos del 8% al 30% y gratificaciones de ley.',
    schemaType: 'MathSolver',
    heading: 'Calculadora de Impuesto a la Renta de 5ta Categoría',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora de Impuesto a la Renta de 5ta Categoría (Perú)</h1>
          <p class="text-slate-600">Cálculo oficial de retención en boleta para trabajadores en planilla con deducción inafecta de 7 UIT y escala progresiva de SUNAT conforme al D.S. 179-2004-EF.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Deducción de 7 UIT y Tramos Progresivos Acumulativos</h2>
          <p>Los primeros 7 UIT de ingresos brutos anuales están completamente libres de impuestos (Art. 46 LIR). Para una UIT de S/ 5,150, esto equivale a S/ 36,050 anuales inafectos. El exceso tributa por tramos acumulativos del 8%, 14%, 17%, 20% y 30% (Art. 53 LIR).</p>
          <p>Se computan 12 sueldos mensuales ordinarios más 2 gratificaciones legales (Julio y Diciembre) junto con la bonificación extraordinaria del 9% de EsSalud (Ley 30334).</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Caso Práctico Resuelto: Sueldo de S/ 4,500 en Planilla</h2>
          <p>Renta bruta anual proyectada = S/ 63,810. Deducción legal (7 UIT) = S/ 36,050. Renta neta imponible = S/ 27,760. Tramo 1 (hasta 5 UIT al 8%) = S/ 2,060.00. Tramo 2 (exceso de S/ 2,010 al 14%) = S/ 281.40. Impuesto anual total = S/ 2,341.40. Retención mensual estimada = S/ 195.12.</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿A partir de qué sueldo mensual se retiene impuesto a la renta de 5ta categoría?',
        a: 'Para el ejercicio tributario con UIT de S/ 5,150, la deducción inafecta obligatoria de 7 UIT equivale a S/ 36,050 al año. En un régimen común, se empieza a retener a partir de un sueldo mensual aproximado de S/ 2,542.',
      },
      {
        q: '¿Cuáles son los tramos y tasas del impuesto a la renta de 5ta categoría?',
        a: 'Tramo 1 (hasta 5 UIT): 8%; Tramo 2 (más de 5 hasta 20 UIT): 14%; Tramo 3 (más de 20 hasta 35 UIT): 17%; Tramo 4 (más de 35 hasta 45 UIT): 20%; y Tramo 5 (más de 45 UIT): 30%.',
      },
    ],
  },
  {
    path: '/conversor-notas-gpa-vigesimal',
    title: 'Conversor de Notas Vigesimal (0-20) a GPA (4.0) y ECTS Europeo - Calculando',
    description: 'Convierte tu promedio de notas universitario peruano (escala 0 a 20) a GPA 4.0 (EE.UU.), sistema europeo ECTS y escala alemana DAAD según estándares oficiales WES y Fulbright.',
    schemaType: 'MathSolver',
    heading: 'Conversor de Notas Vigesimal a GPA y ECTS',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Conversor de Notas Vigesimal (0-20) a GPA (4.0) y ECTS Europeo</h1>
          <p class="text-slate-600">Equivalencia estandarizada de promedios universitarios peruanos a escalas de calificación internacionales WES, Fulbright y Fórmula Bávara para Alemania.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Metodología de Homologación Internacional</h2>
          <p>Una simple regla de tres es matemáticamente incorrecta porque en Perú el rango aprobatorio es de 11 a 20 (9 puntos), mientras que en EE.UU. es de 2.0 a 4.0 (2 puntos). Se emplean tablas estándar de convalidación académica WES (World Education Services).</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Fórmula Bávara Modificada (Alemania / DAAD)</h2>
          <p>Fórmula: N_Alemania = 1 + 3 × [(N_max - N) / (N_max - N_min)]. Permite mapear calificaciones aprobadas de universidades peruanas en la escala alemana de 1.0 (máxima excelencia) a 4.0 (mínimo aprobatorio).</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Por qué convertir una nota con regla de tres directa es un error?',
        a: 'Una regla de tres directa (Nota / 5) asignaría a un 10/20 un GPA de 2.0 (aprobado en EE.UU.), cuando en Perú 10 es una calificación desaprobatoria (F / 0.00).',
      },
      {
        q: '¿Qué es la Fórmula Bávara Modificada utilizada en Alemania?',
        a: 'Es la fórmula oficial adoptada por universidades alemanas y el DAAD: N_Alemania = 1 + 3 × [(N_max - N) / (N_max - N_min)], donde 1.0 es la nota máxima de excelencia y 4.0 es la nota mínima para aprobar.',
      },
    ],
  },
  {
    path: '/calculadora-cts',
    title: 'Calculadora de CTS Mayo y Noviembre (Perú) - Calculando',
    description: 'Calcula el depósito de CTS de mayo y noviembre en Perú. Desglose de remuneración computable, sexto de gratificación, asignación familiar y libre disponibilidad de fondos (D.S. 001-97-TR).',
    schemaType: 'MathSolver',
    heading: 'Calculadora de Compensación por Tiempo de Servicios (CTS)',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Calculadora de CTS Mayo y Noviembre (Perú)</h1>
          <p class="text-slate-600">Cálculo oficial de Compensación por Tiempo de Servicios (CTS), remuneración computable y libre disponibilidad de fondos según el D.S. N° 001-97-TR.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Remuneración Computable y Depósito Semestral</h2>
          <p>La CTS es un beneficio social de previsión para el trabajador dependiente. La Remuneración Computable (RC) incluye el sueldo básico, la asignación familiar (S/ 102.50) y un sexto (1/6) de la última gratificación ordinaria percibida.</p>
          <p>La fórmula de cálculo fracciona la remuneración computable a razón de 1/12 por cada mes calendario completo laborado en el semestre y 1/360 por cada día adicional.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Caso Práctico Resuelto: Sueldo de S/ 2,500 con Asignación Familiar</h2>
          <p>Sueldo básico = S/ 2,500.00. Asignación familiar = S/ 102.50. Sexto de gratificación (1/6) = S/ 433.75. Remuneración computable = S/ 3,036.25. Por un semestre completo de 6 meses, el depósito de CTS asciende a S/ 1,518.13.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Disponibilidad y Libre Retiro</h2>
          <p>En el régimen ordinario (D.S. 008-2011-TR), se protege un fondo intangible equivalente a 4 remuneraciones brutas, permitiendo retirar el 100% del saldo excedente. Asimismo, bajo normas de libre disponibilidad extraordinaria (Ley 32027), se autoriza el retiro total de fondos acumulados.</p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cuándo se deposita la CTS en el Perú?',
        a: 'La CTS se deposita dos veces al año de forma obligatoria: hasta el 15 de mayo (periodo noviembre-abril) y hasta el 15 de noviembre (periodo mayo-octubre).',
      },
      {
        q: '¿Qué conceptos integran la Remuneración Computable de la CTS?',
        a: 'La remuneración computable incluye el sueldo básico, la asignación familiar (si percibe S/ 102.50) y un sexto de la última gratificación legal percibida.',
      },
    ],
  },
  {
    path: '/sobre-nosotros',
    title: 'Sobre Nosotros - Calculando',
    description: 'Conoce Calculando: nuestra misión, compromiso con la privacidad absoluta sin recolección de datos, rigor matemático local y herramientas educativas.',
    schemaType: 'WebPage',
    heading: 'Sobre Calculando',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Sobre Calculando</h1>
          <p class="text-slate-600">Herramientas de cálculo útiles, transparentes y sin rodeos.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Propósito del Proyecto</h2>
          <p>Calculando es una suite web independiente enfocada en proveer cálculos matemáticos y académicos rápidos y sin rodeos. Nació con la finalidad de ofrecer una alternativa limpia frente a los sitios web convencionales saturados de anuncios invasivos y textos de relleno innecesarios.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">Privacidad y Procesamiento 100% Local</h2>
          <p>Todas las operaciones aritméticas se computan directamente en la memoria local de tu dispositivo. Tus notas, datos y cálculos nunca viajan a servidores externos ni se registran en bases de datos comerciales.</p>
        </section>
      </article>
    `,
  },
  {
    path: '/privacidad',
    title: 'Política de Privacidad y Cookies - Calculando',
    description: 'Política de privacidad de Calculando: procesamiento 100% local en tu navegador, sin recopilación de datos personales y divulgación de cookies de Google AdSense.',
    schemaType: 'WebPage',
    heading: 'Política de Privacidad',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Política de Privacidad y Cookies</h1>
          <p class="text-slate-600">Compromiso de privacidad, procesamiento local y cookies publicitarias.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">1. Procesamiento 100% en el Navegador</h2>
          <p>Calculando opera bajo un modelo de procesamiento 100% en el cliente. Todas las operaciones aritméticas, notas y datos se procesan únicamente en la memoria local de tu navegador.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">2. Publicidad de Terceros y Cookies (Google AdSense)</h2>
          <p>Calculando utiliza servicios publicitarios de terceros, incluyendo Google AdSense. Google y sus empresas colaboradoras utilizan cookies (incluida la cookie DART) para mostrar anuncios a los usuarios según sus visitas previas. Los usuarios pueden inhabilitar el uso de cookies para publicidad personalizada accediendo a la Configuración de Anuncios de Google (https://adssettings.google.com).</p>
        </section>
      </article>
    `,
  },
  {
    path: '/terminos-condiciones',
    title: 'Términos y Condiciones de Uso - Calculando',
    description: 'Términos y condiciones de Calculando: herramientas matemáticas libres para uso educativo, descargo de responsabilidad y normas de uso.',
    schemaType: 'WebPage',
    heading: 'Términos y Condiciones',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Términos y Condiciones de Uso</h1>
          <p class="text-slate-600">Condiciones de acceso, uso y exención de responsabilidad técnica.</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">1. Aceptación y Gratuidad del Servicio</h2>
          <p>El acceso y uso de Calculando implica la aceptación plena de los presentes términos. La plataforma es de acceso libre y gratuito para fines académicos, personales y profesionales, sin requerir registro ni pago.</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-xl font-semibold">2. Exención de Responsabilidad Técnica y Fórmulas</h2>
          <p>Las calculadoras proveen estimaciones basadas en fórmulas matemáticas estándar y redondeo aritmético formal. Los resultados deben contrastarse siempre con los sílabos oficiales, reglamentos universitarios y cronogramas bancarios de cada caso particular.</p>
        </section>
      </article>
    `,
  },
];

console.log('Generating pre-rendered static HTML files for all routes...');

for (const route of routes) {
  const canonicalUrl = `https://calculando.me${route.path === '/' ? '/' : route.path}`;

  // Replace Title
  let html = baseHtml.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);

  // Replace or Add Canonical
  const canonicalTag = `<link rel="canonical" href="${canonicalUrl}" />`;
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link[^>]*rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    html = html.replace('</head>', `  ${canonicalTag}\n</head>`);
  }

  // Replace Meta Description
  html = html.replace(
    /<meta name="description" content=".*?" \/>/i,
    `<meta name="description" content="${route.description}" />`
  );

  // Replace OpenGraph tags
  html = html.replace(
    /<meta property="og:title" content=".*?" \/>/i,
    `<meta property="og:title" content="${route.title}" />`
  );
  html = html.replace(
    /<meta property="og:description" content=".*?" \/>/i,
    `<meta property="og:description" content="${route.description}" />`
  );
  html = html.replace(
    /<meta property="og:url" content=".*?" \/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta name="twitter:title" content=".*?" \/>/i,
    `<meta name="twitter:title" content="${route.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content=".*?" \/>/i,
    `<meta name="twitter:description" content="${route.description}" />`
  );

  // Inject Rich JSON-LD Schemas
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': route.schemaType,
      name: route.title,
      url: canonicalUrl,
      description: route.description,
      inLanguage: 'es-PE',
    },
  ];

  if (route.faqs && route.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
  }

  const schemaScript = `\n    <script type="application/ld+json">\n    ${JSON.stringify(schemas, null, 2)}\n    </script>\n`;
  html = html.replace('</head>', `${schemaScript}</head>`);

  // Inject visible fallback HTML directly into <div id="root"> without sr-only or aria-hidden!
  // When React mounts, createRoot replaces this content seamlessly.
  // When search crawlers or bots inspect the HTML, they see high-value, visible semantic content.
  const preRenderContent = `<div id="root" class="min-h-full flex flex-col"><div class="pre-rendered-fallback max-w-4xl mx-auto px-4 py-8 space-y-6">${route.contentHtml}</div></div>`;
  html = html.replace('<div id="root" class="min-h-full flex flex-col"></div>', preRenderContent);

  // Write file
  if (route.path === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
  } else {
    const routeDir = path.join(distDir, route.path.slice(1));
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
  }

  console.log(`✓ Pre-rendered: ${route.path} -> ${canonicalUrl}`);
}

console.log('Static pre-rendering complete successfully!');
