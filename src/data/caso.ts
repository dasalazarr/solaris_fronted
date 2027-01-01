// Forma común de los casos que enseñan las piezas por enlace directo (ADR-0037, raíz). Cada pieza
// copia su caso de la plantilla del producto: el producto es la fuente.

export type CasoState = 'incumple' | 'vence' | 'validar' | 'conforme'

export type CasoItem = {
  /** Lo que se lee en la lista de huecos. */
  title: string
  /** Identificador y contexto bajo el título; los identificadores van en `ids`. */
  meta: string
  ids?: readonly string[]
  state: CasoState
  /** Sustituye la etiqueta de la regla de la ventana cuando la regla no es del cliente. */
  ruleLabel?: string
  ruleId: string
  rule: string
  /** Sustituye la etiqueta del fragmento cuando no es una exigencia, sino lo leído. */
  sourceLabel?: string
  /** El fragmento que exige o decide, con la parte marcada. */
  source: { source: string; quote: string; mark: string }
  docs: readonly { source: string; quote: string }[]
  /** Acción que Solaris retiene. Sin acción, el caso es conforme. */
  action?: string
  hold: string
}

export type CasoWindowData = {
  /** Prefijo de los identificadores del DOM y de la analítica. */
  id: string
  /** Nombre del proceso en la barra de la ventana. */
  process: string
  /** Etiquetas de la prueba: la regla, el fragmento que la exige y lo que dicen los documentos. */
  labels: { rule: string; source: string; docs: string }
  /** Evento de analítica al pulsar un hueco. */
  trackEvent: string
  cases: readonly CasoItem[]
}

export const CASO_STATE_LABEL: Record<CasoState, string> = {
  incumple: 'Incumple',
  vence: 'Vence',
  validar: 'Por validar',
  conforme: 'Conforme',
}
