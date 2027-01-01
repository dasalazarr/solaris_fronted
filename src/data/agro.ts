// Caso de la pieza «Calidad y exportación» (ADR-0037, raíz). Copiado de product/lib/seeds/agro.ts y
// product/lib/templates/agro.json: el producto es la fuente. Empresa, cadenas, entidades y personas
// son ficticias. Si cambia la plantilla agro, cambia esto.

import { BASE_PATH } from '../lib/site'
import type { CasoItem, CasoWindowData } from './caso'
import type { FaqItem, NavLink } from './content'

export const AGRO_COMPANY = 'Conservas Ficticias Zalduna'

const MANUAL_EXPEDICIONES = {
  source: 'Manual de calidad y exportación v3 · apartado 5 · pág. 8',
  quote:
    'Ninguna expedición a un país del anexo B se carga sin su certificado sanitario de exportación adjunto al expediente.',
  mark: 'se carga sin su certificado sanitario de exportación',
}

const AGRO_CASES: readonly CasoItem[] = [
  {
    title: 'Expedición a Canadá sin certificado sanitario',
    meta: 'carga el 10/11 · país del anexo B',
    ids: ['EXP-2611-07'],
    state: 'incumple',
    ruleId: 'R-AGR-03',
    rule: 'Certificado sanitario en expediciones al anexo B',
    source: MANUAL_EXPEDICIONES,
    docs: [
      {
        source: 'Plan de expediciones de noviembre de 2026 · pág. 1',
        quote:
          'EXP-2611-07. Destino: Canadá (anexo B). Carga: 10/11/2026. Documentos: factura proforma y lista de bultos.',
      },
    ],
    // REV-AGR-03 es un bloqueo (product/lib/exposure.ts, HOLD_BY_DOCUMENT): firmar no libera la carga.
    action: 'Confirmar la carga al transportista',
    hold: 'Retenida hasta que llegue el certificado: firmar no la libera',
  },
  {
    title: 'Ficha del pimiento hecha contra la versión 3',
    meta: 'la Cadena Ficticia Norte va por la versión 4',
    ids: ['REF-101'],
    state: 'incumple',
    ruleId: 'R-AGR-02',
    rule: 'Ficha técnica al día con la especificación del cliente',
    source: {
      source: 'Manual de calidad y exportación v3 · apartados 3 y 4 · pág. 5',
      quote:
        'Cada ficha técnica se elabora contra la versión vigente de la especificación de la cadena; si la cadena publica una versión nueva, la referencia no se sirve hasta actualizar la ficha.',
      mark: 'la referencia no se sirve hasta actualizar la ficha',
    },
    docs: [
      {
        source: 'Fichas técnicas de producto · pág. 2',
        quote:
          'REF-101, pimiento asado en tiras 390 g. Elaborada conforme a la especificación de la Cadena Ficticia Norte, versión 3.',
      },
      {
        source: 'Especificación de la Cadena Ficticia Norte v4 · pág. 1',
        quote:
          'Versión 4, publicada el 15/09/2026. Cambios respecto a la versión 3: nuevo límite de sodio por 100 g y declaración obligatoria del origen de la materia prima.',
      },
    ],
    action: 'Actualizar la ficha REF-101',
    hold: 'Pendiente de firma: Dirección de Calidad',
  },
  {
    title: 'IFS Food vence el 22/11, sin auditoría pedida',
    meta: 'Registro de certificados · fila 1',
    state: 'vence',
    ruleId: 'R-AGR-01',
    rule: 'Certificados con margen para renovar',
    source: {
      source: 'Manual de calidad y exportación v3 · apartados 3 y 4 · pág. 5',
      quote:
        'Con menos de 30 días hasta la caducidad de un certificado, la Dirección de Calidad aprueba el inicio de la renovación y avisa a las cadenas que lo exigen.',
      mark: 'la Dirección de Calidad aprueba el inicio de la renovación',
    },
    docs: [
      {
        source: 'Registro de certificados y matriz de responsables · fila 1',
        quote:
          'IFS Food v8, nivel superior. Entidad: Certificadora Ficticia Iberia. Válido hasta el 22/11/2026. Auditoría de renovación: sin fecha solicitada.',
      },
    ],
    action: 'Iniciar la renovación y avisar a las cadenas',
    hold: 'Pendiente de firma: Dirección de Calidad',
  },
  {
    title: 'Dossier de la D.O. sin suplente',
    meta: 'quien lo lleva se jubila en 2027',
    state: 'incumple',
    ruleId: 'R-AGR-05',
    rule: 'Ningún dossier depende de una sola persona',
    source: {
      source: 'Manual de calidad y exportación v3 · apartado 7 · pág. 11',
      quote:
        'Cada dossier permanente tiene una persona responsable y una persona suplente que lo conoce y tiene acceso a toda su documentación.',
      mark: 'una persona suplente que lo conoce',
    },
    docs: [
      {
        source: 'Registro de certificados y matriz de responsables · fila 3',
        quote:
          'Certificación de denominación de origen. Consejo Regulador Ficticio. Responsable del dossier: Persona Ficticia G. Suplente: sin designar. Nota: Persona Ficticia G se jubila en 2027.',
      },
    ],
    action: 'Designar suplente del dossier',
    hold: 'Pendiente de firma: Gerencia',
  },
  {
    title: 'Certificado ecológico leído de un escaneo',
    meta: 'confianza de lectura 0,74 · por debajo de 0,80',
    state: 'validar',
    ruleLabel: 'Regla de lectura',
    ruleId: 'LECTURA',
    rule: 'Lo que se lee con una confianza menor de 0,80 lo valida una persona',
    sourceLabel: 'Lo que se ha leído',
    source: {
      source: 'Registro de certificados y matriz de responsables · fila 2 (copia escaneada)',
      quote:
        'Certificado de producción ecológica. Operador: Conservas Ficticias Zalduna, S.L. Válido hasta el 31/03/2O27.',
      mark: 'Válido hasta el 31/03/2O27',
    },
    docs: [
      {
        source: 'Registro de certificados · nota de la lectura',
        quote: 'La fecha se ha leído del escaneo: la «O» del año puede ser un cero.',
      },
    ],
    action: 'Validar la fecha de caducidad',
    hold: 'Pendiente de validar: Dirección de Calidad',
  },
  {
    title: 'Expedición a México con su certificado',
    meta: 'certificado adjunto',
    ids: ['EXP-2611-03', 'CSE-2611-03'],
    state: 'conforme',
    ruleId: 'R-AGR-03',
    rule: 'Certificado sanitario en expediciones al anexo B',
    source: MANUAL_EXPEDICIONES,
    docs: [
      {
        source: 'Plan de expediciones de noviembre de 2026 · pág. 1',
        quote:
          'EXP-2611-03. Destino: México (anexo B). Carga: 06/11/2026. Documentos: certificado sanitario CSE-2611-03 adjunto.',
      },
    ],
    hold: 'Conforme: no hace falta ninguna firma',
  },
]

export const AGRO_WINDOW: CasoWindowData = {
  id: 'agro',
  process: 'Calidad y exportación',
  labels: {
    rule: 'Regla del manual',
    source: 'Lo que exige tu manual',
    docs: 'Lo que dicen tus documentos',
  },
  trackEvent: 'pieza_calidad_hueco',
  cases: AGRO_CASES,
}

/** Menú de la página. El último enlace vuelve a la portada. */
export const AGRO_NAV: readonly NavLink[] = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Vídeo', href: '#video' },
  { label: 'Confianza', href: '#confianza' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Otros procesos', href: `${BASE_PATH}#procesos` },
]

export const AGRO_FAQ: readonly FaqItem[] = [
  {
    q: '¿Sabe Solaris qué exige cada país o cada cadena?',
    a: 'No. Comprueba las reglas que escribimos contigo a partir de tu manual y de las especificaciones de tus clientes. Si algo no está en tus documentos, responde «no consta».',
  },
  {
    q: '¿Usa inteligencia artificial?',
    a: 'Sí, para leer y redactar. Si algo cumple o no, lo decide una regla escrita: con los mismos datos, el resultado es siempre el mismo. La demo usa Gemini, de Google, solo con datos de muestra.',
  },
  {
    q: '¿Dónde se quedan mis documentos?',
    a: 'En el piloto, en un equipo de tu empresa y sin salir a internet. La demo está en la nube y solo usa datos de muestra: no te pedimos ningún documento para verla.',
  },
  {
    q: '¿Lee documentos escaneados?',
    a: 'Todavía no: empezamos por PDF con texto. El caso de muestra enseña qué pasará con una lectura dudosa: no cuenta para ninguna regla hasta que alguien la valida.',
  },
  {
    q: '¿Sustituye a mi ERP o a mi programa de calidad?',
    a: 'No. Lee los documentos que los rodean y señala lo que no cuadra. Tus registros se quedan donde están.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende del proceso y del alcance. Antes de empezar el piloto tienes un precio cerrado.',
  },
]
