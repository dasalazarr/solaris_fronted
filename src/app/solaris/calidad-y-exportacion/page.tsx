import type { Metadata } from 'next'
import { StructuredData } from '@/components/StructuredData'
import { areaById } from '@/data/areas'
import { OPEN_GRAPH_BASE } from '@/lib/site'
import { Landing } from '@/pages-content/Landing'

const CALIDAD = areaById('calidad')

// La portada abierta en Calidad y exportación (ADR-0040, raíz). Sigue sin indexarse, con o sin
// NOINDEX en el despliegue, y fuera del sitemap mientras dure el noindex (ADR-0037).
export const metadata: Metadata = {
  title: CALIDAD.pageTitle,
  description:
    'Certificados, fichas técnicas y expediciones cruzados con tu manual de calidad, con la página exacta y la firma de quien corresponde.',
  alternates: { canonical: CALIDAD.href },
  robots: { index: false, follow: false },
  openGraph: { ...OPEN_GRAPH_BASE, title: CALIDAD.pageTitle, url: CALIDAD.href },
}

export default function CalidadPage() {
  return (
    <>
      <StructuredData area="calidad" />
      <Landing area="calidad" />
    </>
  )
}
