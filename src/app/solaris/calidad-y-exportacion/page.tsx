import type { Metadata, Viewport } from 'next'
import { BASE_PATH } from '@/lib/site'
import { CalidadPage } from '@/pages-content/CalidadPage'

// Pieza por enlace directo (ADR-0037, raíz): nunca indexable, con o sin NOINDEX en el despliegue.
// No va en el sitemap ni se enlaza desde la portada.
export const metadata: Metadata = {
  title: 'Solaris para calidad y exportación',
  description:
    'Certificados, fichas técnicas y expediciones cruzados con tu manual de calidad, con la página exacta y la firma de quien corresponde. Caso ficticio con datos de muestra.',
  alternates: { canonical: `${BASE_PATH}/calidad-y-exportacion` },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#fbfaf7',
}

export default CalidadPage
