import { Bento } from '../components/Bento'
import { Closing } from '../components/Closing'
import { Demo } from '../components/Demo'
import { DemoForm } from '../components/DemoForm'
import { Faq } from '../components/Faq'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { HowWeWork } from '../components/HowWeWork'
import { Loop } from '../components/Loop'
import { Nav } from '../components/Nav'
import { Packs } from '../components/Packs'
import { Roadmap } from '../components/Roadmap'
import { Thesis } from '../components/Thesis'
import { TwoWays } from '../components/TwoWays'
import { VideoArea } from '../components/VideoArea'
import { PageEffects } from '../components/PageEffects'
import type { AreaId } from '../data/areas'
import { AreaProvider } from '../lib/area'
import { DemoRequestProvider } from '../lib/demoRequest'

/**
 * La portada, una para las dos áreas (ADR-0040, raíz). El orden sigue el trabajo de quien llega:
 * reconocer el problema, entender el mecanismo, verlo, probarlo y pedir la demostración.
 */
export function Landing({
  area = 'compras',
  formOpen = false,
}: {
  /** Área con la que abre la dirección visitada. */
  area?: AreaId
  formOpen?: boolean
}) {
  return (
    <AreaProvider initial={area}>
      <DemoRequestProvider initialOpen={formOpen}>
        <PageEffects />
        <a
          href="#contenido"
          className="sr-only z-50 rounded-full bg-solar px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Saltar al contenido
        </a>
        <Nav />
        <main id="contenido">
          <Hero />
          <Thesis />
          <Loop />
          <Bento />
          <VideoArea />
          <Demo />
          <Packs />
          <Roadmap />
          <TwoWays />
          <HowWeWork />
          <Faq />
          <Closing />
        </main>
        <Footer />
        <DemoForm />
      </DemoRequestProvider>
    </AreaProvider>
  )
}
