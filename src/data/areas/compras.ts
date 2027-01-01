// Área «Compras y finanzas». Caso copiado de product/lib/solaris-data.ts (el producto es la fuente,
// O3); los estados son los que da su motor (product/tests/rules-engine.test.ts). Los proveedores van
// por identificador, sin nombre (ADR-0040, raíz).

import { BASE_PATH } from '../../lib/site'
import { FAQ } from '../content'
import type { AreaContent } from './tipos'

const POLITICA = 'Política Corporativa de Compras y Gasto v3.2'
const SOLICITUD_PC0412 = 'Solicitud de Pedido PC-0412'
const ROL = 'Dirección financiera'

export const COMPRAS: AreaContent = {
  id: 'compras',
  label: 'Compras y finanzas',
  href: BASE_PATH,
  pageTitle: 'Solaris · Lo que tu política exige, comprobado antes de salir',
  process: 'Compras',
  windowName: 'Proceso de compra',
  docs: 5,
  hero: {
    claim: 'Lo que tu política exige,',
    giro: 'comprobado antes de salir.',
    sub: 'Firmas que faltan, certificados caducados, datos sin confirmar. Cada uno con la página que lo exige, y retenido hasta que se resuelve.',
    proof: 'Pedido PC-0412 · 18.450 € · falta la firma · pág. 4',
  },
  capture: {
    policy: 'la política',
    chapter: '2 · Autorizaciones previas',
    clause: '2.1 · Umbrales',
    actionLabel: 'Abrir el pedido PC-0412 en Revisar, en la demostración',
  },
  thesis: {
    claim: 'El pedido está bien.',
    giro: 'El fallo, en otro documento.',
    cards: [
      {
        icon: 'firma',
        title: 'Un pedido de 18.450 € sale sin la firma',
        body: 'La política exige la de Dirección financiera por encima de 15.000 €. Nadie la ha dado.',
      },
      {
        icon: 'caducado',
        title: 'Un proveedor con el certificado caducado',
        body: 'Recibe un pedido de 9.200 €. El certificado de Hacienda venció hace semanas, en otro documento.',
      },
      {
        icon: 'escaneo',
        title: 'Una cifra leída de un escaneo',
        body: 'Entra en la cuenta sin que nadie la confirme, aunque la lectura sea dudosa.',
      },
    ],
  },
  loop: [
    {
      step: 'Pregunta',
      code: 'Pedido PC-0412',
      example: '¿Por qué está retenido el pedido PC-0412 y qué falta para emitirlo?',
    },
    {
      step: 'Cita',
      code: `${POLITICA} · pág. 4 · § 2.1`,
      example:
        '«Todo pedido de compra cuyo importe neto supere los quince mil euros (15.000,00 €) requerirá la firma de aprobación expresa de la Dirección Financiera…»',
    },
    {
      step: 'Regla',
      code: 'Política de compras · § 2.1',
      example: 'Importe neto > 15.000 € ⇒ firma de Dirección financiera antes de emitir',
    },
    {
      step: 'Hueco',
      code: 'PC-0412',
      example:
        'Tiene sus 3 ofertas, pero supera 15.000 € y falta la firma de Dirección financiera.',
    },
    {
      step: 'Aprobación',
      code: ROL,
      example: 'Borrador: emitir la orden de compra PC-0412. Aprueba o rechaza ese rol, nadie más.',
    },
    {
      step: 'Registro',
      code: 'Firma de Dirección financiera',
      example:
        'Queda con la versión del contrato y la evidencia enlazada. Repetir el paso no duplica la acción.',
    },
  ],
  pieces: {
    Proceso: 'Compras · responde Dirección financiera',
    Objeto: 'Pedido PC-0412 · 18.450,00 €',
    Relación: 'Emitido al proveedor PROV-018',
    Evidencia: 'Política v3.2 · pág. 4 · § 2.1',
    Regla: 'Más de 15.000 € ⇒ firma',
    Acción: 'Emitir la orden de compra PC-0412',
    Revisión: 'Dirección financiera aprueba o rechaza',
  },
  bento: {
    missing: 'Cruza tus reglas con cada pedido y marca el hueco antes de que llegue a auditoría.',
    approval: {
      id: 'PC-0412',
      title: 'Válvulas DN80 INOX · PROV-018',
      figure: '18.450,00 €',
      checks: ['Tres ofertas comparativas', 'Regla R-03 evaluada'],
    },
    extra: {
      icon: 'importe',
      title: 'Importe expuesto',
      body: 'Suma lo retenido, cada importe con la página de la que sale. En este proceso, dos pedidos.',
      chip: '27.650,00 €',
    },
  },
  video: {
    file: 'compras-y-finanzas',
    claim: 'Un proceso entero,',
    giro: 'de la pregunta a la firma.',
    sub: 'Una pregunta, los huecos del proceso y una firma. Noventa segundos con las pantallas del producto.',
    label: 'Película de Solaris para compras y finanzas',
    duration: '1 min 32 s',
    chapters: [
      {
        title: 'Apertura',
        lines: [
          'Las empresas no necesitan más chatbots.',
          'Necesitan que sus procesos tengan contrato.',
        ],
      },
      {
        title: 'El problema',
        lines: [
          'Tus reglas están claras. Cruzar cada documento a mano consume horas. Y el hueco aparece cuando llega la auditoría.',
          'Se adelanta el certificado de un proveedor: caducó el 12/10/2026.',
        ],
      },
      {
        title: '01 · Cruza',
        lines: [
          'Preguntas por qué está retenido el pedido PC-0412. Solaris responde con dos citas.',
          'Abre la página 4 de la política y marca el párrafo exacto. La regla R-03 no la decide el modelo: la evalúa el código.',
          'Preguntas por un descuento que no está en ningún documento: no consta, y lo dice.',
        ],
      },
      {
        title: '02 · Detecta',
        lines: [
          'Al abrir el proceso cruza cada regla con cada objeto.',
          'Tres huecos, cada uno con su regla y su fuente.',
          'Una lectura dudosa, con confianza 0,74, no cuenta hasta que alguien la valide.',
        ],
      },
      {
        title: '03 · Firma',
        lines: [
          'Quien no tiene el rol que exige la regla no puede aprobar.',
          'Con el rol correcto se revisa el borrador, se edita y se aprueba. Solaris no envía nada por su cuenta.',
          'Queda registrado quién, qué versión y qué evidencia. El hueco se cierra: de tres a dos.',
        ],
      },
    ],
  },
  demo: {
    claim: 'Míralo en un proceso',
    giro: 'que ya tienes.',
    sub: 'Pregunta por el pedido, explóralo, revisa los huecos y apruébalo con el rol que exige el contrato.',
    qa: [
      {
        question: '¿Por qué está retenido el pedido PC-0412?',
        answer:
          'Falta una firma. La política exige la aprobación expresa de la Dirección Financiera para todo pedido que supere 15.000 € [1]. PC-0412 asciende a 18.450,00 € y ya adjunta las tres ofertas comparativas [2].',
        citations: [
          {
            n: 1,
            doc: POLITICA,
            page: 4,
            section: '§ 2.1',
            quote:
              'Todo pedido de compra cuyo importe neto supere los quince mil euros (15.000,00 €) requerirá la firma de aprobación expresa de la Dirección Financiera antes de su emisión al proveedor, además de tres (3) ofertas comparativas verificables.',
            mark: 'requerirá la firma de aprobación expresa de la Dirección Financiera',
          },
          {
            n: 2,
            doc: SOLICITUD_PC0412,
            page: 1,
            section: 'Cuadro económico',
            quote:
              'Base imponible total del pedido PC-0412: 18.450,00 € (dieciocho mil cuatrocientos cincuenta euros) correspondiente a 12 unidades de válvula neumática DN80 INOX 316L. Anexos adjuntos: 3 ofertas técnicas comparativas.',
            mark: 'Anexos adjuntos: 3 ofertas técnicas comparativas',
          },
        ],
        action: {
          rule: 'R-03',
          text: 'requiere aprobación de Dirección financiera',
          tab: 'Revisar',
        },
      },
      {
        question: '¿Puedo emitir un pedido a PROV-024?',
        answer:
          'Todavía no. Su certificado de obligaciones tributarias (AEAT) caducó el 12/10/2026 [1]. La regla R-01 retiene el pedido PC-0419 hasta que el proveedor aporte la renovación.',
        citations: [
          {
            n: 1,
            doc: 'Certificado de Homologación y Solvencia PROV-024',
            page: 2,
            section: 'Vigencia de certificados',
            quote:
              'Certificado de encontrarse al corriente de obligaciones tributarias (AEAT) expedido el 12/10/2025 con fecha de caducidad 12/10/2026. Póliza de responsabilidad civil vigente hasta 31/12/2026.',
            mark: 'con fecha de caducidad 12/10/2026',
          },
        ],
        action: {
          rule: 'R-01',
          text: 'pedido PC-0419 retenido hasta que se renueve el certificado',
        },
      },
      {
        question: '¿Hay penalización si PC-0412 no llega en 48 horas?',
        answer:
          'No consta en los documentos. El pedido solo fija el pago a 60 días mediante confirming [1]. La entrega en 48 horas se comentó en una llamada y no tiene documento, así que Solaris no la presenta como hecho.',
        citations: [
          {
            n: 1,
            doc: SOLICITUD_PC0412,
            page: 1,
            section: 'Cuadro económico',
            quote:
              'Condiciones de pago propuestas: 60 días fecha factura mediante confirming bancario.',
            mark: '60 días fecha factura',
          },
        ],
      },
    ],
    gapsTitle: 'Huecos detectados · Compras',
    gapsNote: '3 reglas evaluadas por el motor en 2 pedidos',
    gaps: [
      {
        id: 'PC-0412',
        title: 'Supera 15.000 €: falta la firma de Dirección financiera',
        rule: 'R-03',
        ref: 'Política de compras v3.2 · pág. 4 · § 2.1',
        severity: 'aprobacion',
      },
      {
        id: 'PC-0419',
        title: 'Certificado AEAT del proveedor caducado el 12/10/2026',
        rule: 'R-01',
        ref: 'Certificado PROV-024 · pág. 2',
        severity: 'bloqueo',
      },
      {
        id: 'PC-0419',
        title: 'Desde 6.000 € y no hay evidencia de las tres ofertas',
        rule: 'R-02',
        ref: 'Política de compras v3.2 · pág. 4 · § 2.1',
        severity: 'sin_evidencia',
      },
      {
        id: 'PC-0412',
        title: 'Tres ofertas comparativas adjuntas',
        rule: 'R-02',
        ref: 'Solicitud de pedido PC-0412 · pág. 1',
        severity: 'cumplido',
      },
    ],
    pendingData:
      'FAC-2026-889 · recargo de transporte de 680,00 €: lectura con confianza 0,74 (< 0,80). No evalúa ninguna regla hasta que una persona lo valide.',
    // R-01 no se evalúa sobre PC-0412: el motor mínimo no sigue relaciones (product/tests/gaps.test.ts).
    object: {
      id: 'PC-0412',
      type: 'Pedido',
      title: 'Válvulas DN80 INOX',
      relation: 'Emitido a PROV-018',
      attributes: [
        {
          label: 'Importe neto',
          value: '18.450,00 €',
          source: 'Solicitud de pedido PC-0412 · pág. 1',
          rule: 'Lo usa el motor',
        },
        {
          label: 'Ofertas comparativas',
          value: '3 presupuestos verificados',
          source: 'Solicitud de pedido PC-0412 · pág. 1',
          rule: 'Lo usa el motor',
        },
        {
          label: 'Plazo de entrega verbal',
          value: '48 horas (comentado en llamada)',
          source: 'Sin fuente',
          rule: 'Excluido: sin evidencia',
        },
      ],
      crossCheck: [
        { rule: 'R-03', state: 'Requiere aprobación' },
        { rule: 'R-01', state: 'No evaluada' },
        { rule: 'R-02', state: '✓ Conforme' },
      ],
    },
    log: [
      {
        time: '31/10 08:21',
        text: 'FAC-2026-889 · recargo de 680,00 € retenido como candidato (confianza 0,74 < 0,80)',
      },
      {
        time: '30/10 14:12',
        text: 'R-01 evaluada · PC-0419 retenido por certificado AEAT caducado',
      },
      { time: '29/10 09:15', text: 'Política de compras v3.2 indexada' },
    ],
    // Borrador copiado de REV-COMP-01.
    review: {
      id: 'PC-0412',
      rule: 'R-03',
      title: 'Válvulas DN80 INOX · PROV-018',
      figure: '18.450,00 €',
      facts: [
        { label: 'Regla', value: 'R-03', mono: true },
        { label: 'Ofertas', value: '3 verificadas (R-02 conforme)' },
        { label: 'Aprobador', value: ROL },
        { label: 'Fuente', value: 'Pol. compras v3.2 · pág. 4 · § 2.1', mono: true },
      ],
      role: ROL,
      otherRole: 'Solicitante (sin permiso de firma)',
      draft:
        'AUTORIZACIÓN DE EMISIÓN — Pedido PC-0412\nDestinatario: PROV-018\nImporte neto autorizado: 18.450,00 € (12 uds. válvula neumática DN80 INOX 316L)\nFundamento: Verificadas 3 ofertas comparativas conforme a § 2.1 (R-02) y autorizada excepción de umbral superior a 15.000,00 € (R-03) por Dirección Financiera.',
    },
    guide: {
      question: 0,
      claim: 'Un pedido de 18.450\u00a0€, a punto de salir',
      giro: 'sin la firma.',
      sub: 'Tu política exige la firma de Dirección financiera por encima de 15.000 €. Pregunta, revisa los huecos y apruébalo con el rol que exige la regla.',
      welcome:
        'Tu política exige la firma de Dirección financiera por encima de 15.000 €. En tres pasos verás cómo Solaris lo para y deja que lo apruebe solo quien debe.',
      steps: [
        {
          title: 'Encuentra la regla',
          hint: 'La respuesta cita el párrafo de la política que exige la firma. Ábrela en Revisar.',
        },
        {
          title: 'Intenta aprobarlo',
          hint: 'Estás como Solicitante, sin permiso de firma: la regla no te deja aprobar. Cambia el rol a Dirección financiera.',
        },
        { title: 'Apruébalo', hint: 'Ahora sí. Revisa el borrador y apruébalo.' },
      ],
      done: 'El pedido sale con la firma que exige la política, y queda registrado quién lo aprobó, con qué rol y por qué párrafo.',
    },
  },
  faq: FAQ,
}
