// Molde común de las áreas de la portada (ADR-0040, raíz): las mismas secciones y el mismo orden
// para todas; cada área rellena su caso, sus textos, su demo y su vídeo. Una sección nueva se añade
// aquí y el compilador obliga a escribirla en las dos.

import type { FaqItem } from '../content'

export type AreaId = 'compras' | 'calidad'

/** Las siete primitivas de la ontología. */
export type Primitive =
  'Proceso' | 'Objeto' | 'Relación' | 'Evidencia' | 'Regla' | 'Acción' | 'Revisión'

export type LoopNode = {
  step: 'Pregunta' | 'Cita' | 'Regla' | 'Hueco' | 'Aprobación' | 'Registro'
  code: string
  example: string
}

export type Citation = {
  n: number
  doc: string
  page: number
  section: string
  quote: string
  /** Part of the quote that gets the evidence highlight. */
  mark: string
}

export type DemoAnswer = {
  question: string
  answer: string
  citations: Citation[]
  /** Regla que la respuesta activa y pantalla que la resuelve. Sin `tab`, no se abre nada. */
  action?: { rule: string; text: string; tab?: 'Revisar' | 'Huecos' }
}

export type Gap = {
  id: string
  title: string
  rule: string
  ref: string
  severity: 'bloqueo' | 'aprobacion' | 'sin_evidencia' | 'validar' | 'cumplido'
}

export type AreaContent = {
  id: AreaId
  /** Texto de la cápsula. */
  label: string
  /** Dirección propia: la cápsula la pone en la barra sin recargar, y se puede compartir. */
  href: string
  pageTitle: string
  /** Uno de PROCESSES: el que queda marcado en el formulario. */
  process: string
  /** Nombre del proceso en la barra de la ventana. */
  windowName: string
  docs: number
  hero: {
    claim: string
    giro: string
    sub: string
    /** Prueba tangible del mismo caso que enseña la captura. */
    proof: string
  }
  /** Lo que la captura del hero enseña y no está en `demo.qa[0]`. */
  capture: {
    policy: string
    chapter: string
    clause: string
    actionLabel: string
  }
  thesis: {
    claim: string
    giro: string
    cards: readonly {
      icon: 'firma' | 'caducado' | 'escaneo' | 'carga' | 'ficha'
      title: string
      body: string
    }[]
  }
  loop: readonly LoopNode[]
  pieces: Record<Primitive, string>
  bento: {
    missing: string
    approval: { id: string; title: string; figure: string; checks: readonly string[] }
    extra: { icon: 'importe' | 'fecha'; title: string; body: string; chip: string }
  }
  video: {
    file: string
    claim: string
    giro: string
    sub: string
    label: string
    duration: string
    /** Alternativa en texto: la película no tiene voz. */
    chapters: readonly { title: string; lines: readonly string[] }[]
  }
  demo: {
    claim: string
    giro: string
    sub: string
    qa: readonly DemoAnswer[]
    gaps: readonly Gap[]
    gapsTitle: string
    gapsNote: string
    pendingData: string
    object: {
      id: string
      type: string
      title: string
      relation: string
      attributes: readonly { label: string; value: string; source: string; rule: string }[]
      crossCheck: readonly { rule: string; state: string }[]
    }
    log: readonly { time: string; text: string }[]
    review: {
      /** Hueco que cierra la aprobación: `gaps` con este id y esta regla. */
      id: string
      rule: string
      title: string
      figure: string
      facts: readonly { label: string; value: string; mono?: boolean }[]
      role: string
      otherRole: string
      draft: string
    }
    /** Recorrido de la página propia de la demo (/solaris/demo). */
    guide: {
      /** Pregunta de la que parte: la que lleva a Revisar. */
      question: number
      claim: string
      giro: string
      sub: string
      welcome: string
      steps: readonly { title: string; hint: string }[]
      done: string
    }
  }
  faq: readonly FaqItem[]
  /** Aviso propio del área bajo el cierre. */
  closingNote?: string
}
