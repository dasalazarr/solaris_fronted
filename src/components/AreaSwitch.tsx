'use client'

import { AREAS } from '../data/content'
import type { AreaId } from '../data/content'
import { track } from '../lib/analytics'
import { cx } from './ui'

/**
 * Selector de área en el hero: une la portada (Compras y finanzas) con las páginas por área
 * (ADR-0037, raíz). Ocupa el sitio del antetítulo, así que no añade un elemento al primer pantallazo.
 */
export function AreaSwitch({
  current,
  tone = 'dark',
}: {
  current: AreaId
  /** Fondo sobre el que va. */
  tone?: 'dark' | 'light'
}) {
  return (
    <nav aria-label="Solaris por área" className="flex justify-center">
      <ul
        className={cx(
          'inline-flex rounded-full p-1 ring-1',
          tone === 'dark' ? 'bg-white/5 ring-white/12' : 'bg-ink/4 ring-ink/8',
        )}
      >
        {AREAS.map((a) => {
          const active = a.id === current
          return (
            <li key={a.id}>
              <a
                href={a.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  if (!active) track('ver_area', { area: a.id, section: 'hero' })
                }}
                className={cx(
                  'flex h-9 items-center rounded-full px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-180 sm:px-4.5 sm:text-[14.5px]',
                  tone === 'dark'
                    ? active
                      ? 'bg-white/12 text-white'
                      : 'text-white/68 hover:text-white'
                    : active
                      ? 'bg-white text-ink shadow-[0_0_0_1px_rgba(13,15,20,.08),0_4px_14px_-8px_rgba(13,15,20,.35)]'
                      : 'text-ink/66 hover:text-ink',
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
