import type { Metadata, Viewport } from 'next'
import { BASE_PATH } from '@/lib/site'
import { JuridicoPage } from '@/pages-content/JuridicoPage'

// Pieza por enlace directo (ADR-0037, raíz): nunca indexable, con o sin NOINDEX en el despliegue.
// No va en el sitemap ni se enlaza desde la portada.
export const metadata: Metadata = {
  title: 'Solaris para despachos y asesorías jurídicas',
  description:
    'Contratos, avales y adendas cruzados con los criterios del despacho, con la cláusula exacta y la firma del socio que corresponde. Caso ficticio con datos de muestra.',
  alternates: { canonical: `${BASE_PATH}/juridico` },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#fbfaf7',
}

export default JuridicoPage
