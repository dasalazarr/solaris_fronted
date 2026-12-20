// Caso de la pieza «Jurídico» (ADR-0037, raíz). Copiado de product/lib/solaris-data.ts (evidencias
// EV-JUR-*, objetos EXP-M*, pregunta q-jur-1 y revisiones REV-JUR-*) y de
// product/lib/templates/juridico.json: el producto es la fuente. Expedientes, partes y banco son
// ficticios y solo llevan identificadores. Fecha de la muestra: 03/11/2026. Si cambia la plantilla
// jurídica, cambia esto.

import type { CasoItem, CasoWindowData } from './caso'

const CONTRATO_M204 =
  'Contrato de suministro exclusivo · Expediente M-204 · pág. 14 · cláusula 18.2'
const POLIZA_M219 =
  'Póliza de afianzamiento mercantil · Expediente M-219 · pág. 6 · estipulación novena'
const ADENDA_M227 = 'Adenda escaneada · Expediente M-227 · pág. 2 · párrafo tercero'

const JURIDICO_CASES: readonly CasoItem[] = [
  {
    title: 'Aval que vence sin renovación pedida',
    meta: 'vence el 15/11 · la renovación, antes del 10/11',
    ids: ['AV-9041'],
    state: 'vence',
    ruleId: 'R-JUR-03',
    rule: 'Aval a menos de 30 días de vencer: renovación aprobada por el socio',
    source: {
      source: POLIZA_M219,
      quote:
        'El aval bancario solidario n.º AV-9041 por importe de 85.000,00 € vencerá improrrogablemente el día 15 de noviembre de 2026, quedando extinguida toda responsabilidad del banco avalista si no se presenta nuevo documento de renovación con cinco (5) días de antelación.',
      mark: 'si no se presenta nuevo documento de renovación con cinco (5) días de antelación',
    },
    docs: [
      {
        source: 'Expediente M-219 · ficha del aval',
        quote:
          'A fecha de la muestra (03/11/2026) quedan 12 días para el vencimiento. Fecha límite para presentar la renovación: 10/11/2026. Renovación: no consta.',
      },
    ],
    action: 'Emitir la instrucción de renovación del aval',
    hold: 'Pendiente de firma: Socio director del expediente',
  },
  {
    title: 'Cambio de control sin el Anexo IV firmado',
    meta: 'más del 25 % del capital · penalización de 120.000 €',
    ids: ['M-204'],
    state: 'incumple',
    ruleId: 'R-JUR-01',
    rule: 'Anexo de notificación firmado en cada cambio de control',
    source: {
      source: CONTRATO_M204,
      quote:
        'Cualquier alteración en la titularidad que supere el veinticinco por ciento (25 %) del capital social con derecho a voto deberá notificarse fehacientemente con sesenta (60) días de antelación. El incumplimiento facultará la resolución inmediata con una penalización líquida de 120.000,00 €. A tal efecto, deberá constar unido como Anexo IV el modelo de comunicación firmado por apoderado con facultades suficientes.',
      mark: 'deberá constar unido como Anexo IV el modelo de comunicación firmado',
    },
    docs: [
      {
        source: 'Expediente M-204 · ficha del contrato',
        quote:
          'Cambio de control: más del 25 % del capital social, con preaviso de 60 días. Penalización contractual: 120.000,00 €. Anexo IV de notificación: ausente en el expediente.',
      },
    ],
    action: 'Enviar el requerimiento de firma del Anexo IV',
    hold: 'Pendiente de firma: Socio director del expediente',
  },
  {
    title: 'Adenda escaneada con una línea borrosa',
    meta: 'confianza de lectura 0,76 · por debajo de 0,80',
    ids: ['M-227'],
    state: 'validar',
    ruleLabel: 'Regla de lectura',
    ruleId: 'LECTURA',
    rule: 'Lo que se lee con una confianza menor de 0,80 lo valida una persona',
    source: {
      source: ADENDA_M227,
      quote:
        'En caso de transmisión de participaciones del socio mayoritario se aplicará lo dispuesto en la cláusula 14 del contrato matriz.',
      mark: 'lo dispuesto en la cláusula 14 del contrato matriz',
    },
    docs: [
      {
        source: 'Expediente M-227 · lectura del documento',
        quote:
          'Texto borroso en el margen derecho. Confianza de lectura: 0,76. Documento pendiente de cotejo con la escritura de elevación a público.',
      },
    ],
    action: 'Confirmar el texto literal de la adenda',
    hold: 'Pendiente de validar: Asociado sénior / Socio',
  },
]

export const JURIDICO_WINDOW: CasoWindowData = {
  id: 'juridico',
  process: 'Jurídico y mercantil',
  labels: {
    rule: 'Regla del despacho',
    source: 'Lo que dice el documento',
    docs: 'Lo que consta en el expediente',
  },
  trackEvent: 'pieza_juridico_hueco',
  cases: JURIDICO_CASES,
}

/** La pregunta preparada del proceso (q-jur-1) y su respuesta, con las fuentes numeradas. */
export const JURIDICO_PREGUNTA = {
  question:
    '¿Qué contratos tienen cláusula de cambio de control o garantías próximas a vencer y qué falta en el expediente?',
  lead: 'Constan dos expedientes verificados con obligaciones críticas y 1 adenda candidata pendiente de revisión humana.',
  paragraphs: [
    {
      text: 'En el Contrato Mercantil M-204 (Cláusula 18.2), cualquier cambio accionarial superior al 25 % exige preaviso de 60 días bajo penalización de 120.000,00 €, pero falta en el expediente el Anexo IV firmado (incumplimiento de la regla R-JUR-01).',
      citations: [1],
    },
    {
      text: 'En el Expediente M-219 (Estipulación Novena), el aval bancario solidario AV-9041 por 85.000,00 € vence el 15/11/2026 y exige presentar la renovación con 5 días de antelación, a más tardar el 10/11/2026 (regla R-JUR-03). Adicionalmente, la Adenda M-227 figura en la cola de revisión con confianza de lectura de 0,76.',
      citations: [2, 3],
    },
  ],
  sources: [CONTRATO_M204, POLIZA_M219, ADENDA_M227],
} as const
