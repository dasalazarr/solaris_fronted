import type { Metadata, Viewport } from 'next'
import { BASE_PATH } from '@/lib/site'
import { CalidadPage } from '@/pages-content/CalidadPage'

// Página por área (ADR-0037, raíz): no indexable, con o sin NOINDEX en el despliegue.
// Enlazada desde la portada desde el 31/12/2026, pero fuera del sitemap mientras siga el noindex.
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
