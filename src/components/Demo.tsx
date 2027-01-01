'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CircleCheck,
  KeyRound,
  OctagonX,
  RotateCcw,
  X,
} from 'lucide-react'
import type { AreaContent, Gap } from '../data/areas'
import { track } from '../lib/analytics'
import { useArea } from '../lib/area'
import { DEMO_APP_ID, DEMO_EVIDENCE_ID, useDemoIntent } from '../lib/demoIntent'
import { useDemoRequest } from '../lib/demoRequest'
import { usePrefersReducedMotion } from '../lib/hooks'
import {
  ANCHORS,
  CoachMark,
  HINT_RING,
  RequestDialog,
  RequestPill,
  WelcomeDialog,
  guideSeen,
  markGuideSeen,
} from './DemoGuide'
import type { GuideStep } from './DemoGuide'
import { EvidenceQuote, ProductWindow, WithCites } from './ProductWindow'
import { Button, Container, Evidence, SectionTitle, cx } from './ui'

const TABS = ['Preguntar', 'Explorar', 'Huecos', 'Revisar'] as const
type DemoData = AreaContent['demo']
type Tab = (typeof TABS)[number]
/** Pausa entre que la demo entra en pantalla y se ilumina el fragmento citado. */
const ARRIVAL_LIGHT_MS = 250

function nowHHMM() {
  return new Date().toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

/* ---------- Preguntar ---------- */

function AskTab({
  demo,
  qi,
  cite,
  lit,
  onQuestion,
  onCite,
  onOpen,
  hint = false,
}: {
  demo: DemoData
  qi: number
  cite: number | null
  /** Falso un instante al llegar desde el hero: el fragmento vuelve a iluminarse. */
  lit: boolean
  onQuestion: (i: number) => void
  onCite: (n: number | null) => void
  onOpen: (tab: 'Revisar' | 'Huecos') => void
  /** Recorrido guiado: señala «Abrir en Revisar». */
  hint?: boolean
}) {
  const qa = demo.qa[qi]
  const target = qa.action?.tab
  const active = qa.citations.find((c) => c.n === cite) ?? null

  return (
    <div className="flex min-h-[460px] flex-col lg:flex-row">
      <div className="flex min-w-0 flex-1 flex-col p-5 md:p-7">
        <p className="font-mono text-[10.5px] tracking-[0.08em] text-ink/60 uppercase">
          Preguntas sugeridas
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {demo.qa.map((q, i) => (
            <button
              key={q.question}
              type="button"
              aria-pressed={qi === i}
              onClick={() => {
                onQuestion(i)
                track('demo_pregunta', { index: i })
              }}
              className={cx(
                'rounded-full px-3.5 py-2 text-left text-[13px] transition-colors duration-180',
                qi === i
                  ? 'bg-ink text-white'
                  : 'bg-white text-ink/75 ring-1 ring-ink/10 hover:ring-ink/25',
              )}
            >
              {q.question}
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3" aria-live="polite">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-solar-soft">
            <span className="size-3 rounded-full bg-solar" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-[1.65]">
              <WithCites text={qa.answer} active={cite} onCite={onCite} />
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {qa.citations.map((c) => (
                <button
                  type="button"
                  key={c.n}
                  onClick={() => onCite(c.n)}
                  aria-pressed={cite === c.n}
                  className={cx(
                    'rounded-md border px-2 py-1 text-left font-mono text-[10.5px] transition-colors',
                    cite === c.n
                      ? 'border-solar bg-solar-soft text-solar-ink'
                      : 'border-ink/10 bg-white text-ink/60 hover:border-ink/25',
                  )}
                >
                  [{c.n}] {c.doc} · pág. {c.page} · {c.section}
                </button>
              ))}
            </div>
            {qa.action && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-lg bg-solar-soft px-3 py-2.5 text-[13px]">
                <span>
                  <span className="font-mono text-[12px]">Regla {qa.action.rule}</span> ·{' '}
                  {qa.action.text}
                </span>
                {target && (
                  <button
                    type="button"
                    id={target === 'Revisar' ? ANCHORS[1] : undefined}
                    onClick={() => onOpen(target)}
                    className={cx(
                      'inline-flex items-center gap-1 rounded-full bg-solar px-3 py-1 text-[12.5px] font-medium hover:brightness-95',
                      hint && target === 'Revisar' && HINT_RING,
                    )}
                  >
                    {target === 'Revisar' ? 'Abrir en Revisar' : 'Ver en Huecos'}{' '}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* El margen deja a la vista la cita pulsada encima del párrafo al llegar desde el hero. */}
      <aside
        id={DEMO_EVIDENCE_ID}
        className="scroll-mt-48 border-t border-ink/8 bg-white p-5 md:p-6 lg:w-[360px] lg:shrink-0 lg:border-t-0 lg:border-l"
        aria-label="Panel de evidencia"
      >
        {active ? (
          <>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10.5px] tracking-[0.08em] text-ink/60 uppercase">
                Evidencia · cita {active.n}
              </p>
              <button
                type="button"
                onClick={() => onCite(null)}
                className="grid size-6 place-items-center rounded text-ink/60 hover:bg-ink/5"
                aria-label="Cerrar evidencia"
              >
                <X className="size-3.5" />
              </button>
            </div>
            <p className="mt-3 text-[14px] font-medium">{active.doc}</p>
            <p className="font-mono text-[11px] text-ink/60">
              pág. {active.page} · {active.section}
            </p>
            <div className="mt-4 rounded-lg bg-sheet p-4 ring-1 ring-ink/6">
              <EvidenceQuote
                key={`${qi}-${active.n}`}
                quote={active.quote}
                mark={active.mark}
                lit={lit}
              />
            </div>
          </>
        ) : (
          <p className="text-[13.5px] text-ink/60">
            Pulsa una cita para ver el párrafo exacto del documento.
          </p>
        )}
      </aside>
    </div>
  )
}

/* ---------- Explorar ---------- */

function ExploreTab({ object }: { object: DemoData['object'] }) {
  return (
    <div className="min-h-[460px] p-5 md:p-7">
      <p className="font-mono text-[11px] text-ink/60">
        {object.type} · {object.id}
      </p>
      <p className="mt-1 text-[17px] font-semibold">{object.title}</p>
      <p className="mt-1 text-[13.5px] text-ink/70">{object.relation}</p>

      <ul className="mt-5 divide-y divide-ink/8 rounded-xl bg-white ring-1 ring-ink/8">
        {object.attributes.map((a) => (
          <li
            key={a.label}
            className="grid gap-1 p-4 text-[13.5px] sm:grid-cols-[1fr_1fr_1fr] sm:gap-4"
          >
            <span className="text-ink/60">{a.label}</span>
            <span className="font-medium">{a.value}</span>
            <span className="text-[12.5px] text-ink/70">
              {a.source} · {a.rule}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-6 font-mono text-[10.5px] tracking-[0.08em] text-ink/60 uppercase">
        Cruce con el contrato
      </p>
      <ul className="mt-3 flex flex-wrap gap-2 text-[13px]">
        {object.crossCheck.map((c) => (
          <li key={c.rule} className="rounded-md bg-white px-3 py-1.5 ring-1 ring-ink/8">
            <span className="font-mono text-[12px]">{c.rule}</span> · {c.state}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Huecos ---------- */

const SEVERITY: Record<Gap['severity'], { label: string; cls: string; Icon: typeof OctagonX }> = {
  bloqueo: {
    label: 'Bloqueo',
    cls: 'bg-arcilla text-arcilla-ink',
    Icon: OctagonX,
  },
  aprobacion: {
    label: 'Requiere aprobación',
    cls: 'bg-solar-soft text-solar-ink',
    Icon: AlertTriangle,
  },
  sin_evidencia: {
    label: 'Sin evidencia',
    cls: 'bg-niebla text-niebla-ink',
    Icon: AlertTriangle,
  },
  validar: {
    label: 'Dato por validar',
    cls: 'bg-niebla text-niebla-ink',
    Icon: AlertTriangle,
  },
  cumplido: {
    label: 'Cumplido',
    cls: 'bg-salvia text-salvia-ink',
    Icon: CircleCheck,
  },
}

function GapsTab({
  demo,
  approved,
  onReview,
}: {
  demo: DemoData
  approved: boolean
  onReview: () => void
}) {
  const { review } = demo
  return (
    <div className="min-h-[460px] p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[15px] font-semibold">{demo.gapsTitle}</p>
        <p className="font-mono text-[11px] text-ink/60">{demo.gapsNote}</p>
      </div>
      <ul className="mt-5 divide-y divide-ink/8 rounded-xl bg-white ring-1 ring-ink/8">
        {demo.gaps.map((g) => {
          const isReview = g.id === review.id && g.rule === review.rule
          const resolved = approved && isReview
          const sev = SEVERITY[resolved ? 'cumplido' : g.severity]
          return (
            <li
              key={`${g.id}-${g.rule}`}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center"
            >
              <span
                className={cx(
                  'inline-flex w-fit items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10.5px]',
                  sev.cls,
                )}
              >
                <sev.Icon className="size-3" /> {sev.label}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px]">
                  <span className="font-mono text-[12px] text-ink/60">{g.id}</span> ·{' '}
                  {resolved ? `Aprobado por ${review.role}` : g.title}
                </p>
                <p className="mt-0.5 font-mono text-[10.5px] text-ink/60">
                  {g.rule} · {g.ref}
                </p>
              </div>
              {isReview && !resolved && (
                <button
                  type="button"
                  onClick={onReview}
                  className="w-fit rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-ink-3"
                >
                  Revisar
                </button>
              )}
            </li>
          )
        })}
      </ul>
      <p className="mt-4 rounded-lg bg-lavanda/50 p-3 text-[13px] leading-relaxed">
        <span className="font-medium">Dato por validar.</span> {demo.pendingData}
      </p>
    </div>
  )
}

/* ---------- Revisar ---------- */

function ReviewTab({
  review,
  status,
  log,
  role,
  draft,
  onRole,
  onDraft,
  onDecide,
  onReset,
  hint = null,
}: {
  review: DemoData['review']
  status: 'pendiente' | 'aprobado' | 'rechazado'
  log: { time: string; text: string; fresh?: boolean }[]
  role: string
  draft: string
  onRole: (role: string) => void
  onDraft: (draft: string) => void
  onDecide: (d: 'aprobado' | 'rechazado') => void
  onReset: () => void
  /** Recorrido guiado: señala el selector de rol o el botón de aprobar. */
  hint?: 'rol' | 'aprobar' | null
}) {
  const canSign = role === review.role
  return (
    <div className="grid min-h-[460px] gap-0 lg:grid-cols-[1fr_340px]">
      <div className="p-5 md:p-7">
        <div
          id={ANCHORS[2]}
          className={cx(
            'mb-4 flex max-w-[520px] flex-wrap items-center gap-2 rounded-lg bg-solar-soft/70 p-2.5 text-[13px] ring-1 ring-solar/40',
            hint === 'rol' && HINT_RING,
          )}
        >
          <KeyRound className="size-3.5 text-solar-ink" aria-hidden="true" />
          <label htmlFor="demo-role" className="font-medium">
            Actuar como (rol simulado):
          </label>
          <select
            id="demo-role"
            value={role}
            disabled={status !== 'pendiente'}
            onChange={(e) => onRole(e.target.value)}
            className="max-w-full rounded-md bg-white px-2 py-1 ring-1 ring-ink/12"
          >
            {[review.role, review.otherRole].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="max-w-[520px] rounded-xl bg-white p-5 ring-1 ring-ink/8 md:p-6">
          <div className="flex items-center justify-between">
            <span
              className={cx(
                'rounded px-2 py-0.5 font-mono text-[10.5px] transition-colors',
                status === 'pendiente' && 'bg-arcilla text-arcilla-ink',
                status === 'aprobado' && 'bg-salvia text-salvia-ink',
                status === 'rechazado' && 'bg-ink/8 text-ink/60',
              )}
            >
              {status === 'pendiente'
                ? 'Requiere aprobación'
                : status === 'aprobado'
                  ? 'Aprobado'
                  : 'Rechazado'}
            </span>
            <span className="font-mono text-[11px] text-ink/60">{review.id}</span>
          </div>
          <p className="mt-4 text-[16px] font-medium">{review.title}</p>
          <p className="mt-1 text-[26px] font-semibold tracking-[-0.02em]">{review.figure}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
            {review.facts.map((f) => (
              <Fragment key={f.label}>
                <dt className="text-ink/60">{f.label}</dt>
                <dd className={cx(f.mono && 'font-mono text-[12px]')}>{f.value}</dd>
              </Fragment>
            ))}
          </dl>
          <label htmlFor="demo-draft" className="mt-5 block text-[13px] font-medium">
            Borrador editable de la acción
          </label>
          <textarea
            id="demo-draft"
            rows={5}
            value={draft}
            readOnly={status !== 'pendiente'}
            onChange={(e) => onDraft(e.target.value)}
            className="mt-2 w-full rounded-lg bg-sheet p-3 font-mono text-[12px] leading-relaxed ring-1 ring-ink/10"
          />
          {status === 'pendiente' && !canSign && (
            <p
              id="demo-role-reason"
              role="status"
              className="mt-3 rounded-lg bg-arcilla p-3 text-[13px] text-arcilla-ink"
            >
              La regla {review.rule} exige el rol «{review.role}» para aprobar o rechazar. Rol
              activo: «{role}».
            </p>
          )}
          <div className="mt-6 flex gap-2">
            {status === 'pendiente' ? (
              <>
                <button
                  type="button"
                  id={ANCHORS[3]}
                  onClick={() => onDecide('aprobado')}
                  disabled={!canSign}
                  aria-describedby={canSign ? undefined : 'demo-role-reason'}
                  className={cx(
                    'inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-ink text-[14px] font-medium text-white hover:bg-ink-3 disabled:cursor-not-allowed disabled:opacity-50',
                    hint === 'aprobar' && HINT_RING,
                  )}
                >
                  <Check className="size-4" /> Aprobar
                </button>
                <button
                  type="button"
                  onClick={() => onDecide('rechazado')}
                  disabled={!canSign}
                  aria-describedby={canSign ? undefined : 'demo-role-reason'}
                  className="inline-flex h-10 items-center rounded-full px-5 text-[14px] text-ink/70 ring-1 ring-ink/12 hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Rechazar
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] text-ink/65 ring-1 ring-ink/12 hover:bg-ink/5"
              >
                <RotateCcw className="size-3.5" /> Reiniciar demostración
              </button>
            )}
          </div>
        </div>
      </div>
      <aside
        className="border-t border-ink/8 bg-white p-5 md:p-6 lg:border-t-0 lg:border-l"
        aria-label="Registro"
      >
        <p className="font-mono text-[10.5px] tracking-[0.08em] text-ink/60 uppercase">
          Registro de esta demostración
        </p>
        <ol className="mt-4 space-y-3" aria-live="polite">
          {log.map((l, i) => (
            <li
              key={`${l.time}-${i}-${l.text}`}
              className={cx(
                'flex gap-3 rounded-md text-[12.5px] leading-snug',
                l.fresh && 'animate-[word-in_500ms_var(--ease-solar)] bg-solar-soft/60 p-2 -m-2',
              )}
            >
              <span className="shrink-0 font-mono text-[11px] text-ink/60">{l.time}</span>
              <span className="text-ink/75">{l.text}</span>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  )
}

/* ---------- Section ---------- */

function DemoCta() {
  const { requestDemo } = useDemoRequest()
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <p className="text-[16px] text-ink/75">¿Lo vemos con un proceso como el tuyo?</p>
      <Button size="lg" onClick={() => requestDemo('demo', 'cliente')}>
        Solicitar demostración
      </Button>
    </div>
  )
}

/** La clave reinicia la demo al cambiar de área: cada caso empieza de cero. */
export function Demo({ standalone = false }: { standalone?: boolean }) {
  const { area } = useArea()
  return <DemoApp key={area.id} demo={area.demo} standalone={standalone} />
}

function DemoApp({ demo, standalone }: { demo: DemoData; standalone: boolean }) {
  const { review, guide } = demo
  const openGaps = demo.gaps.filter((g) => g.severity !== 'cumplido').length
  const [tab, setTab] = useState<Tab>('Preguntar')
  const [status, setStatus] = useState<'pendiente' | 'aprobado' | 'rechazado'>('pendiente')
  const [log, setLog] = useState<{ time: string; text: string; fresh?: boolean }[]>([...demo.log])
  const [role, setRole] = useState<string>(review.role)
  const [draft, setDraft] = useState(review.draft)
  const [qi, setQi] = useState(0)
  const [cite, setCite] = useState<number | null>(1)
  const [arrival, setArrival] = useState(0)
  // Solo la página propia de la demo, adonde llegan las publicaciones, guía el primer minuto.
  const [step, setStep] = useState<GuideStep>(standalone ? 'bienvenida' : 'libre')
  const [askOpen, setAskOpen] = useState(false)
  const [sent, setSent] = useState(false)
  // El botón flotante no compite con el cierre: tras aprobar, aparece cuando se cierra.
  const [asked, setAsked] = useState(false)

  // Quien ya vio la bienvenida en esta sesión entra directo a explorar. La ventana
  // espera a saberlo, para no asomar y cerrarse al recargar.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (standalone && guideSeen()) setStep('libre')
    setReady(true)
  }, [standalone])
  const [litFor, setLitFor] = useState(0)
  const reduced = usePrefersReducedMotion()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const appRef = useRef<HTMLDivElement>(null)

  // Desde el hero se llega a la cita pulsada o a la aprobación, no al principio.
  useDemoIntent((intent) => {
    setTab(intent.tab)
    if (intent.tab === 'Preguntar') {
      setQi(0)
      setCite(intent.cite)
    }
    setArrival((n) => n + 1)
  })

  // El foco acompaña al salto, sin mover el scroll que ya hace el enlace.
  useEffect(() => {
    if (!arrival) return
    const el = tabRefs.current[TABS.indexOf(tab)]
    const list = el?.parentElement
    if (!el || !list) return
    el.focus({ preventScroll: true })
    // En móvil las pestañas se desplazan: la activa no puede quedar cortada.
    const cut = el.getBoundingClientRect().right - list.getBoundingClientRect().right
    if (cut > 0) list.scrollLeft += cut
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arrival])

  // El fragmento citado se ilumina cuando la página ya ha llegado, no antes.
  useEffect(() => {
    const el = document.getElementById(DEMO_EVIDENCE_ID) ?? appRef.current
    if (!arrival || !el) return
    let timer = 0
    const light = () => {
      timer = window.setTimeout(() => setLitFor(arrival), ARRIVAL_LIGHT_MS)
    }
    if (typeof IntersectionObserver === 'undefined') {
      light()
      return () => window.clearTimeout(timer)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        light()
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [arrival])

  const select = (t: Tab) => {
    setTab(t)
    track('demo_pestana', { tab: t })
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.indexOf(tab)
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = TABS.length - 1
    else return
    e.preventDefault()
    select(TABS[next])
    tabRefs.current[next]?.focus()
  }

  const goStep = (next: GuideStep) => {
    setStep(next)
    track('demo_guia', { paso: String(next) })
  }

  const startGuide = () => {
    reset()
    setQi(guide.question)
    setCite(1)
    setTab('Preguntar')
    markGuideSeen()
    goStep(1)
  }

  const skipGuide = () => {
    markGuideSeen()
    setStep('libre')
    track('demo_guia_saltada', { paso: String(step) })
  }

  const openReview = () => {
    select('Revisar')
    if (step === 1) {
      // Se empieza sin permiso de firma: la regla tiene que poder decir que no.
      setRole(review.otherRole)
      goStep(2)
    }
  }

  const changeRole = (next: string) => {
    setRole(next)
    if (next !== review.role) track('demo_rol_bloqueado')
    else if (step === 2) goStep(3)
  }

  const decide = (d: 'aprobado' | 'rechazado') => {
    if (role !== review.role) return
    const edited = draft !== review.draft ? ' · borrador editado' : ''
    setStatus(d)
    if (d === 'aprobado') track('demo_aprobacion')
    if (typeof step === 'number') {
      goStep('hecho')
      // Primero se ve el hueco cerrarse en el registro; después, el cierre.
      window.setTimeout(() => {
        setAskOpen(true)
        setAsked(true)
      }, 1100)
    }
    setLog((prev) => [
      {
        time: nowHHMM(),
        text:
          d === 'aprobado'
            ? `${review.id} aprobado por ${role} (rol simulado) · ${review.rule} · evidencia enlazada${edited}`
            : `${review.id} rechazado por ${role} (rol simulado)${edited}`,
        fresh: true,
      },
      ...prev.map((l) => ({ ...l, fresh: false })),
    ])
  }

  const reset = () => {
    setStatus('pendiente')
    setLog([...demo.log])
    setRole(review.role)
    setDraft(review.draft)
  }

  return (
    <section
      id="demo"
      className={cx('bg-paper', standalone ? 'min-h-screen py-16' : 'py-24 md:py-32')}
    >
      <Container>
        {standalone ? (
          <SectionTitle eyebrow="Demo" sub={guide.sub}>
            {guide.claim}{' '}
            <Evidence italic giro>
              {guide.giro}
            </Evidence>
          </SectionTitle>
        ) : (
          <SectionTitle eyebrow="Demostración interactiva" sub={demo.sub}>
            {demo.claim}{' '}
            <Evidence italic giro>
              {demo.giro}
            </Evidence>
          </SectionTitle>
        )}

        <div
          id={DEMO_APP_ID}
          ref={appRef}
          className={cx('scroll-mt-6', standalone ? 'mt-10' : 'mt-12')}
        >
          <div
            role="tablist"
            aria-label="Pantallas de la demostración"
            onKeyDown={onKey}
            className="no-scrollbar mb-4 flex gap-1 overflow-x-auto"
          >
            {TABS.map((t, i) => (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                id={`demo-tab-${t}`}
                aria-selected={tab === t}
                aria-controls={`demo-panel-${t}`}
                tabIndex={tab === t ? 0 : -1}
                onClick={() => select(t)}
                className={cx(
                  'shrink-0 rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-180',
                  tab === t ? 'bg-ink text-white' : 'text-ink/60 hover:bg-ink/5 hover:text-ink',
                )}
              >
                {t}
                {t === 'Huecos' && (
                  <span
                    className={cx(
                      'ml-2 rounded px-1.5 py-px font-mono text-[10.5px]',
                      tab === t ? 'bg-white/15' : 'bg-arcilla text-arcilla-ink',
                    )}
                  >
                    {openGaps - (status === 'aprobado' ? 1 : 0)}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="relative">
            <ProductWindow
              active={tab}
              sidebar={false}
              className="ring-ink/10 shadow-[0_30px_80px_-30px_rgba(13,15,20,.35)]"
            >
              <div
                role="tabpanel"
                id={`demo-panel-${tab}`}
                aria-labelledby={`demo-tab-${tab}`}
                tabIndex={0}
              >
                {tab === 'Preguntar' && (
                  <AskTab
                    demo={demo}
                    qi={qi}
                    cite={cite}
                    lit={reduced || litFor === arrival}
                    onQuestion={(i) => {
                      setQi(i)
                      setCite(1)
                    }}
                    onCite={setCite}
                    onOpen={(t) => (t === 'Revisar' ? openReview() : select(t))}
                    hint={step === 1}
                  />
                )}
                {tab === 'Explorar' && <ExploreTab object={demo.object} />}
                {tab === 'Huecos' && (
                  <GapsTab demo={demo} approved={status === 'aprobado'} onReview={openReview} />
                )}
                {tab === 'Revisar' && (
                  <ReviewTab
                    review={review}
                    status={status}
                    log={log}
                    role={role}
                    draft={draft}
                    onRole={changeRole}
                    onDraft={setDraft}
                    onDecide={decide}
                    onReset={reset}
                    hint={step === 2 ? 'rol' : step === 3 ? 'aprobar' : null}
                  />
                )}
              </div>
            </ProductWindow>
          </div>
          {!standalone && <DemoCta />}
          {standalone && (
            <>
              <WelcomeDialog
                open={ready && step === 'bienvenida'}
                onStart={startGuide}
                onSkip={skipGuide}
              />
              <CoachMark step={step} onSkip={skipGuide} />
              <RequestDialog
                open={askOpen}
                done={step === 'hecho'}
                onClose={() => setAskOpen(false)}
                onSent={() => setSent(true)}
              />
              {ready && !askOpen && !sent && (step === 'libre' || (step === 'hecho' && asked)) && (
                <RequestPill
                  onOpen={() => {
                    setAskOpen(true)
                    track('cta_solicitar_demo', { section: 'demo-pildora' })
                  }}
                />
              )}
            </>
          )}
        </div>
      </Container>
    </section>
  )
}
