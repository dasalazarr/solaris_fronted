import { CasoWindow } from '../components/CasoWindow'
import { DemoForm } from '../components/DemoForm'
import { PageEffects } from '../components/PageEffects'
import { Antetitulo, PiezaFooter, SolCierre, Titulo } from '../components/Pieza'
import { PedirDemo } from '../components/PiezaCta'
import { Button, Container, Evidence, Logo, Reveal } from '../components/ui'
import { JURIDICO_PREGUNTA, JURIDICO_WINDOW } from '../data/juridico'
import { DemoRequestProvider } from '../lib/demoRequest'
import { CONTACT_EMAIL } from '../lib/site'

/*
 * Pieza «Jurídico» (ADR-0037, raíz): se comparte solo por enlace directo, con noindex, sin entrada
 * desde la portada ni el sitemap. Habla al socio de un despacho o a una asesoría jurídica de
 * empresa: su vocabulario, sin IA en el titular y sin dar consejo jurídico. El caso es el proceso
 * de muestra `juridico` del producto, con datos ficticios.
 */

const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Solaris · jurídico')}`

/** Los identificadores (AV-9041, R-JUR-03) no se parten al final de la línea. */
function SinCortes({ text }: { text: string }) {
  return (
    <>
      {text.split(/([A-Z]{1,3}(?:-[A-Z0-9]+)+)/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/** Párrafo de la respuesta con sus fuentes; la última palabra no se separa de ellas. */
function Respuesta({ text, citations }: { text: string; citations: readonly number[] }) {
  const cut = text.lastIndexOf(' ') + 1
  return (
    <p className="text-[16px] leading-relaxed text-ink/78">
      <SinCortes text={text.slice(0, cut)} />
      <span className="whitespace-nowrap">
        <SinCortes text={text.slice(cut)} />
        {citations.map((n) => (
          <span
            key={n}
            className="ml-1.5 inline-block rounded-md bg-solar-soft px-1.5 font-mono text-[11.5px] leading-[1.6] font-semibold text-solar-ink"
          >
            <span className="sr-only">fuente </span>
            {n}
          </span>
        ))}
      </span>
    </p>
  )
}

function Pedir(props: Omit<Parameters<typeof PedirDemo>[0], 'pieza' | 'proceso'>) {
  return <PedirDemo pieza="juridico" proceso="Jurídico" {...props} />
}

const PROBLEMAS = [
  {
    title: 'Un plazo que no es el que parece',
    text: 'El aval vence el 15. La póliza pide renovarlo con cinco días de antelación: el plazo acaba el 10.',
    source: 'Póliza M-219 · estipulación novena',
  },
  {
    title: 'Un anexo que no está',
    text: 'La cláusula de cambio de control pide el Anexo IV firmado. En el expediente no consta.',
    source: 'Contrato M-204 · cláusula 18.2',
  },
  {
    title: 'Una adenda sin cotejar',
    text: 'Escaneada, con una línea borrosa que remite a la cláusula 14 del contrato matriz.',
    source: 'Adenda M-227 · párrafo tercero',
  },
]

const PASOS = [
  {
    title: 'Lee tus expedientes',
    text: 'Contratos, pólizas, adendas y anexos. Lo que lee con poca confianza lo marca para que lo valide una persona.',
  },
  {
    title: 'Los cruza con los criterios del despacho',
    text: 'Los criterios son los vuestros y se escriben una vez, contigo, como reglas. Se comprueban siempre igual, sin interpretar.',
  },
  {
    title: 'Te enseña la cláusula y espera la firma',
    text: 'Cada aviso lleva el fragmento exacto. Ninguna acción sale de Solaris sin la firma del rol que pide la regla.',
  },
]

const PRUEBA = [
  'La primera semana escribimos contigo entre tres y cinco criterios de revisión como reglas.',
  'La segunda revisamos contigo hasta 20 expedientes contra esas reglas, cada hallazgo con su documento, página y párrafo.',
  'La tercera te entregamos el resultado y la medida de cuánto tardáis hoy.',
]

export function JuridicoPage() {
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
            <Pedir origin="cabecera" size="sm">
              Pedir una demo
            </Pedir>
          </Container>
        </header>

        <main id="contenido">
          {/* Hero */}
          <section
            id="top"
            aria-labelledby="h-juridico"
            className="scroll-mt-20 pt-14 pb-20 text-center md:pt-20 md:pb-24"
          >
            <Container>
              <Antetitulo>Para despachos y asesorías jurídicas de empresa</Antetitulo>
              <h1
                id="h-juridico"
                className="headline mx-auto mt-5 max-w-[17ch] text-[38px] leading-[1.04] tracking-[-0.03em] md:text-[60px] lg:text-[70px]"
              >
                Lo que exige cada contrato,{' '}
                <Evidence italic giro>
                  revisado antes de que{'\u00a0'}venza.
                </Evidence>
              </h1>
              <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-ink/66 md:text-[19px]">
                Avales que vencen, anexos que no constan, adendas escaneadas sin cotejar. Solaris
                los cruza con los criterios del despacho, te enseña la cláusula exacta y espera la
                firma del socio que corresponde.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button as="a" href="#caso" size="lg">
                  Ver el caso de tres expedientes <span aria-hidden="true">↓</span>
                </Button>
                <Pedir origin="hero" variant="ghost-light">
                  Pedir una demo de 15 minutos
                </Pedir>
              </div>
              <p className="mt-5 text-[13.5px] text-ink/62">
                <span
                  className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-solar align-middle"
                  aria-hidden="true"
                />
                Caso ficticio con datos de muestra: tres expedientes de un despacho mercantil
              </p>

              <div id="caso" className="scroll-mt-20">
                <CasoWindow caso={JURIDICO_WINDOW} />
              </div>
              <p className="mt-4 text-[14px] text-ink/62">
                Pulsa cada aviso para ver la cláusula que lo exige.
              </p>
            </Container>
          </section>

          {/* El problema */}
          <section aria-labelledby="h-problema" className="bg-solar-soft/45 py-20 md:py-28">
            <Container>
              <Antetitulo>El problema</Antetitulo>
              <Titulo id="h-problema">
                El contrato está firmado.{' '}
                <Evidence italic giro>
                  El riesgo, en lo que falta.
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
                Ninguno se ve leyendo un documento. Se ve{' '}
                <em className="font-serif">cruzando el expediente.</em>
              </p>
            </Container>
          </section>

          {/* Preguntar: la pregunta preparada del proceso y su respuesta citada */}
          <section
            aria-labelledby="h-pregunta"
            className="sobre-oscuro bg-ink bg-[radial-gradient(70%_50%_at_50%_100%,rgba(242,181,68,.14),transparent_70%)] py-20 text-white md:py-28"
          >
            <Container>
              <div className="mx-auto max-w-[1040px]">
                <Antetitulo onDark>Pregúntale al expediente</Antetitulo>
                <h2
                  id="h-pregunta"
                  className="headline mt-3.5 text-[32px] leading-[1.06] md:text-[46px] lg:text-[50px]"
                >
                  Una respuesta,{' '}
                  <Evidence italic giro onDark>
                    con su cláusula.
                  </Evidence>
                </h2>
                <p className="mt-5 max-w-[60ch] text-[17px] text-white/72 md:text-[18px]">
                  Preguntas como se lo preguntarías a un compañero. Solaris responde con el
                  documento, la página y el párrafo, o dice «no consta».
                </p>

                <figure className="mt-10 overflow-hidden rounded-[18px] border border-white/10 bg-sheet text-left text-ink md:mt-12">
                  <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-[#f6f5f1] px-3.5 py-2.5">
                    <span className="truncate font-mono text-[11.5px] text-ink/62">
                      solaris · Preguntar · Jurídico y mercantil
                    </span>
                    <span className="flex-none rounded-full bg-solar-soft px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap text-solar-ink">
                      Datos de muestra
                    </span>
                  </div>
                  <div className="grid gap-5 px-4 py-5 md:px-8 md:py-7">
                    <p className="max-w-[56ch] justify-self-end rounded-2xl rounded-br-md bg-ink px-4 py-3 text-[15.5px] leading-snug text-white">
                      <span className="sr-only">Pregunta: </span>
                      {JURIDICO_PREGUNTA.question}
                    </p>
                    <div className="grid gap-3.5">
                      <p className="text-[17px] font-semibold tracking-[-0.01em]">
                        {JURIDICO_PREGUNTA.lead}
                      </p>
                      {JURIDICO_PREGUNTA.paragraphs.map((p) => (
                        <Respuesta key={p.text} text={p.text} citations={p.citations} />
                      ))}
                    </div>
                    <figcaption className="border-t border-dashed border-ink/18 pt-4">
                      <p className="mb-2 text-[12.5px] font-semibold text-ink/62">Fuentes</p>
                      <ol className="grid gap-1.5">
                        {JURIDICO_PREGUNTA.sources.map((s, i) => (
                          <li
                            key={s}
                            className="flex items-start gap-2 font-mono text-[11.5px] leading-snug text-ink/62"
                          >
                            <span className="flex-none font-semibold text-solar-ink">{i + 1}</span>
                            <span className="[overflow-wrap:anywhere]">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </figcaption>
                  </div>
                </figure>
              </div>
            </Container>
          </section>

          {/* Cómo funciona */}
          <section aria-labelledby="h-como" className="py-20 md:py-28">
            <Container>
              <Antetitulo>Cómo funciona</Antetitulo>
              <Titulo id="h-como">
                El despacho dice qué vigilar.{' '}
                <Evidence italic giro>
                  Firma el socio.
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
                Confiar un expediente a un programa{' '}
                <Evidence italic giro>
                  no debería ser un acto de fe.
                </Evidence>
              </Titulo>
              <div className="mt-12 grid gap-4 md:grid-cols-2">
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Cada aviso, con su cláusula
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Documento, página y fragmento literal. Si no hay fuente, lo dice: «no consta».
                  </p>
                  <span className="mt-2 justify-self-start rounded-lg bg-solar-soft px-2.5 py-1.5 font-mono text-[12px] text-solar-ink">
                    Póliza M-219 · estipulación novena · pág. 6
                  </span>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Las reglas son las del despacho
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Las escribimos contigo, con tus palabras. Solaris no interpreta la ley ni da
                    consejo jurídico: comprueba lo que el despacho ya ha decidido.
                  </p>
                  <p className="mt-2 rounded-r-[10px] border-l-[3px] border-solar bg-sheet px-3.5 py-2.5 font-serif text-[16.5px] leading-normal">
                    Ningún requerimiento sale sin la aprobación del socio director del expediente.
                  </p>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Firma quien debe firmar
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Un asociado puede preparar el borrador, pero solo aprueba el rol que pide la
                    regla. Queda registrado quién firmó, cuándo y qué texto aprobó.
                  </p>
                  <span className="mt-2 justify-self-start rounded-full bg-solar-soft px-3 py-1 text-[13px] font-semibold text-solar-ink">
                    Pendiente de firma: Socio director del expediente
                  </span>
                </article>
                <article className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em]">
                    Tus expedientes, en el despacho
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    En el piloto, Solaris se instala en el despacho y trabaja sin salir a internet.
                    La demo solo usa datos de muestra.
                  </p>
                  <span className="mt-2 justify-self-start rounded-full bg-niebla px-3 py-1 text-[13px] font-semibold text-niebla-ink">
                    En tu piloto
                  </span>
                </article>
              </div>
            </Container>
          </section>

          {/* Hoy y la prueba de 21 días */}
          <section aria-labelledby="h-hoy" className="py-20 text-center md:py-28">
            <Container>
              <Antetitulo>Sin prometer de más</Antetitulo>
              <Titulo id="h-hoy">
                Hoy, una demo.{' '}
                <Evidence italic giro>
                  Después, tus expedientes.
                </Evidence>
              </Titulo>
              <div className="mx-auto mt-12 grid max-w-[980px] gap-4 text-left md:grid-cols-2">
                <article className="grid content-start gap-3 rounded-[18px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <span className="justify-self-start rounded-full bg-salvia px-3 py-1 text-[12.5px] font-semibold text-salvia-ink">
                    Hoy · demo con datos de muestra
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-[-0.018em]">
                    Tres expedientes ficticios, en 15 minutos
                  </h3>
                  <p className="text-[16px] text-ink/66">
                    Un contrato, una póliza de aval y una adenda escaneada, con las reglas del
                    despacho. Recorremos cada aviso con su cláusula y ves cómo un asociado no puede
                    aprobar lo que le toca al socio.
                  </p>
                </article>
                <article className="grid content-start gap-3 rounded-[18px] border border-ink/10 bg-white p-6 md:p-7.5">
                  <span className="justify-self-start rounded-full bg-niebla px-3 py-1 text-[12.5px] font-semibold text-niebla-ink">
                    Después · prueba de 21 días
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-[-0.018em]">
                    Un tipo de asunto, con tus criterios
                  </h3>
                  <ol className="grid list-decimal gap-1.5 pl-5 text-[16px] text-ink/66 marker:text-solar-ink">
                    {PRUEBA.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                  <p className="text-[16px] text-ink/66">
                    Durante la prueba, tus documentos no entran en ningún sistema nuestro.
                  </p>
                </article>
              </div>
            </Container>
          </section>

          {/* Cierre */}
          <section
            aria-labelledby="h-cierre"
            className="sobre-oscuro bg-ink bg-[radial-gradient(60%_55%_at_50%_0%,rgba(242,181,68,.16),transparent_70%)] py-24 text-center text-white md:py-30"
          >
            <Container>
              <SolCierre />
              <h2 id="h-cierre" className="headline text-[34px] leading-[1.06] md:text-[50px]">
                ¿Lo vemos con un expediente{' '}
                <Evidence italic giro onDark>
                  como los tuyos?
                </Evidence>
              </h2>
              <p className="mx-auto mt-5 max-w-[560px] text-[17px] text-white/76 md:text-[19px]">
                Quince minutos, por videollamada. Con datos de muestra y sin compromiso.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Pedir origin="cierre">Pedir la demo de 15 minutos</Pedir>
                <Button as="a" href={MAIL} size="lg" variant="ghost-dark">
                  Escribir a Diego
                </Button>
              </div>
              <p className="mx-auto mt-11 max-w-[620px] text-[13.5px] text-white/62">
                Caso ficticio con datos de muestra. Solaris no da asesoramiento jurídico ni
                sustituye el criterio de quien firma.
              </p>
            </Container>
          </section>
        </main>

        <PiezaFooter />
      </div>

      <DemoForm />
    </DemoRequestProvider>
  )
}
