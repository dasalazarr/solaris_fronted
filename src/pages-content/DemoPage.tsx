import { Demo } from '../components/Demo'
import { areaById } from '../data/areas'
import type { AreaId } from '../data/areas'
import { AreaProvider } from '../lib/area'
import { Container, Logo } from '../components/ui'

/**
 * La demo de un área en su propia página, adonde llevan las publicaciones.
 * Abre con una bienvenida y un recorrido de tres pasos, y cierra con un formulario corto.
 */
export function DemoPage({ area = 'compras' }: { area?: AreaId }) {
  return (
    <main className="bg-paper">
      <header className="border-b border-ink/8">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href={areaById(area).href} aria-label="Solaris, ir a la página principal">
            <Logo tone="dark" />
          </a>
          <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] text-white/80">
            <span className="text-solar">●</span> Demo en la nube
          </span>
        </Container>
      </header>
      <AreaProvider initial={area}>
        <Demo standalone />
      </AreaProvider>
    </main>
  )
}
