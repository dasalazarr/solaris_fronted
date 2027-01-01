// Área «Calidad y exportación». Caso copiado de product/lib/seeds/agro.ts y
// product/lib/templates/agro.json (el producto es la fuente, O3); los estados son los que da su
// motor. Cadenas, entidades y personas van por letra o por rol, sin nombre (ADR-0040, raíz).

import { BASE_PATH } from '../../lib/site'
import type { AreaContent } from './tipos'

const MANUAL = 'Manual de calidad y exportación v3'
const PLAN = 'Plan de expediciones de noviembre de 2026'
const REGISTRO = 'Registro de certificados y matriz de responsables'
const ROL = 'Dirección de Calidad'

export const CALIDAD: AreaContent = {
  id: 'calidad',
  label: 'Calidad y exportación',
  href: `${BASE_PATH}/calidad-y-exportacion`,
  pageTitle: 'Solaris · Lo que tu manual exige, comprobado antes de cargar',
  process: 'Calidad',
  windowName: 'Calidad y exportación',
  docs: 6,
  hero: {
    claim: 'Lo que tu manual exige,',
    giro: 'comprobado antes de cargar.',
    sub: 'Certificados que faltan, fichas desfasadas, fechas sin confirmar. Cada uno con la página que lo exige, y retenido hasta que se resuelve.',
    proof: 'Expedición EXP-2611-07 · Canadá · falta el certificado · pág. 8',
  },
  capture: {
    policy: 'el manual',
    chapter: '5 · Expediciones',
    clause: 'Destinos del anexo B',
    actionLabel: 'Ver la expedición EXP-2611-07 en Huecos, en la demostración',
  },
  thesis: {
    claim: 'El lote está bien.',
    giro: 'El fallo, en otro documento.',
    cards: [
      {
        icon: 'carga',
        title: 'Una expedición a Canadá carga sin su certificado',
        body: 'El manual exige el certificado sanitario para ese destino. En el expediente solo hay una proforma y la lista de bultos.',
      },
      {
        icon: 'ficha',
        title: 'Una ficha hecha contra la versión anterior',
        body: 'La cadena publicó la versión 4 de su especificación. La ficha técnica sigue en la 3, en otro documento.',
      },
      {
        icon: 'escaneo',
        title: 'Una caducidad leída de un escaneo',
        body: 'El certificado ecológico se da por vigente sin que nadie confirme la fecha, aunque la lectura sea dudosa.',
      },
    ],
  },
  loop: [
    {
      step: 'Pregunta',
      code: 'Expedición EXP-2611-07',
      example: '¿Podemos cargar el 10/11 la expedición a Canadá?',
    },
    {
      step: 'Cita',
      code: `${MANUAL} · pág. 8 · apartado 5`,
      example:
        '«Ninguna expedición a un país del anexo B se carga sin su certificado sanitario de exportación adjunto al expediente.»',
    },
    {
      step: 'Regla',
      code: 'Manual de calidad · apartado 5',
      example: 'Destino en el anexo B ⇒ certificado sanitario en el expediente antes de cargar',
    },
    {
      step: 'Hueco',
      code: 'EXP-2611-07',
      example: 'Canadá está en el anexo B y el expediente no lleva el certificado sanitario.',
    },
    {
      step: 'Aprobación',
      code: 'Responsable de exportación',
      example:
        'Borrador: pedir el certificado. La carga sigue parada hasta que llegue: firmar no lo sustituye.',
    },
    {
      step: 'Registro',
      code: 'Firma del Responsable de exportación',
      example:
        'Queda con la versión del contrato y la evidencia enlazada. Repetir el paso no duplica la acción.',
    },
  ],
  pieces: {
    Proceso: 'Calidad y exportación · responde Dirección de Calidad',
    Objeto: 'Expedición EXP-2611-07 · Canadá',
    Relación: 'Lleva certificado sanitario: ninguno enlazado',
    Evidencia: 'Manual v3 · pág. 8 · apartado 5',
    Regla: 'Destino del anexo B ⇒ certificado sanitario',
    Acción: 'Pedir el certificado de EXP-2611-07',
    Revisión: 'Responsable de exportación aprueba o rechaza',
  },
  bento: {
    missing:
      'Cruza tus reglas con cada certificado, ficha y expedición, y marca el hueco antes de cargar.',
    approval: {
      id: 'CERT-IFS',
      title: 'Iniciar la renovación del IFS Food',
      figure: 'Caduca el 22/11/2026',
      checks: ['Suplente del dossier designado', 'Regla R-AGR-01 evaluada'],
    },
    extra: {
      icon: 'fecha',
      title: 'Lo que vence, con margen',
      body: 'Señala cada certificado en cuanto entra en el plazo de renovación que fija tu manual.',
      chip: 'IFS Food · 19 días',
    },
  },
  video: {
    file: 'calidad-y-exportacion',
    claim: 'Un proceso entero,',
    giro: 'de la pregunta a la firma.',
    sub: 'Una pregunta, los huecos del proceso y una firma. Noventa segundos con las pantallas del producto.',
    label: 'Película de Solaris para calidad y exportación',
    duration: '1 min 32 s',
    chapters: [
      {
        title: 'Apertura',
        lines: [
          'Cada cadena y cada país piden algo distinto.',
          'Solaris lo revisa antes de cargar.',
        ],
      },
      {
        title: 'El problema',
        lines: [
          'El lote está bien. El fallo está en otro documento. Y solo se ve cruzándolos.',
          'Se adelanta el plan de expediciones: Canadá, sin certificado sanitario.',
        ],
      },
      {
        title: '01 · Cruza',
        lines: [
          'Preguntas: «¿Podemos cargar el 10/11 la expedición a Canadá?». Solaris responde que no, con dos citas.',
          'Abre la página 8 del manual y marca la frase exacta. La regla R-AGR-03 se evalúa siempre igual.',
          'Preguntas quién sustituye a la persona del dossier de la denominación de origen: no consta, y lo dice.',
        ],
      },
      {
        title: '02 · Detecta',
        lines: [
          'Al abrir el proceso cruza cada regla con cada certificado, ficha y expedición.',
          'Una fecha leída de un escaneo, con confianza 0,74, no se da por cumplida hasta que alguien la valide.',
          'Cinco huecos, cada uno con su regla y la página del manual que lo exige.',
        ],
      },
      {
        title: '03 · Firma',
        lines: [
          'Exportación intenta aprobar la renovación del IFS Food y no puede: la regla exige a Dirección de Calidad.',
          'Calidad edita el borrador, lo aprueba y queda registrado quién, qué versión y qué evidencia.',
          'El hueco se cierra: de cinco a cuatro.',
        ],
      },
    ],
  },
  demo: {
    claim: 'Míralo en un proceso',
    giro: 'que ya tienes.',
    sub: 'Pregunta por la expedición, explórala, revisa los huecos y aprueba la renovación con el rol que exige el manual.',
    qa: [
      {
        question: '¿Podemos cargar el 10/11 la expedición a Canadá?',
        answer:
          'No. Canadá está en el anexo B y el manual no permite cargar sin el certificado sanitario de exportación [1]. El expediente de EXP-2611-07 solo lleva una factura proforma y la lista de bultos [2].',
        citations: [
          {
            n: 1,
            doc: MANUAL,
            page: 8,
            section: 'apartado 5',
            quote:
              'Ninguna expedición a un país del anexo B se carga sin su certificado sanitario de exportación adjunto al expediente.',
            mark: 'se carga sin su certificado sanitario de exportación',
          },
          {
            n: 2,
            doc: PLAN,
            page: 1,
            section: 'EXP-2611-07',
            quote:
              'EXP-2611-07. Destino: Canadá (anexo B). Carga: 10/11/2026. Documentos: factura proforma y lista de bultos.',
            mark: 'Documentos: factura proforma y lista de bultos',
          },
        ],
        // REV-AGR-03 es un bloqueo: firmar no libera la carga (product/lib/seeds/agro.ts).
        action: {
          rule: 'R-AGR-03',
          text: 'carga retenida hasta que llegue el certificado',
          tab: 'Huecos',
        },
      },
      {
        question: '¿Qué certificado caduca antes y cuánto margen queda?',
        answer:
          'El IFS Food: caduca el 22/11/2026, dentro de 19 días [1]. Con menos de 30, el manual exige que Dirección de Calidad apruebe el inicio de la renovación [2].',
        citations: [
          {
            n: 1,
            doc: REGISTRO,
            page: 1,
            section: 'fila 1',
            quote: 'IFS Food v8, nivel superior. […] Válido hasta el 22/11/2026.',
            mark: 'Válido hasta el 22/11/2026',
          },
          {
            n: 2,
            doc: MANUAL,
            page: 5,
            section: 'apartado 3',
            quote:
              'Con menos de 30 días hasta la caducidad de un certificado, la Dirección de Calidad aprueba el inicio de la renovación y avisa a las cadenas que lo exigen.',
            mark: 'la Dirección de Calidad aprueba el inicio de la renovación',
          },
        ],
        action: {
          rule: 'R-AGR-01',
          text: 'requiere aprobación de Dirección de Calidad',
          tab: 'Revisar',
        },
      },
      {
        question: '¿Quién sustituye a la persona del dossier de la denominación de origen?',
        answer:
          'No consta. La matriz de responsables deja el suplente sin designar [1], y el manual exige uno en cada dossier permanente [2]. Ningún documento nombra a otra persona, así que Solaris no propone a nadie.',
        citations: [
          {
            n: 1,
            doc: REGISTRO,
            page: 2,
            section: 'fila 3',
            quote:
              'Certificación de denominación de origen. […] Válida hasta el 30/06/2027. […] Suplente: sin designar.',
            mark: 'Suplente: sin designar',
          },
          {
            n: 2,
            doc: MANUAL,
            page: 11,
            section: 'apartado 7',
            quote:
              'Cada dossier permanente tiene una persona responsable y una persona suplente que lo conoce y tiene acceso a toda su documentación.',
            mark: 'una persona suplente que lo conoce',
          },
        ],
      },
    ],
    gapsTitle: 'Huecos detectados · Calidad y exportación',
    gapsNote: '5 reglas evaluadas por el motor en 9 objetos',
    gaps: [
      {
        id: 'EXP-2611-07',
        title: 'Expedición a Canadá sin certificado sanitario: firmar no la libera',
        rule: 'R-AGR-03',
        ref: 'Manual de calidad v3 · pág. 8 · apartado 5',
        severity: 'bloqueo',
      },
      {
        id: 'REF-101',
        title: 'Ficha técnica hecha contra la versión 3; la cadena va por la 4',
        rule: 'R-AGR-02',
        ref: 'Manual de calidad v3 · pág. 5 · apartado 4',
        severity: 'bloqueo',
      },
      {
        id: 'CERT-IFS',
        title: 'IFS Food caduca el 22/11/2026: falta aprobar la renovación',
        rule: 'R-AGR-01',
        ref: 'Manual de calidad v3 · pág. 5 · apartado 3',
        severity: 'aprobacion',
      },
      {
        id: 'CERT-DO',
        title: 'Dossier de la denominación de origen sin suplente',
        rule: 'R-AGR-05',
        ref: 'Manual de calidad v3 · pág. 11 · apartado 7',
        severity: 'bloqueo',
      },
      {
        id: 'CERT-ECO',
        title: 'Caducidad del certificado ecológico, pendiente de validar',
        rule: 'R-AGR-01',
        ref: 'Registro de certificados · fila 2 · copia escaneada',
        severity: 'validar',
      },
      {
        id: 'EXP-2611-03',
        title: 'Expedición a México con su certificado sanitario',
        rule: 'R-AGR-03',
        ref: 'Plan de expediciones · pág. 1',
        severity: 'cumplido',
      },
    ],
    pendingData:
      'CERT-ECO · caducidad 31/03/2027: lectura de un escaneo con confianza 0,74 (< 0,80). No cuenta como cumplida hasta que una persona la valide.',
    object: {
      id: 'EXP-2611-07',
      type: 'Expedición',
      title: 'Expedición a Canadá',
      relation: 'Lleva certificado sanitario: ninguno enlazado',
      attributes: [
        {
          label: 'País de destino',
          value: 'Canadá',
          source: 'Plan de expediciones · pág. 1',
          rule: 'Dato del expediente',
        },
        {
          label: 'Exige certificado sanitario',
          value: 'Sí, está en el anexo B',
          source: 'Plan de expediciones · pág. 1',
          rule: 'Lo usa el motor',
        },
        {
          label: 'Fecha de carga',
          value: '10/11/2026',
          source: 'Plan de expediciones · pág. 1',
          rule: 'Dato del expediente',
        },
      ],
      crossCheck: [{ rule: 'R-AGR-03', state: 'Incumplida' }],
    },
    log: [
      {
        time: '02/11 08:46',
        text: 'CERT-ECO · caducidad leída de un escaneo, queda como candidata (confianza 0,74 < 0,80)',
      },
      {
        time: '02/11 08:45',
        text: 'R-AGR-03 evaluada · carga de EXP-2611-07 parada por falta de certificado sanitario',
      },
    ],
    // Borrador copiado de REV-AGR-01.
    review: {
      id: 'CERT-IFS',
      rule: 'R-AGR-01',
      title: 'Iniciar la renovación del IFS Food',
      figure: 'Caduca el 22/11/2026',
      facts: [
        { label: 'Regla', value: 'R-AGR-01', mono: true },
        { label: 'Margen', value: '19 días (mínimo: 30)' },
        { label: 'Aprobador', value: ROL },
        { label: 'Fuente', value: 'Manual v3 · pág. 5 · apartado 3', mono: true },
      ],
      role: ROL,
      otherRole: 'Responsable de exportación',
      draft:
        'SOLICITUD DE RENOVACIÓN — IFS Food v8\nReferencia: Manual de calidad y exportación, apartado 3 (Regla R-AGR-01)\nEl certificado vence el 22/11/2026. Pedimos a la entidad certificadora la primera fecha disponible para la auditoría de renovación y avisamos a las Cadenas A y B.',
    },
    guide: {
      question: 1,
      claim: 'El IFS Food caduca en 19 días',
      giro: 'y nadie ha pedido la auditoría.',
      sub: 'Con menos de 30 días, tu manual exige que Dirección de Calidad apruebe la renovación. Pregunta, revisa los huecos y apruébala con el rol que exige la regla.',
      welcome:
        'Con menos de 30 días, tu manual exige que Dirección de Calidad apruebe la renovación. En tres pasos verás cómo Solaris lo detecta y deja que la apruebe solo quien debe.',
      steps: [
        {
          title: 'Encuentra la regla',
          hint: 'La respuesta cita el apartado del manual que exige la aprobación. Ábrela en Revisar.',
        },
        {
          title: 'Intenta aprobarla',
          hint: 'Estás como Responsable de exportación: la regla no te deja aprobar. Cambia el rol a Dirección de Calidad.',
        },
        { title: 'Apruébala', hint: 'Ahora sí. Revisa el borrador y apruébalo.' },
      ],
      done: 'La renovación queda aprobada por quien exige el manual, y registrado quién, con qué rol y por qué apartado.',
    },
  },
  faq: [
    {
      q: '¿Sabe Solaris qué exige cada país o cada cadena?',
      a: 'No. Comprueba las reglas que escribimos contigo a partir de tu manual y de las especificaciones de tus clientes. Si algo no está en tus documentos, responde «no consta».',
    },
    {
      q: '¿Dónde están mis datos?',
      a: 'En la instalación local, que preparamos contigo durante el piloto, los documentos se quedan en tu empresa y no salen de ella. La demostración está en la nube y nunca usa documentos tuyos.',
    },
    {
      q: '¿Qué modelo usa?',
      a: 'En la demostración, Gemini de Google: no escribas en ella datos tuyos. En la instalación local, un modelo de pesos abiertos que se ejecuta en un equipo de tu empresa. El modelo lee y redacta; si algo cumple o no, lo decide una regla escrita.',
    },
    {
      q: '¿Qué pasa si se equivoca?',
      a: 'Cada respuesta cita documento, página y párrafo, así que puedes comprobarla en un clic. Y Solaris no ejecuta nada por su cuenta: toda acción requiere la aprobación de una persona y queda registrada.',
    },
    {
      q: '¿Lee documentos escaneados?',
      a: 'Todavía no: empezamos por PDF con texto. La demostración enseña qué pasará con una lectura dudosa: no cuenta para ninguna regla hasta que alguien la valida.',
    },
    {
      q: '¿Cuánto cuesta?',
      a: 'Depende del proceso y del alcance. El diagnóstico termina con una propuesta de precio cerrado para el piloto y la instalación.',
    },
    {
      q: '¿Sustituye a mi ERP o a mi programa de calidad?',
      a: 'No. Lee los documentos y las reglas que los rodean y señala lo que no cuadra. Tus registros se quedan donde están.',
    },
  ],
  closingNote: 'Solaris no certifica el cumplimiento de ninguna norma ni sustituye a tu auditoría.',
}
