'use client'

import type { MouseEvent } from 'react'
import { AREAS } from '../data/areas'
import type { AreaId } from '../data/areas'
import { isPlainClick, useArea } from '../lib/area'
import { cx } from './ui'

/**
 * Las dos cápsulas: cambian el contenido de toda la página sin salir de ella (ADR-0040, raíz).
 * Son enlaces a la dirección de cada área, así que también funcionan sin JavaScript y en otra pestaña.
 */
export function AreaSwitch({
  section,
  className,
}: {
  /** Dónde está el selector (analítica). */
  section: string
  className?: string
}) {
  const { area, choose } = useArea()

  const onClick = (e: MouseEvent<HTMLAnchorElement>, id: AreaId) => {
    if (!isPlainClick(e)) return
    e.preventDefault()
    if (id === area.id) return
    // Las secciones de arriba cambian de alto: la cápsula pulsada se queda bajo el cursor.
    const el = e.currentTarget
    const before = el.getBoundingClientRect().top
    choose(id, section)
    const shift = el.getBoundingClientRect().top - before
    if (shift) window.scrollBy({ top: shift, behavior: 'instant' })
  }

  return (
    <nav aria-label="Solaris por área" className={className}>
      <ul className="inline-flex max-w-full rounded-full bg-white/5 p-1 ring-1 ring-white/12">
        {AREAS.map((a) => {
          const active = a.id === area.id
          return (
            <li key={a.id}>
              <a
                href={a.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => onClick(e, a.id)}
                className={cx(
                  'flex h-9 items-center rounded-full px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-180 sm:px-4.5 sm:text-[14.5px]',
                  active ? 'bg-white/12 text-white' : 'text-white/68 hover:text-white',
                )}
              >
                {a.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
