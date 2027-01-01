'use client'

import type { ReactNode } from 'react'
import { areaById } from '../data/areas'
import type { AreaId } from '../data/areas'
import { isPlainClick, useAreaOptional } from '../lib/area'

/**
 * Enlace a un área. En la portada cambia el contenido y baja (o sube) a `anchor` sin recargar;
 * en las demás páginas es un enlace normal.
 */
export function AreaLink({
  to,
  anchor = 'top',
  section,
  className,
  children,
}: {
  to: AreaId
  anchor?: string
  section: string
  className?: string
  children: ReactNode
}) {
  const ctx = useAreaOptional()
  const { href } = areaById(to)
  return (
    <a
      href={anchor === 'top' ? href : `${href}#${anchor}`}
      className={className}
      onClick={(e) => {
        if (!ctx || !isPlainClick(e)) return
        e.preventDefault()
        if (ctx.area.id !== to) ctx.choose(to, section)
        document.getElementById(anchor)?.scrollIntoView({ block: 'start' })
      }}
    >
      {children}
    </a>
  )
}
