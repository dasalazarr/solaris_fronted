import type { MetadataRoute } from 'next'
import { LANDING_URL } from '@/lib/site'

export const dynamic = 'force-static'

// /calidad-y-exportacion (enlazada desde la portada, con noindex) y /juridico (solo por enlace directo) no van aquí: ADR-0037 de la raíz.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/demo', '/solicitar', '/privacidad', '/aviso-legal', '/cookies'].map((path) => ({
    url: `${LANDING_URL}${path}`,
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.6,
  }))
}
