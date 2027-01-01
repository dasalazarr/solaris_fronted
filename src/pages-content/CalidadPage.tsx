import { AreaSwitch } from '../components/AreaSwitch'
import { CasoWindow } from '../components/CasoWindow'
import { ClosingShell } from '../components/Closing'
import { DemoForm } from '../components/DemoForm'
import { FaqList } from '../components/Faq'
import { Footer } from '../components/Footer'
import { Nav } from '../components/Nav'
import { PageEffects } from '../components/PageEffects'
import { Antetitulo, Titulo } from '../components/Pieza'
import { PedirDemo } from '../components/PiezaCta'
import { VideoCalidad } from '../components/VideoCalidad'
import { Button, Container, Evidence, Reveal } from '../components/ui'
import { AGRO_COMPANY, AGRO_FAQ, AGRO_NAV, AGRO_WINDOW } from '../data/agro'
import { DemoRequestProvider } from '../lib/demoRequest'
import { BASE_PATH, CONTACT_EMAIL } from '../lib/site'

/*
 * Página «Calidad y exportación» (ADR-0037, raíz). Desde el 31/12/2026 está enlazada con la portada:
 * selector de área, tarjeta del proceso y pie. Sigue con noindex y fuera del sitemap.
 * Comparte con la portada cabecera, cierre, pie y fondos. Lo que no comparte es a propósito: hero
 * claro, vocabulario de calidad y sin IA en el titular, porque la portada oscura no convenció a
 * este comprador. El caso es el proceso de muestra `agro` del producto, con datos ficticios.
 */

const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Solaris · calidad y exportación')}`

const PROBLEMAS = [
  {
    title: 'Un certificado que vence',
    text: 'La fecha está en el registro. La auditoría de renovación, sin pedir.',
    source: 'Registro de certificados · fila 1',
  },
  {
    title: 'Una ficha que se quedó atrás',
    text: 'La cadena publicó la versión 4 en septiembre. La ficha sigue hecha contra la 3.',
    source: 'Especificación de la cadena · pág. 1',
  },
  {
    title: 'Un dossier que conoce una persona',
    text: 'Quien lo lleva se jubila. En la matriz, el suplente está «sin designar».',
    source: 'Matriz de responsables · fila 3',
  },
]

const PASOS = [
  {
    title: 'Lee tus documentos',
    text: 'Manual de calidad, registro de certificados, especificaciones de cada cadena, fichas técnicas y plan de expediciones.',
  },
  {
    title: 'Los cruza con tus reglas',
    text: 'Las reglas salen de tu manual y se escriben una vez, contigo. Se comprueban siempre igual, sin interpretar.',
  },
  {
    title: 'Te enseña la página y espera la firma',
    text: 'Cada aviso lleva el fragmento exacto. Ninguna acción sale de Solaris sin la firma del rol que pide tu manual.',
  },
]

export function CalidadPage() {
  return (
    <DemoRequestProvider>
      <PageEffects />
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-solar px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>

      <div className="pieza-clara bg-sheet text-ink">
        <Nav
          tone="light"
          links={AGRO_NAV}
          homeHref={BASE_PATH}
          homeLabel="Solaris, ir a la página principal"
          demo={{
            origin: 'pieza-calidad-cabecera',
            label: 'Pedir una demo',
            short: 'Pedir una demo',
            perfil: 'cliente',
            proceso: 'Calidad',
          }}
        />

        <main id="contenido">
          {/* Hero */}
          <section
            id="top"
            aria-labelledby="h-calidad"
            className="pt-28 pb-20 text-center md:pt-34 md:pb-28"
          >
            <Container>
              <AreaSwitch current="calidad" tone="light" />
              <h1
                id="h-calidad"
                className="headline mx-auto mt-7 max-w-[17ch] text-[38px] leading-[1.04] tracking-[-0.03em] md:text-[60px] lg:text-[70px]"
              >
                Lo que pide cada cadena y cada país,{' '}
                <Evidence italic giro>
                  revisado antes de cargar.
                </Evidence>
              </h1>
              <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-ink/66 md:text-[19px]">
                Para la industria agroalimentaria. Certificados que vencen, fichas hechas contra una
                especificación antigua, expediciones sin su certificado sanitario: Solaris los cruza
                con tu manual, te enseña la página exacta y retiene lo que no cuadra hasta que se
                resuelve.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button as="a" href="#caso" size="lg">
                  Ver el caso de una conservera <span aria-hidden="true">↓</span>
                </Button>
                <PedirDemo origin="hero" variant="ghost-light">
                  Pedir una demo de 15 minutos
                </PedirDemo>
              </div>
              <p className="mt-5 text-[13.5px] text-ink/62">
                <span
                  className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-solar align-middle"
                  aria-hidden="true"
                />
                Caso ficticio con datos de muestra: {AGRO_COMPANY}
              </p>

              <div id="caso" className="scroll-mt-20">
                <CasoWindow caso={AGRO_WINDOW} />
              </div>
              <p className="mt-4 text-[14px] text-ink/62">
                Pulsa cada aviso para ver la página que lo exige.
              </p>
            </Container>
          </section>

          {/* El problema */}
          <section aria-labelledby="h-problema" className="bg-paper py-20 md:py-28">
            <Container>
              <Antetitulo>El problema</Antetitulo>
              <Titulo id="h-problema">
                El lote está bien.{' '}
                <Evidence italic giro>
                  El fallo, en otro documento.
                </Evidence>
              </Titulo>
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {PROBLEMAS.map((p, i) => (
                  <Reveal
                    as="article"
                    key={p.title}
                    delay={i * 80}
                    className="grid content-start gap-2.5 rounded-[18px] border border-ink/10 bg-white p-6 md:p-6.5"
                  >
                    <h3 className="text-[19.5px] leading-tight font-semibold tracking-[-0.015em]">
                      {p.title}
                    </h3>
                    <p className="text-[16px] text-ink/66">{p.text}</p>
                    <p className="mt-1 font-mono text-[11.5px] text-ink/62">{p.source}</p>
                  </Reveal>
                ))}
              </div>
              <p className="mt-9 text-[19px] tracking-[-0.01em] md:text-[23px]">
                Ninguno se ve mirando un documento. Se ve{' '}
                <em className="font-serif">cruzándolos.</em>
              </p>
            </Container>
          </section>

          {/* En uso: la película de calidad y exportación (video/, ADR-0037) */}
          <section
            id="video"
            aria-labelledby="h-video"
            className="sobre-oscuro bg-ink bg-[radial-gradient(70%_50%_at_50%_100%,rgba(242,181,68,.14),transparent_70%)] py-20 text-white md:py-28"
          >
            <Container>
              <div className="mx-auto max-w-[1040px]">
                <Antetitulo onDark>Míralo en uso</Antetitulo>
                <h2
                  id="h-video"
                  className="headline mt-3.5 text-[32px] leading-[1.06] md:text-[46px] lg:text-[50px]"
                >
                  La misma conservera,{' '}
                  <Evidence italic giro onDark>
                    de principio a fin.
                  </Evidence>
                </h2>
                <p className="mt-5 max-w-[60ch] text-[17px] text-white/72 md:text-[18px]">
                  Una pregunta sobre una expedición, los avisos del proceso y una firma. Noventa
                  segundos con el producto real y datos de muestra.
                </p>
                <div className="mt-10 md:mt-12">
                  <VideoCalidad />
                </div>
              </div>
            </Container>
          </section>

          {/* Cómo funciona */}
          <section id="como-funciona" aria-labelledby="h-como" className="py-20 md:py-28">
            <Container>
              <Antetitulo>Cómo funciona</Antetitulo>
              <Titulo id="h-como">
                Tu manual dice qué vigilar.{' '}
                <Evidence italic giro>
                  Firma una persona.
                </Evidence>
              </Titulo>
              <ol className="mt-12 grid gap-7 md:mt-14 md:grid-cols-3 md:gap-10">
                {PASOS.map((p, i) => (
                  <li
                    key={p.title}
                    className="grid content-start gap-2.5 border-t border-ink/16 pt-5.5"
                  >
                    <span
                      className="font-serif text-[40px] leading-none text-solar-ink italic"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-[20px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                    <p className="text-[16px] text-ink/66">{p.text}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </section>

          {/* Confianza */}
          <section id="confianza" aria-labelledby="h-confianza" className="bg-paper py-20 md:py-28">
            <Container>
              <Antetitulo>Confianza</Antetitulo>
              <Titulo id="h-confianza">
                Confiar tu calidad a un programa{' '}
                <Evidence italic giro>
                  no debería ser un acto de fe.
                </Evidence>
              </Titulo>
              <div className="mt-12 grid gap-4 md:grid-cols-2">
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Cada aviso, con su página
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Documento, página y fragmento literal. Si no hay fuente, lo dice: «no consta».
                  </p>
                  <span className="mt-2 justify-self-start rounded-lg bg-solar-soft px-2.5 py-1.5 font-mono text-[12px] text-solar-ink">
                    Manual v3 · apartado 5 · pág. 8
                  </span>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Las reglas son las de tu manual
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Las escribimos contigo, con tus palabras. Solaris no se inventa normas ni te
                    dice qué exige cada país.
                  </p>
                  <p className="mt-2 rounded-r-[10px] border-l-[3px] border-solar bg-sheet px-3.5 py-2.5 font-serif text-[16.5px] leading-normal">
                    Una expedición a un país del anexo B no se carga sin su certificado sanitario de
                    exportación.
                  </p>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Nada sale sin firma
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Firma quien dice tu manual: calidad, exportación o gerencia. Queda registrado
                    quién, cuándo y qué texto aprobó. Si lo que falta es un documento, la firma no
                    lo sustituye.
                  </p>
                  <span className="mt-2 justify-self-start rounded-full bg-solar-soft px-3 py-1 text-[13px] font-semibold text-solar-ink">
                    Pendiente de firma: Dirección de Calidad
                  </span>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Tus documentos, en tu empresa
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    En el piloto, Solaris se instala en tus equipos y trabaja sin salir a internet.
                    La demo solo usa datos de muestra.
                  </p>
                  <span className="mt-2 justify-self-start rounded-full bg-niebla px-3 py-1 text-[13px] font-semibold text-niebla-ink">
                    En tu piloto
                  </span>
                </article>
              </div>
            </Container>
          </section>

          {/* Hoy y en tu piloto */}
          <section aria-labelledby="h-hoy" className="py-20 text-center md:py-28">
            <Container>
              <Antetitulo>Sin prometer de más</Antetitulo>
              <Titulo id="h-hoy">
                Hoy, una demo.{' '}
                <Evidence italic giro>
                  Después, tu proceso.
                </Evidence>
              </Titulo>
              <div className="mx-auto mt-12 grid max-w-[980px] gap-4 text-left md:grid-cols-2">
                <article className="grid content-start gap-3 rounded-[18px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <span className="justify-self-start rounded-full bg-salvia px-3 py-1 text-[12.5px] font-semibold text-salvia-ink">
                    Hoy · demo con datos de muestra
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-[-0.018em]">
                    Una conservera ficticia, en 15 minutos
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Seis documentos, cinco reglas de su manual y los avisos que has visto arriba.
                    Recorremos cada uno con su página.
                  </p>
                </article>
                <article className="grid content-start gap-3 rounded-[18px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <span className="justify-self-start rounded-full bg-niebla px-3 py-1 text-[12.5px] font-semibold text-niebla-ink">
                    En tu piloto
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-[-0.018em]">
                    Tus documentos y tus reglas
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Empezamos escribiendo contigo las cinco reglas que más te preocupan, sin subir
                    ningún documento. Después, Solaris se instala en tu empresa.
                  </p>
                </article>
              </div>
            </Container>
          </section>

          {/* Preguntas */}
          <section
            id="preguntas"
            aria-labelledby="h-preguntas"
            className="border-t border-ink/6 py-20 md:py-28"
          >
            <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <div>
                <Antetitulo>Preguntas</Antetitulo>
                <Titulo id="h-preguntas">
                  Lo que conviene saber{' '}
                  <Evidence italic giro>
                    antes de la demo.
                  </Evidence>
                </Titulo>
              </div>
              <FaqList items={AGRO_FAQ} />
            </Container>
          </section>

          {/* Vuelta a la portada: el mismo motor en otros procesos */}
          <section aria-labelledby="h-otros" className="bg-paper py-20 md:py-24">
            <Container className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Antetitulo>Otros procesos</Antetitulo>
                <Titulo id="h-otros">
                  Calidad es un proceso.{' '}
                  <Evidence italic giro>
                    El motor es el mismo.
                  </Evidence>
                </Titulo>
                <p className="mt-5 max-w-[56ch] text-[17px] text-ink/66 md:text-[18px]">
                  Compras funciona igual: tus reglas, la página exacta y la firma de una persona. Su
                  demo se puede probar ahora, sin pedir cita.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button as="a" href={`${BASE_PATH}#demo`} size="lg" variant="ink">
                  Probar la demo de Compras
                </Button>
                <Button as="a" href={`${BASE_PATH}#procesos`} size="lg" variant="ghost-light">
                  Ver todos los procesos
                </Button>
              </div>
            </Container>
          </section>

          {/* Cierre */}
          <ClosingShell labelledBy="h-cierre">
            <h2 id="h-cierre" className="headline text-[38px] md:text-[60px] lg:text-[70px]">
              ¿Lo vemos con un caso{' '}
              <Evidence italic giro onDark>
                como el tuyo?
              </Evidence>
            </h2>
            <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-balance text-white/76 md:text-[19px]">
              Quince minutos, por videollamada. Con datos de muestra y sin compromiso.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <PedirDemo origin="cierre">Pedir la demo de 15 minutos</PedirDemo>
              <Button as="a" href={MAIL} size="lg" variant="ghost-dark">
                Escribir a Diego
              </Button>
            </div>
            <p className="mx-auto mt-9 max-w-[620px] text-[13.5px] text-balance text-white/66">
              Caso ficticio con datos de muestra. Solaris no certifica el cumplimiento de ninguna
              norma ni sustituye a tu auditoría.
            </p>
          </ClosingShell>
        </main>

        <Footer base={BASE_PATH} />
      </div>

      <DemoForm />
    </DemoRequestProvider>
  )
}
