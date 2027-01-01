'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Profile } from '../data/content'
import { track } from './analytics'
import { useAreaOptional } from './area'

type DemoRequestCtx = {
  open: boolean
  origin: string
  /** Perfil marcado en el formulario. Vacío salvo que se abra desde un botón de audiencia. */
  perfil: Profile | ''
  setPerfil: (p: Profile | '') => void
  /** Proceso marcado en el formulario. Lo fija el botón o, si no dice nada, el área que se ve. */
  proceso: string
  setProceso: (p: string) => void
  requestDemo: (origin: string, perfil?: Profile, proceso?: string) => void
  close: () => void
}

const Ctx = createContext<DemoRequestCtx | null>(null)

export function DemoRequestProvider({
  children,
  initialOpen = false,
}: {
  children: ReactNode
  initialOpen?: boolean
}) {
  const [open, setOpen] = useState(initialOpen)
  const [origin, setOrigin] = useState(initialOpen ? 'url' : '')
  const [perfil, setPerfil] = useState<Profile | ''>('')
  const [proceso, setProceso] = useState('')
  const area = useAreaOptional()?.area
  // Con área, el formulario abre con su proceso marcado y el origen dice desde cuál se pidió.
  const areaId = area?.id
  const areaProcess = area?.process
  const requestDemo = useCallback(
    (button: string, as?: Profile, process?: string) => {
      const from = areaId === 'calidad' ? `calidad-${button}` : button
      track('cta_solicitar_demo', { section: from })
      track('form_abierto', { section: from, perfil: as ?? '' })
      setOrigin(from)
      setPerfil(as ?? '')
      const chosen = process ?? areaProcess
      if (chosen) setProceso(chosen)
      setOpen(true)
    },
    [areaId, areaProcess],
  )
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(
    () => ({ open, origin, perfil, setPerfil, proceso, setProceso, requestDemo, close }),
    [open, origin, perfil, proceso, requestDemo, close],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useDemoRequest() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useDemoRequest must be used inside DemoRequestProvider')
  return ctx
}
