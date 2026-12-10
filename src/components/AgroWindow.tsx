'use client'

import { useRef, useState } from 'react'
import {
  AlertTriangle,
  BookOpenCheck,
  CheckSquare,
  Database,
  FileClock,
  FileText,
  House,
  MessageSquareText,
} from 'lucide-react'
import { AGRO_CASES, AGRO_STATE_LABEL } from '../data/agro'
import type { AgroCase, AgroState } from '../data/agro'
import { track } from '../lib/analytics'
import { usePrefersReducedMotion } from '../lib/hooks'
import { Evidence, cx } from './ui'

const CHIP: Record<AgroState, string> = {
  incumple: 'bg-arcilla text-arcilla-ink',
  vence: 'bg-solar-soft text-solar-ink',
  conforme: 'bg-salvia text-salvia-ink',
}

// El mismo menú que product/components/workspace/Shell.tsx en producción.
const NAV = [
  { label: 'Inicio', icon: House },
  { label: 'Preguntar', icon: MessageSquareText },
  { label: 'Explorar', icon: Database },
  { label: 'Huecos', icon: AlertTriangle },
  { label: 'Revisar', icon: CheckSquare },
]
const NAV_SECUNDARIO = [
  { label: 'Contrato', icon: BookOpenCheck },
  { label: 'Registro', icon: FileClock },
]

/** El fragmento exigido por el manual, con la barra de evidencia sobre la parte que decide. */
function Marked({ quote, mark }: { quote: string; mark: string }) {
  const i = quote.indexOf(mark)
  if (i < 0) return <>{quote}</>
  return (
    <>
      {quote.slice(0, i)}
      <Evidence>{mark}</Evidence>
      {quote.slice(i + mark.length)}
    </>
  )
}

function Source({ children }: { children: string }) {
  return (
    <p className="mb-2 flex items-start gap-1.5 font-mono text-[11.5px] leading-snug text-ink/62">
      <FileText className="mt-px size-3.5 flex-none" aria-hidden="true" />
      <span className="[overflow-wrap:anywhere]">{children}</span>
    </p>
  )
}

function Proof({ c }: { c: AgroCase }) {
  return (
    <>
      <p className="text-[13px] text-ink/62">
        Regla del manual · <span className="font-mono text-[12px]">{c.ruleId}</span>
        <strong className="mt-0.5 block text-[15px] font-semibold text-ink">{c.rule}</strong>
      </p>
      <div>
        <p className="mb-2 text-[12.5px] font-semibold text-ink/62">Lo que exige tu manual</p>
        <div className="rounded-xl border border-ink/10 bg-white px-4 py-3.5">
          <Source>{c.manual.source}</Source>
          <p className="font-serif text-[17px] leading-normal text-ink">
            <Marked quote={c.manual.quote} mark={c.manual.mark} />
          </p>
        </div>
      </div>
      <div>
        <p className="mb-2 text-[12.5px] font-semibold text-ink/62">Lo que dicen tus documentos</p>
        <div className="grid gap-2">
          {c.docs.map((d) => (
            <div key={d.source} className="rounded-xl border border-ink/10 bg-white px-4 py-3.5">
              <Source>{d.source}</Source>
              <p className="font-serif text-[15.5px] leading-normal text-ink">{d.quote}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid justify-items-start gap-2.5 border-t border-dashed border-ink/18 pt-4">
        {c.action && (
          <span
            aria-hidden="true"
            className="rounded-full border border-ink/10 bg-ink/6 px-4 py-2 text-[14px] font-semibold text-ink/50"
          >
            {c.action}
          </span>
        )}
        <span
          className={cx(
            'rounded-full px-3 py-1 text-[13px] font-semibold',
            c.action ? 'bg-solar-soft text-solar-ink' : 'bg-salvia text-salvia-ink',
          )}
        >
          {c.hold}
        </span>
      </div>
    </>
  )
}

/**
 * Ventana del producto con el proceso de muestra «Calidad y exportación»: lista de huecos y, al
 * pulsar uno, la página del manual que lo exige, los documentos que lo prueban y quién firma.
 * Reconstruida con el menú real (ProductWindow) y los datos de la plantilla agro.
 */
export function AgroWindow() {
  const [active, setActive] = useState(0)
  const reduced = usePrefersReducedMotion()
  const proofRef = useRef<HTMLDivElement>(null)
  const c = AGRO_CASES[active]

  const select = (i: number) => {
    if (i === active) return
    setActive(i)
    track('pieza_calidad_hueco', { regla: AGRO_CASES[i].ruleId })
    // En móvil la prueba queda debajo de la lista: se lleva a la vista para que se vea el cambio.
    if (window.matchMedia('(max-width: 767px)').matches) {
      requestAnimationFrame(() =>
        proofRef.current?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }),
      )
    }
  }

  return (
    <div
      role="group"
      aria-label="Demostración de Solaris con datos de muestra: huecos del proceso de calidad y exportación"
      className="mx-auto mt-14 max-w-[1120px] overflow-hidden rounded-[18px] border border-ink/12 bg-white text-left shadow-[0_50px_120px_-60px_rgba(13,15,20,.38),0_60px_160px_-70px_rgba(242,181,68,.45)] md:mt-16"
    >
      <div className="flex items-center gap-3 border-b border-ink/10 bg-[#f6f5f1] px-3.5 py-2.5">
        <div className="hidden flex-none gap-1.5 md:flex" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-ink/14" />
          <i className="size-2.5 rounded-full bg-ink/14" />
          <i className="size-2.5 rounded-full bg-ink/14" />
        </div>
        <div className="flex min-w-0 flex-1 justify-center">
          <span className="truncate rounded-lg border border-ink/10 bg-white px-2.5 py-0.5 font-mono text-[11.5px] text-ink/62">
            solaris · caso de muestra · Calidad y exportación
          </span>
        </div>
        <span className="flex-none rounded-full bg-solar-soft px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap text-solar-ink">
          Datos de muestra
        </span>
      </div>

      <div className="grid md:min-h-[540px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-cols-[184px_minmax(0,1fr)_minmax(0,1.12fr)]">
        <aside
          className="hidden border-r border-ink/10 bg-sheet px-2.5 py-4 lg:block"
          aria-hidden="true"
        >
          <div className="flex items-center gap-2 px-2 pb-4 text-[14.5px] font-semibold">
            <svg width="18" height="18" viewBox="0 0 26 26">
              <circle
                cx="13"
                cy="13"
                r="12"
                fill="none"
                stroke="#F2B544"
                strokeOpacity=".55"
                strokeWidth="1"
              />
              <circle cx="13" cy="13" r="7.5" fill="#F2B544" />
            </svg>
            Solaris
          </div>
          {[NAV, NAV_SECUNDARIO].map((group, g) => (
            <ul
              key={g}
              className={cx('grid gap-0.5', g === 1 && 'mt-2.5 border-t border-ink/10 pt-2.5')}
            >
              {group.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className={cx(
                    'flex items-center gap-2.5 rounded-[9px] px-2.5 py-1.5 text-[13.5px]',
                    label === 'Huecos'
                      ? 'bg-white font-semibold text-ink shadow-[0_0_0_1px_rgba(13,15,20,.1),0_4px_14px_-10px_rgba(13,15,20,.3)]'
                      : 'text-ink/62',
                  )}
                >
                  <Icon className="size-[15px] flex-none" />
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </aside>

        <div className="border-b border-ink/10 px-2.5 py-3.5 md:border-r md:border-b-0 md:px-4 md:py-4.5">
          <div className="px-1.5 pb-3">
            <h3 className="text-[15.5px] font-semibold tracking-[-0.01em]">Huecos</h3>
            <p className="mt-0.5 text-[13px] text-ink/62">
              Lo que incumple, vence o falta, con su fuente
            </p>
          </div>
          <ul className="grid gap-1">
            {AGRO_CASES.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-controls="agro-prueba"
                  onClick={() => select(i)}
                  className={cx(
                    'grid w-full gap-1.5 rounded-xl border p-3 text-left transition-[background-color,border-color,box-shadow] duration-200',
                    i === active
                      ? 'border-ink/14 bg-white shadow-[0_10px_26px_-18px_rgba(13,15,20,.45)]'
                      : 'border-transparent hover:bg-ink/3',
                  )}
                >
                  <span className="flex items-start justify-between gap-2.5">
                    <span className="text-[14.5px] leading-snug font-semibold">{item.title}</span>
                    <span
                      className={cx(
                        'flex-none rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap',
                        CHIP[item.state],
                      )}
                    >
                      {AGRO_STATE_LABEL[item.state]}
                    </span>
                  </span>
                  <span className="text-[12.5px] leading-snug text-ink/62">
                    {item.ids?.map((id) => (
                      <span key={id} className="font-mono text-[11.5px]">
                        {id} ·{' '}
                      </span>
                    ))}
                    {item.meta}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="agro-prueba"
          ref={proofRef}
          aria-live="polite"
          className="grid scroll-mt-20 content-start gap-4.5 bg-sheet px-3.5 py-4.5 md:px-5.5 md:py-5"
        >
          {/* La clave vuelve a montar la prueba: la barra de evidencia se enciende en cada cambio. */}
          <div key={active} className="contents">
            <Proof c={c} />
          </div>
        </div>
      </div>
    </div>
  )
}
