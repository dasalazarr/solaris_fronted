import type { ReactNode } from 'react'
import { AgroWindow } from '../components/AgroWindow'
import { DemoForm } from '../components/DemoForm'
import { PageEffects } from '../components/PageEffects'
import { PedirDemo } from '../components/PiezaCta'
import { Button, Container, Evidence, Logo, Reveal, cx } from '../components/ui'
import { AGRO_COMPANY } from '../data/agro'
import { DemoRequestProvider } from '../lib/demoRequest'
import { BASE_PATH, CONTACT_EMAIL } from '../lib/site'

/*
 * Pieza «Calidad y exportación» (ADR-0037, raíz): se comparte solo por enlace directo, con noindex,
 * sin entrada desde la portada ni el sitemap. Habla al comprador de calidad de una pyme
 * agroalimentaria: su vocabulario, sin IA en el titular, interior claro y la persona detrás.
 * El caso es el proceso de muestra `agro` del producto, con datos ficticios.
 */

const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Solaris · calidad y exportación')}`

function Antetitulo({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p className={cx('text-[14.5px] font-medium', onDark ? 'text-solar' : 'text-solar-ink')}>
      {/* Punto en línea: si el texto se parte, se queda pegado a la primera palabra. */}
      <span
        className="mr-2.5 inline-block size-2 -translate-y-px rounded-full bg-solar align-middle"
        aria-hidden="true"
      />
      {children}
    </p>
  )
}

function Titulo({
  id,
  children,
  small = false,
}: {
  id: string
  children: ReactNode
  small?: boolean
}) {
  return (
    <h2
      id={id}
      className={cx(
        'headline mt-3.5 leading-[1.06]',
        small ? 'text-[30px] md:text-[40px]' : 'text-[32px] md:text-[46px] lg:text-[50px]',
      )}
    >
      {children}
    </h2>
  )
}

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
        <header className="sticky top-0 z-20 border-b border-ink/10 bg-sheet/88 backdrop-blur-md">
          <Container className="flex h-16 items-center justify-between gap-4">
            <a href="#top" aria-label="Solaris, volver arriba">
              <Logo tone="dark" withBy className="max-md:[&>span:last-child]:hidden" />
            </a>
            <PedirDemo origin="cabecera" size="sm">
              Pedir una demo
            </PedirDemo>
          </Container>
        </header>

        <main id="contenido">
          {/* Hero */}
          <section
            id="top"
            aria-labelledby="h-calidad"
            className="scroll-mt-20 pt-14 pb-20 text-center md:pt-20 md:pb-24"
          >
            <Container>
              <Antetitulo>Para calidad y exportación en la industria agroalimentaria</Antetitulo>
              <h1
                id="h-calidad"
                className="headline mx-auto mt-5 max-w-[17ch] text-[38px] leading-[1.04] tracking-[-0.03em] md:text-[60px] lg:text-[70px]"
              >
                Lo que pide cada cadena y cada país,{' '}
                <Evidence italic giro>
                  revisado antes de cargar.
                </Evidence>
              </h1>
              <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-ink/66 md:text-[19px]">
                Certificados que vencen, fichas hechas contra una especificación antigua,
                expediciones sin su certificado sanitario. Solaris los cruza con tu manual de
                calidad, te enseña la página exacta y espera la firma de quien corresponde.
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
                <AgroWindow />
              </div>
              <p className="mt-4 text-[14px] text-ink/62">
                Pulsa cada aviso para ver la página que lo exige.
              </p>
            </Container>
          </section>

          {/* El problema */}
          <section aria-labelledby="h-problema" className="bg-solar-soft/45 py-20 md:py-28">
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

          {/* Cómo funciona */}
          <section aria-labelledby="h-como" className="py-20 md:py-28">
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
          <section aria-labelledby="h-confianza" className="bg-solar-soft/45 py-20 md:py-28">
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
                    quién firmó, cuándo y qué texto aprobó.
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

          {/* Quién hay detrás */}
          <section aria-labelledby="h-quien" className="bg-solar-soft/45 py-20 md:py-24">
            <Container>
              <div className="mx-auto grid max-w-[880px] items-center justify-items-center gap-10 text-center md:grid-cols-[168px_minmax(0,1fr)] md:justify-items-start md:text-left">
                {/* Monograma hasta tener la foto de Diego. */}
                <div
                  aria-hidden="true"
                  className="grid size-32 place-items-center rounded-full border border-ink/12 bg-white md:size-[168px]"
                >
                  <span className="font-serif text-[40px] text-solar-ink italic md:text-[52px]">
                    DS
                  </span>
                </div>
                <div>
                  <Antetitulo>Quién hay detrás</Antetitulo>
                  <Titulo id="h-quien" small>
                    Diego Salazar, desde Pamplona.
                  </Titulo>
                  <p className="mt-4 max-w-[58ch] text-[17px] text-ink/66">
                    Construyo Solaris con Illarium. Antes de enseñarte nada, prefiero entender cómo
                    lleváis hoy los certificados, las cadenas y las expediciones. Si Solaris no
                    encaja, te lo digo.
                  </p>
                  <p className="mt-4 text-[14px] text-ink/62">Illarium · Pamplona, Navarra</p>
                </div>
              </div>
            </Container>
          </section>

          {/* Cierre */}
          <section
            aria-labelledby="h-cierre"
            className="sobre-oscuro bg-ink bg-[radial-gradient(60%_55%_at_50%_0%,rgba(242,181,68,.16),transparent_70%)] py-24 text-center text-white md:py-30"
          >
            <Container>
              <svg
                className="mx-auto mb-6 drop-shadow-[0_0_22px_rgba(242,181,68,.55)]"
                width="46"
                height="46"
                viewBox="0 0 26 26"
                aria-hidden="true"
              >
                <circle
                  cx="13"
                  cy="13"
                  r="12"
                  fill="none"
                  stroke="#F2B544"
                  strokeOpacity=".55"
                  strokeWidth="1"
                />
                <circle cx="13" cy="13" r="7.5" fill="#F2B544" />
              </svg>
              <h2 id="h-cierre" className="headline text-[34px] leading-[1.06] md:text-[50px]">
                ¿Lo vemos con un caso{' '}
                <Evidence italic giro onDark>
                  como el tuyo?
                </Evidence>
              </h2>
              <p className="mx-auto mt-5 max-w-[560px] text-[17px] text-white/76 md:text-[19px]">
                Quince minutos, por videollamada. Con datos de muestra y sin compromiso.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <PedirDemo origin="cierre">Pedir la demo de 15 minutos</PedirDemo>
                <Button as="a" href={MAIL} size="lg" variant="ghost-dark">
                  Escribir a Diego
                </Button>
              </div>
              <p className="mx-auto mt-11 max-w-[620px] text-[13.5px] text-white/62">
                Caso ficticio con datos de muestra. Solaris no certifica el cumplimiento de ninguna
                norma ni sustituye a tu auditoría.
              </p>
            </Container>
          </section>
        </main>

        <footer className="sobre-oscuro border-t border-white/8 bg-ink py-7 pb-10 text-[13.5px] text-white/62">
          <Container className="flex flex-wrap justify-between gap-3">
            <span>Solaris · un producto de Illarium · Pamplona</span>
            <nav aria-label="Legal" className="flex gap-4.5">
              <a href={`${BASE_PATH}/aviso-legal`} className="hover:text-white">
                Aviso legal
              </a>
              <a href={`${BASE_PATH}/privacidad`} className="hover:text-white">
                Privacidad
              </a>
              <a href={`${BASE_PATH}/cookies`} className="hover:text-white">
                Cookies
              </a>
            </nav>
          </Container>
        </footer>
      </div>

      <DemoForm />
    </DemoRequestProvider>
  )
}
