'use client'

import type { ReactNode } from 'react'
import { useDemoRequest } from '../lib/demoRequest'
import { Button } from './ui'

/** Abre el formulario como cliente interesado en Calidad, con el origen de la pieza. */
export function PedirDemo({
  origin,
  size = 'lg',
  variant = 'solar',
  className,
  children,
}: {
  origin: string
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
      onClick={() => requestDemo(`pieza-calidad-${origin}`, 'cliente', 'Calidad')}
    >
      {children}
    </Button>
  )
}
