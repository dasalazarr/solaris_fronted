'use client'

import type { ReactNode } from 'react'
import { useDemoRequest } from '../lib/demoRequest'
import { Button } from './ui'

/** Abre el formulario como cliente del proceso de la pieza, con el origen `pieza-<pieza>-<origin>`. */
export function PedirDemo({
  origin,
  pieza = 'calidad',
  proceso = 'Calidad',
  size = 'lg',
  variant = 'solar',
  className,
  children,
}: {
  origin: string
  pieza?: string
  /** Uno de PROCESSES (data/content.ts): elige el proceso y sus fricciones en el formulario. */
  proceso?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solar' | 'ghost-light'
  className?: string
  children: ReactNode
}) {
  const { requestDemo } = useDemoRequest()
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      onClick={() => requestDemo(`pieza-${pieza}-${origin}`, 'cliente', proceso)}
    >
      {children}
    </Button>
  )
}
