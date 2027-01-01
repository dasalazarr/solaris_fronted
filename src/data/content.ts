// Textos comunes a toda la landing. Lo que cambia entre Compras y Calidad está en data/areas.

import type { AreaId } from './areas/tipos'

export type NavLink = { label: string; href: string }

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Cómo funciona', href: '#producto' },
  { label: 'Vídeo', href: '#video' },
  { label: 'Demo', href: '#demo' },
  { label: 'Procesos', href: '#procesos' },
  { label: 'Visión', href: '#vision' },
  { label: 'Preguntas', href: '#preguntas' },
]

export const PROCESSES = ['Compras', 'Jurídico', 'Calidad', 'EUDR', 'Otro'] as const

/** Quién escribe. Coincide con PERFILES de product/lib/solicitud.ts. */
export const PROFILES = [
  { id: 'cliente', label: 'Cliente' },
  { id: 'aliado', label: 'Aliado o consultora' },
  { id: 'inversor', label: 'Inversor' },
] as const
export type Profile = (typeof PROFILES)[number]['id']

// «Hoy · En tu piloto · Visión» (ADR-0009, ADR-0013). Fuente: docs/fundacional.md §6 (raíz).
// Hoy = existe en el producto; En tu piloto = solo lo comprometido para el piloto, sin
// fechas; Visión = hipótesis de la Visión v2 del PRD, siempre rotuladas.
export const ROADMAP_UPDATED = 'noviembre 2026'
export const ROADMAP = [
  {
    id: 'hoy',
    label: 'Hoy',
    note: 'Pruébalo en la demostración',
    items: [
      'Citas con documento, página y fragmento literal.',
      'Reglas que evalúa el código, siempre igual.',
      'Huecos: lo que incumple, lo que falta y el dato sin evidencia.',
      'Aprobación por el rol que exige la regla, con registro exportable.',
      'Importe expuesto: la suma de lo retenido, cada importe con su cita.',
      'Tiempo de cada revisión, para medir el antes y el después de un piloto.',
    ],
  },
  {
    id: 'siguiente',
    label: 'En tu piloto',
    note: 'Lo preparamos contigo para el primer piloto',
    items: [
      'Instalación en tu organización, sin salida a internet, con tus documentos reales.',
      'El contrato del proceso, adaptado a tus normas.',
      'Registro permanente de aprobaciones.',
    ],
  },
  {
    id: 'vision',
    label: 'Visión',
    note: 'Por validar; no forman parte de la oferta',
    items: [
      'Modelos por proceso: cada proceso usa el modelo que mejor rinde con sus documentos.',
      'Federación entre procesos: Compras consulta a Calidad por el certificado de un proveedor sin mezclar sus contratos.',
    ],
  },
] as const

type Pack = {
  name: string
  line: string
  status: string
  /** Área de la portada con su demo. Sin ella, se pide la demostración. */
  area: AreaId | null
  process: string
  tone: 'solar' | 'lavanda' | 'salvia' | 'niebla'
  icon: 'cart' | 'scale' | 'shield' | 'map'
}

export const PACKS: readonly Pack[] = [
  {
    name: 'Compras',
    line: 'Cruza ofertas, certificados de proveedor y umbrales de firma antes de emitir el pedido.',
    status: 'Demo en esta página',
    area: 'compras',
    process: 'Compras',
    tone: 'solar',
    icon: 'cart',
  },
  {
    // Sustituye a «Calidad IFS Food» desde el 31/12/2026: el IFS es uno de los certificados de este
    // proceso (product/lib/templates/agro.json).
    name: 'Calidad y exportación',
    line: 'Cruza certificados, fichas técnicas y expediciones con tu manual de calidad antes de cargar.',
    status: 'Demo en esta página',
    area: 'calidad',
    process: 'Calidad',
    tone: 'salvia',
    icon: 'shield',
  },
  {
    name: 'Jurídico y mercantil',
    line: 'Detecta vencimientos, anexos sin firmar y cláusulas de cambio de control en cada expediente.',
    status: 'Bajo petición',
    area: null,
    process: 'Jurídico',
    tone: 'lavanda',
    icon: 'scale',
  },
  {
    name: 'Diligencia EUDR',
    line: 'Comprueba la geolocalización de cada parcela antes de emitir la declaración de diligencia.',
    status: 'Bajo petición',
    area: null,
    process: 'EUDR',
    tone: 'niebla',
    icon: 'map',
  },
]

export const STEPS = [
  {
    title: 'Diagnóstico',
    body: 'Revisamos un proceso, sus documentos y sus reglas.',
  },
  {
    title: 'Piloto con tu caso real',
    body: 'Revisamos contigo tus expedientes con tus normas escritas como reglas. Tus documentos no entran en Solaris hasta la instalación.',
  },
  {
    title: 'Instalación',
    body: 'En tu organización, sin que los documentos salgan de ella.',
  },
  {
    title: 'Acompañamiento',
    body: 'Ajustamos reglas y vistas a medida que el proceso cambia.',
  },
]

export type FaqItem = { q: string; a: string; pendienteRevision?: boolean }

const FAQ_ALL: FaqItem[] = [
  {
    q: '¿Dónde están mis datos?',
    a: 'En la instalación local, que preparamos contigo durante el piloto, los documentos se quedan en tu organización y no salen de ella. La demostración está en la nube y nunca usa documentos tuyos.',
  },
  {
    q: '¿Qué modelo usa?',
    a: 'En la demostración, Gemini de Google: no escribas en ella datos tuyos. En la instalación local, un modelo de pesos abiertos que se ejecuta en un equipo de tu organización; te indicamos cuál y por qué durante el diagnóstico, según tu volumen de documentos.',
  },
  {
    q: '¿Qué pasa si se equivoca?',
    a: 'Cada respuesta cita documento, página y párrafo, así que puedes comprobarla en un clic. Y Solaris no ejecuta nada por su cuenta: toda acción requiere la aprobación de una persona y queda registrada.',
  },
  {
    q: '¿Necesito comprar hardware?',
    a: 'Depende del volumen. Muchas organizaciones pueden usar un equipo que ya tienen; si no es así, te lo indicamos en el diagnóstico antes de cualquier compromiso.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende del proceso y del alcance. El diagnóstico termina con una propuesta de precio cerrado para el piloto y la instalación.',
  },
  {
    q: '¿Sustituye a mi ERP?',
    a: 'No. Solaris lee los documentos y las reglas que rodean a tu ERP y señala lo que no cuadra. Tu ERP sigue siendo el sistema de registro.',
  },
  {
    q: '¿Cómo encaja con el RGPD y el secreto profesional?',
    a: 'Con la instalación local, los datos no se ceden a terceros ni salen de tu organización. [Respuesta pendiente de revisión jurídica.]',
    pendienteRevision: true,
  },
]

/** Solo se publica lo revisado: una respuesta pendiente de revisión jurídica no sale en la web. */
export const FAQ = FAQ_ALL.filter((f) => !f.pendienteRevision)
