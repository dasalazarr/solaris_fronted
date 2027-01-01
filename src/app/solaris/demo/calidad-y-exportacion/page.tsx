import type { Metadata } from 'next'
import { BASE_PATH } from '@/lib/site'
import { DemoPage } from '@/pages-content/DemoPage'

export const metadata: Metadata = {
  title: 'Demo de calidad y exportación · Solaris',
  description:
    'Prueba Solaris: preguntas con cita, huecos detectados por reglas y aprobación humana.',
  alternates: { canonical: `${BASE_PATH}/demo/calidad-y-exportacion` },
  robots: { index: false, follow: false },
}

export default function DemoCalidad() {
  return <DemoPage area="calidad" />
}
