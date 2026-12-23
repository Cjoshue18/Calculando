import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const guidesDir = path.resolve(__dirname, '../src/data/guides');

const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const readJson = (filename) =>
  JSON.parse(fs.readFileSync(path.join(guidesDir, filename), 'utf-8'));

const financeGuides = readJson('finance.json');
const academicGuides = readJson('academic.json');
const timeGuides = readJson('time.json');
const allGuides = [...financeGuides, ...academicGuides, ...timeGuides];

const guideCategoryLabel = {
  academic: 'Académico',
  finance: 'Finanzas & Laboral',
  time: 'Tiempo & Jornada',
};

function renderGuideHtml(guide) {
  const sectionsHtml = guide.sections
    .map((sec) => {
      const paragraphs = (sec.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('\n');
      const bullets = sec.bullets && sec.bullets.length
        ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      const table = sec.table
        ? `<table>${sec.table.caption ? `<caption>${escapeHtml(sec.table.caption)}</caption>` : ''}<thead><tr>${sec.table.headers
            .map((h) => `<th>${escapeHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table>`
        : '';
      const callout = sec.callout
        ? `<div><strong>${escapeHtml(sec.callout.title)}:</strong> ${escapeHtml(sec.callout.text)}</div>`
        : '';
      return `<section id="${escapeHtml(sec.id)}"><h2>${escapeHtml(sec.heading)}</h2>${paragraphs}${bullets}${table}${callout}</section>`;
    })
    .join('\n');

  const faqsHtml = guide.faqs && guide.faqs.length
    ? `<section><h2>Preguntas frecuentes</h2>${guide.faqs
        .map((f) => `<details open><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`)
        .join('')}</section>`
    : '';

  return `<article>
    <header>
      <p>${escapeHtml(guideCategoryLabel[guide.category] || 'Guía')} - ${guide.readingTimeMinutes} min - Actualizado: ${escapeHtml(guide.updatedAt)}</p>
      <h1>${escapeHtml(guide.title)}</h1>
      <p>${escapeHtml(guide.summary)}</p>
      <p><a href="${escapeHtml(guide.relatedToolSlug)}">Abrir ${escapeHtml(guide.relatedToolName)}</a></p>
    </header>
    ${sectionsHtml}
    ${faqsHtml}
    <p><a href="/guias">Ver todas las guías prácticas de Calculando</a></p>
  </article>`;
}

const guidesIndexListHtml = allGuides
  .map(
    (g) =>
      `<li><a href="/guias/${escapeHtml(g.slug)}"><strong>${escapeHtml(g.title)}</strong></a> - ${escapeHtml(g.summary)} (<a href="${escapeHtml(g.relatedToolSlug)}">${escapeHtml(g.relatedToolName)}</a>)</li>`
  )
  .join('\n');

const routes = [
  {
    path: '/',
    title: 'Calculando - Cálculos rápidos. Sin rodeos.',
    description: 'Suite web de herramientas de cálculo académico, financiero y laboral para Perú (2026). Procesamiento local en tu navegador, fórmulas verificables y guías prácticas.',
    schemaType: 'SoftwareApplication',
    contentHtml: `
      <header class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Calculando - Cálculos rápidos. Sin rodeos.</h1>
        <p class="text-lg text-slate-600">Suite web de herramientas de ingeniería, finanzas y cálculo académico con procesamiento local en tu navegador.</p>
      </header>
      <main class="space-y-6">
        <section>
          <h2 class="text-2xl font-semibold mb-4">Catálogo de Herramientas Matemáticas y Financieras</h2>
          <ul class="space-y-3 list-disc pl-5">
            <li><a href="/calculadora-nota-final"><strong>Calculadora de Nota Final</strong></a> - Determina cuánto necesitas sacar en el examen final para aprobar según la escala vigesimal (0-20).</li>
            <li><a href="/promedio-ponderado-acumulado"><strong>Promedio Ponderado por Créditos</strong></a> - Cálculo de PPS y PPA universitario conforme a la Ley Universitaria N.° 30220.</li>
            <li><a href="/sumador-horas-minutos"><strong>Sumador y Restador de Horas</strong></a> - Aritmética sexagesimal exacta y conversión automática a horas decimales para planillas laborales.</li>
            <li><a href="/calculadora-igv-detracciones"><strong>Calculadora de IGV y Detracciones</strong></a> - Desglose formal de Base Imponible, 18% IGV y retenciones SPOT del Banco de la Nación (SUNAT).</li>
            <li><a href="/calculadora-tea-tcea"><strong>Calculadora TEA / TCEA</strong></a> - Simulación de cuotas bancarias en sistema francés, conversión TEA a TEM y cronograma de pagos.</li>
            <li><a href="/calculadora-renta-quinta-categoria"><strong>Calculadora de Renta de 5ta Categoría</strong></a> - Retención mensual proyectada con UIT 2026 de S/ 5,500, deducción inafecta de 7 UIT (S/ 38,500) y tramos SUNAT.</li>
            <li><a href="/conversor-notas-gpa-vigesimal"><strong>Conversor Vigesimal a GPA y ECTS</strong></a> - Equivalencia de notas de 0 a 20 a GPA 4.0 de EE.UU. (WES) y escala europea ECTS para becas y posgrados.</li>
            <li><a href="/calculadora-cts"><strong>Calculadora de CTS</strong></a> - Depósito semestral de mayo y noviembre con RMV de S/ 1,230 y Asignación Familiar de S/ 123.00 (D.S. 001-97-TR).</li>
          </ul>
        </section>
        <section>
          <h2 class="text-2xl font-semibold mb-4"><a href="/guias">Centro de Guías Prácticas (Perú 2026)</a></h2>
          <ul class="space-y-3 list-disc pl-5">
            ${guidesIndexListHtml}
          </ul>
        </section>
      </main>
    `,
    faqs: [
      {
        q: '¿Las calculadoras de Calculando están actualizadas a la normativa peruana 2026?',
        a: 'Sí. Incorporan la UIT 2026 de S/ 5,500 (D.S. N.° 301-2025-EF) y la Remuneración Mínima Vital de S/ 1,230 vigente desde octubre de 2026 (D.S. N.° 015-2026-TR).',
      },
      {
        q: '¿Qué sucede con los datos que ingreso en cada calculadora?',
        a: 'Todos los cálculos se ejecutan localmente en la memoria de tu navegador. Ninguna nota, sueldo ni factura se envía a bases de datos externas.',
      },
    ],
  },
  {
    path: '/guias',
    title: 'Guías Prácticas de Finanzas, Impuestos y Universidad (Perú) - Calculando',
    description: 'Guías paso a paso con normativa peruana vigente 2026 (UIT S/ 5,500, RMV S/ 1,230), ejemplos reales y tablas comparativas para acompañar cada calculadora.',
    schemaType: 'WebPage',
    contentHtml: `
      <main class="space-y-6">
        <header>
          <h1 class="text-3xl font-bold mb-2">Guías Prácticas de Finanzas, Impuestos y Universidad en el Perú</h1>
          <p>Explicaciones detalladas respaldadas por normativa vigente 2026 (UIT S/ 5,500, RMV S/ 1,230, Ley Universitaria N.° 30220), tablas comparativas y casos resueltos.</p>
        </header>
        <section>
          <h2>Todas las guías disponibles</h2>
          <ul>
            ${guidesIndexListHtml}
          </ul>
        </section>
      </main>
    `,
  },
  {
    path: '/calculadora-nota-final',
    title: 'Calculadora de Nota Final Universitaria (Escala 0-20) - Calculando',
    description: 'Calcula con precisión matemática cuánto necesitas sacar en tu examen final para aprobar tu curso en escala vigesimal (0-20). Desglose paso a paso y redondeo institucional.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora de Nota Final Universitaria (Escala 0-20)</h1>
          <p>Calcula con exactitud matemática el puntaje que requieres en tu examen final para aprobar la asignatura según el sílabo y la escala vigesimal peruana.</p>
        </header>
        <section>
          <h2>Marco Normativo y Sistema Vigesimal en el Perú</h2>
          <p>En el sistema universitario peruano (Ley Universitaria N.° 30220), la calificación se rige por la escala vigesimal (0 a 20), donde la nota mínima aprobatoria regular es 11 (u 10.5 en facultades con regla de redondeo favorable al estudiante).</p>
          <p>Fórmula: Nota Requerida = (Nota Mínima Aprobatoria - Puntos Acumulados) / Peso del Examen Final.</p>
          <p><a href="/guias/como-calcular-nota-final-redondeo-universidades-peru">Leer guía completa: Cómo calcular tu nota final y redondeo en universidades del Perú</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cómo se calcula cuánto necesito en el examen final?',
        a: 'Se multiplica cada nota obtenida por su peso porcentual y se suman los resultados. Luego se resta de la nota mínima aprobatoria y se divide entre el peso del examen final.',
      },
      {
        q: '¿La nota 10.5 redondea a 11 en las universidades peruanas?',
        a: 'En la gran mayoría de universidades del Perú, la fracción de 0.5 o superior favorece al alumno únicamente en el promedio final consolidado en actas.',
      },
    ],
  },
  {
    path: '/promedio-ponderado-acumulado',
    title: 'Calculadora de Promedio Ponderado por Créditos (PPA y PPS) - Calculando',
    description: 'Calcula con rigor tu Promedio Ponderado Semestral (PPS) y Acumulado (PPA) según créditos universitarios. Tabla interactiva, desglose formal y orden de mérito.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora de Promedio Ponderado por Créditos (PPA y PPS)</h1>
          <p>Calcula tu promedio semestral y acumulado ponderando cada calificación por el valor de créditos de la asignatura conforme a la Ley Universitaria N.° 30220.</p>
        </header>
        <section>
          <h2>Créditos Universitarios y Orden de Mérito</h2>
          <p>Fórmula: Promedio Ponderado = Suma(Nota_i x Créditos_i) / Suma(Créditos_i).</p>
          <p><a href="/guias/promedio-ponderado-tercio-quinto-superior-peru">Leer guía completa: Promedio ponderado, PPS, PPA y tercio superior</a></p>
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
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Sumador y Restador de Horas y Minutos</h1>
          <p>Aritmética de tiempo sexagesimal (base 60) con conversión automática a horas decimales para liquidaciones laborales y cálculo de jornada de trabajo.</p>
        </header>
        <section>
          <h2>Aritmética Sexagesimal y Planillas Laborales</h2>
          <p>30 minutos equivalen exactamente a 0.50 horas decimales. Sumar minutos como decimales directos distorsiona el cómputo de haberes en planillas.</p>
          <p><a href="/guias/calculo-horas-extras-jornada-laboral-peru">Leer guía completa: Sumar horas, decimales y horas extras en Perú</a></p>
        </section>
      </article>
    `,
  },
  {
    path: '/calculadora-igv-detracciones',
    title: 'Calculadora de IGV 18% y Detracciones SUNAT (Perú) - Calculando',
    description: 'Calcula Base Imponible, 18% IGV y monto de detracción SPOT del Banco de la Nación para facturas en Perú. Desglose formal y tasas SUNAT vigentes.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora de IGV 18% y Detracciones SUNAT (Perú)</h1>
          <p>Desglose instantáneo de Base Imponible, 18% IGV y retención del Sistema de Pago de Obligaciones Tributarias (SPOT) del Banco de la Nación.</p>
        </header>
        <section>
          <h2>Normativa Tributaria: IGV y Régimen SPOT</h2>
          <p>Para desglosar el IGV del monto total facturado se divide entre 1.18: Base Imponible = Total / 1.18. La detracción aplica a servicios que superen S/ 700 soles.</p>
          <p><a href="/guias/igv-18-detracciones-spot-sunat-peru">Leer guía completa: IGV 18% y detracciones SPOT de SUNAT</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cómo se desglosa el IGV del monto total facturado?',
        a: 'Se divide el monto total entre 1.18: Base = Total / 1.18. Luego, IGV = Total - Base.',
      },
      {
        q: '¿A partir de qué monto aplica la detracción en el Perú?',
        a: 'De acuerdo con el SPOT (D.L. 940 de SUNAT), la mayoría de servicios comerciales aplican detracción cuando el total supera los S/ 700.00.',
      },
    ],
  },
  {
    path: '/calculadora-tea-tcea',
    title: 'Calculadora TEA y Simulador de Préstamos TCEA (Perú) - Calculando',
    description: 'Simula cuotas mensuales de préstamos personales y bancarios en Perú (sistema francés). Convierte TEA a TEM, desglosa intereses, seguro de desgravamen y TCEA real.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora TEA y Simulador de Préstamos TCEA (Perú)</h1>
          <p>Simulación de cuotas bancarias bajo el sistema de amortización francés, conversión exacta de TEA a TEM y proyección de seguro de desgravamen.</p>
        </header>
        <section>
          <h2>Marco SBS: TEA vs TCEA</h2>
          <p>La Tasa Efectiva Mensual se calcula mediante TEM = (1 + TEA)^(1/12) - 1. La TCEA representa el costo efectivo integral incluyendo seguros y comisiones.</p>
          <p><a href="/guias/tea-vs-tcea-prestamos-bancos-peru-sbs">Leer guía completa: TEA vs TCEA en préstamos bancarios del Perú</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cuál es la diferencia entre TEA y TCEA?',
        a: 'La TEA solo refleja el interés del préstamo. La TCEA incluye la TEA más seguro de desgravamen, comisiones y gastos operativos.',
      },
    ],
  },
  {
    path: '/calculadora-renta-quinta-categoria',
    title: 'Calculadora de Renta de 5ta Categoría 2026 (Planilla SUNAT) - Calculando',
    description: 'Calcula la retención mensual del Impuesto a la Renta de 5ta categoría en boleta de pago (Perú). UIT 2026 de S/ 5,500, deducción de 7 UIT (S/ 38,500) y tramos del 8% al 30%.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora de Impuesto a la Renta de 5ta Categoría 2026 (Perú)</h1>
          <p>Cálculo oficial de retención en boleta para trabajadores en planilla con la UIT 2026 de S/ 5,500 (D.S. N.° 301-2025-EF), deducción inafecta de 7 UIT (S/ 38,500) y escala progresiva SUNAT.</p>
        </header>
        <section>
          <h2>Deducción de 7 UIT y Tramos Progresivos 2026</h2>
          <p>Los primeros 7 UIT anuales (S/ 38,500) están libres de impuestos (Art. 46 LIR). El exceso tributa por tramos acumulativos del 8%, 14%, 17%, 20% y 30% (Art. 53 LIR). En un régimen con 2 gratificaciones + 9% de bonificación extraordinaria, se empieza a retener desde aproximadamente S/ 2,715 mensuales.</p>
          <p>Caso resuelto (sueldo S/ 5,000): Renta bruta anual = S/ 70,900. Menos 7 UIT (S/ 38,500) = S/ 32,400 imponibles. Impuesto anual = S/ 2,886.00 (retención promedio S/ 240.50/mes).</p>
          <p><a href="/guias/renta-quinta-categoria-2026-uit-5500-sunat">Leer guía completa: Impuesto a la Renta de 5ta Categoría 2026 (UIT S/ 5,500)</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿A partir de qué sueldo mensual se retiene impuesto a la renta de 5ta categoría en 2026?',
        a: 'Con la UIT oficial 2026 de S/ 5,500, las 7 UIT equivalen a S/ 38,500 al año. En régimen general se empieza a retener desde aproximadamente S/ 2,715 brutos mensuales.',
      },
      {
        q: '¿Cuáles son los tramos y tasas del impuesto a la renta de 5ta categoría?',
        a: 'Tramo 1 (hasta 5 UIT): 8%; Tramo 2 (5 a 20 UIT): 14%; Tramo 3 (20 a 35 UIT): 17%; Tramo 4 (35 a 45 UIT): 20%; Tramo 5 (más de 45 UIT): 30%.',
      },
    ],
  },
  {
    path: '/conversor-notas-gpa-vigesimal',
    title: 'Conversor de Notas Vigesimal (0-20) a GPA (4.0) y ECTS Europeo - Calculando',
    description: 'Convierte tu promedio de notas universitario peruano (escala 0 a 20) a GPA 4.0 (EE.UU.), sistema europeo ECTS y escala alemana DAAD según estándares oficiales WES y Fulbright.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Conversor de Notas Vigesimal (0-20) a GPA (4.0) y ECTS Europeo</h1>
          <p>Equivalencia estandarizada de promedios universitarios peruanos a escalas internacionales WES, Fulbright y Fórmula Bávara para Alemania.</p>
        </header>
        <section>
          <h2>Metodología de Homologación Internacional</h2>
          <p>Una regla de tres directa es incorrecta porque en Perú el rango aprobatorio es 11-20, mientras que en EE.UU. es 2.0-4.0. Se emplean tablas estándar WES y la Fórmula Bávara Modificada.</p>
          <p><a href="/guias/convertir-notas-vigesimal-gpa-ects-becas">Leer guía completa: Convertir notas 0-20 a GPA 4.0 y ECTS para becas</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Por qué convertir una nota con regla de tres directa es un error?',
        a: 'Dividir entre 5 asignaría a un 10/20 un GPA de 2.0 (aprobado en EE.UU.), cuando en Perú 10 es desaprobado (F / 0.00).',
      },
    ],
  },
  {
    path: '/calculadora-cts',
    title: 'Calculadora de CTS Mayo y Noviembre 2026 (Perú) - Calculando',
    description: 'Calcula el depósito de CTS de mayo y noviembre en Perú con RMV de S/ 1,230 y Asignación Familiar de S/ 123.00 (D.S. 001-97-TR). Remuneración computable y libre retiro.',
    schemaType: 'MathSolver',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Calculadora de CTS Mayo y Noviembre 2026 (Perú)</h1>
          <p>Cálculo oficial de Compensación por Tiempo de Servicios (CTS), remuneración computable y libre disponibilidad según el D.S. N.° 001-97-TR.</p>
        </header>
        <section>
          <h2>Remuneración Computable con RMV 2026 (S/ 1,230)</h2>
          <p>La Remuneración Computable (RC) suma sueldo básico, asignación familiar (S/ 123.00 desde octubre de 2026 por D.S. N.° 015-2026-TR) y un sexto de la última gratificación. Por 6 meses completos se deposita (RC / 12) x 6.</p>
          <p>Caso resuelto (básico S/ 2,500 + asig. familiar S/ 123.00): 1/6 gratificación = S/ 437.17; RC = S/ 3,060.17; CTS semestral = S/ 1,530.09.</p>
          <p><a href="/guias/guia-cts-2026-peru-calculo-fechas-retiro">Leer guía completa: Guía CTS 2026 en Perú</a></p>
        </section>
      </article>
    `,
    faqs: [
      {
        q: '¿Cuándo se deposita la CTS en el Perú?',
        a: 'Hasta el 15 de mayo (periodo noviembre-abril) y hasta el 15 de noviembre (periodo mayo-octubre).',
      },
      {
        q: '¿Qué conceptos integran la Remuneración Computable de la CTS?',
        a: 'Sueldo básico, asignación familiar (S/ 123.00 desde octubre 2026) y un sexto de la última gratificación legal percibida.',
      },
    ],
  },
  // Dynamically add all 8 editorial guide routes
  ...allGuides.map((guide) => ({
    path: `/guias/${guide.slug}`,
    title: guide.seoTitle,
    description: guide.description,
    schemaType: 'Article',
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    contentHtml: renderGuideHtml(guide),
    faqs: guide.faqs.map((f) => ({ q: f.question, a: f.answer })),
  })),
  {
    path: '/sobre-nosotros',
    title: 'Sobre Nosotros - Calculando',
    description: 'Conoce Calculando: nuestra misión, compromiso con la privacidad absoluta, rigor matemático local y guías educativas.',
    schemaType: 'WebPage',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Sobre Calculando</h1>
          <p>Herramientas de cálculo útiles, transparentes y respaldadas por guías prácticas.</p>
        </header>
        <section>
          <h2>Propósito del Proyecto</h2>
          <p>Calculando es una suite web independiente enfocada en proveer cálculos matemáticos, académicos y financieros rápidos, precisos y explicados paso a paso. Cada herramienta combina resultados inmediatos con guías claras respaldadas por la normativa vigente.</p>
        </section>
        <section>
          <h2>Privacidad y Procesamiento Local</h2>
          <p>Todas las operaciones aritméticas se computan directamente en la memoria local de tu dispositivo. Tus notas, datos y cálculos nunca viajan a servidores externos ni se registran en bases de datos comerciales.</p>
        </section>
      </article>
    `,
  },
  {
    path: '/privacidad',
    title: 'Política de Privacidad y Cookies - Calculando',
    description: 'Política de privacidad de Calculando: procesamiento local en tu navegador, Google Analytics 4 anonimizado y cookies de Google AdSense.',
    schemaType: 'WebPage',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Política de Privacidad y Cookies</h1>
          <p>Compromiso de privacidad, procesamiento local, analítica agregada y cookies publicitarias.</p>
        </header>
        <section>
          <h2>1. Procesamiento 100% en el Navegador</h2>
          <p>Calculando procesa todas las operaciones aritméticas únicamente en la memoria local de tu navegador.</p>
        </section>
        <section>
          <h2>2. Publicidad de Terceros y Cookies (Google AdSense)</h2>
          <p>Calculando utiliza Google AdSense. Google y sus socios emplean cookies (incluida la cookie DART) para mostrar anuncios según visitas previas. Puedes inhabilitar la publicidad personalizada en Google Ads Settings (https://adssettings.google.com).</p>
        </section>
        <section>
          <h2>3. Analítica Web Agregada (Google Analytics 4)</h2>
          <p>Calculando utiliza Google Analytics 4 únicamente para medir métricas agregadas de tráfico (páginas visitadas, duración de sesión, tipo de dispositivo). GA4 nunca recibe los valores numéricos ingresados en las calculadoras.</p>
        </section>
      </article>
    `,
  },
  {
    path: '/terminos-condiciones',
    title: 'Términos y Condiciones de Uso - Calculando',
    description: 'Términos y condiciones de Calculando: herramientas matemáticas libres para uso educativo, descargo de responsabilidad y normas de uso.',
    schemaType: 'WebPage',
    contentHtml: `
      <article class="space-y-6">
        <header>
          <h1>Términos y Condiciones de Uso</h1>
          <p>Condiciones de acceso, uso y exención de responsabilidad técnica.</p>
        </header>
        <section>
          <h2>1. Aceptación y Gratuidad del Servicio</h2>
          <p>El acceso y uso de Calculando implica la aceptación plena de los presentes términos. La plataforma es de acceso libre y gratuito sin requerir registro ni pago.</p>
        </section>
        <section>
          <h2>2. Exención de Responsabilidad Técnica y Fórmulas</h2>
          <p>Las calculadoras proveen estimaciones basadas en fórmulas matemáticas estándar. Los resultados deben contrastarse siempre con sílabos oficiales, reglamentos universitarios, SUNAT y cronogramas bancarios.</p>
        </section>
      </article>
    `,
  },
];

console.log(`Generating pre-rendered static HTML files for ${routes.length} routes...`);

for (const route of routes) {
  const canonicalUrl = `https://calculando.me${route.path === '/' ? '/' : route.path}`;

  // Replace Title
  let html = baseHtml.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);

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
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );

  // Replace OpenGraph tags
  html = html.replace(
    /<meta property="og:type" content=".*?" \/>/i,
    `<meta property="og:type" content="${route.schemaType === 'Article' ? 'article' : 'website'}" />`
  );
  html = html.replace(
    /<meta property="og:title" content=".*?" \/>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content=".*?" \/>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content=".*?" \/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta name="twitter:url" content=".*?" \/>/i,
    `<meta name="twitter:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content=".*?" \/>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content=".*?" \/>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  // Remove any pre-existing ld+json block just in case
  html = html.replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  // Build single clean JSON-LD schema with id="dynamic-seo-schema"
  const primarySchema =
    route.schemaType === 'Article'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: route.title,
          url: canonicalUrl,
          description: route.description,
          inLanguage: 'es-PE',
          datePublished: route.datePublished || '2026-12-22',
          dateModified: route.dateModified || route.datePublished || '2026-12-22',
          author: {
            '@type': 'Organization',
            name: 'Calculando',
            url: 'https://calculando.me',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Calculando',
            url: 'https://calculando.me',
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': route.schemaType,
          name: route.title,
          url: canonicalUrl,
          description: route.description,
          inLanguage: 'es-PE',
        };

  const schemas = [primarySchema];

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

  const schemaScript = `\n    <script id="dynamic-seo-schema" type="application/ld+json">\n${JSON.stringify(schemas, null, 2)}\n    </script>\n`;
  html = html.replace('</head>', `${schemaScript}</head>`);

  // Inject visible semantic fallback HTML directly into <div id="root">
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
