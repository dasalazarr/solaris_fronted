'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { areaById } from '../data/areas'
import type { AreaContent, AreaId } from '../data/areas'
import { setTrackArea, track } from './analytics'

type AreaCtx = {
  area: AreaContent
  /** Cambia el área sin recargar. `section` es desde dónde se pide (analítica). */
  choose: (id: AreaId, section: string) => void
}

const Ctx = createContext<AreaCtx | null>(null)

/**
 * Área de la portada (ADR-0040, raíz). La página es una: cambia el caso, no la estructura. Cada
 * área tiene su dirección, con su HTML ya generado, para compartirla o abrirla directamente; al
 * cambiar de cápsula solo se reescribe la barra de direcciones.
 */
export function AreaProvider({ initial, children }: { initial: AreaId; children: ReactNode }) {
  const [id, setId] = useState<AreaId>(initial)
  const area = areaById(id)

  useEffect(() => {
    setTrackArea(id)
  }, [id])

  const choose = useCallback((next: AreaId, section: string) => {
    const target = areaById(next)
    // Síncrono: quien pulsa puede medir o desplazar la página ya cambiada.
    flushSync(() => setId(next))
    setTrackArea(next)
    // `replace`: alternar cápsulas no llena el historial. Se conservan los UTM.
    window.history.replaceState(null, '', target.href + window.location.search)
    document.title = target.pageTitle
    track('ver_area', { area: next, section })
  }, [])

  const value = useMemo(() => ({ area, choose }), [area, choose])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useArea() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useArea must be used inside AreaProvider')
  return ctx
}

/** Fuera de la portada (páginas legales, Jurídico) no hay área. */
export const useAreaOptional = () => useContext(Ctx)

/** Ctrl, Cmd, Mayús o botón central: el enlace sigue abriendo otra pestaña. */
export const isPlainClick = (e: MouseEvent) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
