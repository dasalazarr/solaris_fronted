'use client'

import { useRef } from 'react'
import { track } from '../lib/analytics'
import { useArea } from '../lib/area'
import { BASE_PATH } from '../lib/site'
import { Container, Evidence, Reveal, SectionTitle } from './ui'

/**
 * Retrasa la imagen de portada hasta que se acerca la sección. Aún no está en los tipos de React;
 * los navegadores que no lo conocen lo ignoran y queda `preload="none"`.
 */
const LAZY = { loading: 'lazy' } as object

/**
 * «En uso»: la película del proceso del área (video/, `render-all.mjs web`). Las dos tienen el mismo
 * montaje y la misma duración: apertura, problema, Cruza, Detecta, Firma y cierre.
 */
export function VideoArea() {
  const { area } = useArea()
  const { video } = area
  const src = `${BASE_PATH}/media/${video.file}`
  const seen = useRef(new Set<string>())

  return (
    <section
      id="video"
      className="bg-ink bg-[radial-gradient(70%_50%_at_50%_100%,rgba(242,181,68,.14),transparent_70%)] py-24 text-white md:py-32"
    >
      <Container>
        <div className="mx-auto max-w-[1040px]">
          <SectionTitle eyebrow="En uso" tone="light" sub={video.sub}>
            {video.claim}{' '}
            <Evidence italic onDark giro>
              {video.giro}
            </Evidence>
          </SectionTitle>
          <Reveal className="mt-12">
            <figure className="m-0">
              <video
                key={video.file}
                width={1280}
                height={720}
                className="aspect-video h-auto w-full rounded-[18px] bg-ink shadow-[0_0_0_1px_rgba(255,255,255,.12),0_50px_120px_-40px_rgba(242,181,68,.35)]"
                aria-label={video.label}
                controls
                playsInline
                preload="none"
                {...LAZY}
                poster={`${src}.jpg`}
                onPlay={() => {
                  if (seen.current.has(video.file)) return
                  seen.current.add(video.file)
                  track('video_area', { accion: 'play' })
                }}
                onEnded={() => track('video_area', { accion: 'fin' })}
              >
                <source src={`${src}.mp4`} type="video/mp4" />
              </video>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[14px] text-white/66">
                <span>Sin voz: todo se lee en pantalla.</span>
                <span className="font-mono text-[12.5px]">{video.duration}</span>
              </figcaption>
              <details className="mt-5 rounded-[14px] border border-white/14 px-5 py-4 text-white/80">
                <summary className="cursor-pointer text-[15px] font-medium text-white">
                  Leer lo que cuenta el vídeo
                </summary>
                <dl className="mt-4 grid gap-4 text-[15px] leading-relaxed">
                  {video.chapters.map((c) => (
                    <div key={c.title}>
                      <dt className="font-mono text-[12.5px] text-solar">{c.title}</dt>
                      {c.lines.map((t) => (
                        <dd key={t} className="m-0 mt-1">
                          {t}
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </details>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
