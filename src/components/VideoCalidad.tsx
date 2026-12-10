'use client'

import { useRef } from 'react'
import { track } from '../lib/analytics'
import { BASE_PATH } from '../lib/site'

// Leyendas de la película, en orden (video/src/Calidad*.tsx). Alternativa en texto al vídeo:
// no tiene voz, y lo que cuenta está escrito en pantalla.
const LEYENDAS: { capitulo: string; lineas: string[] }[] = [
  {
    capitulo: 'Apertura',
    lineas: ['Cada cadena y cada país piden algo distinto.', 'Solaris lo revisa antes de cargar.'],
  },
  {
    capitulo: 'El problema',
    lineas: [
      'El lote está bien. El fallo está en otro documento. Y solo se ve cruzándolos.',
      'Se adelanta el plan de expediciones: Canadá, sin certificado sanitario.',
    ],
  },
  {
    capitulo: '01 · Cruza',
    lineas: [
      'Preguntas: «¿Podemos cargar el 10/11 la expedición a Canadá?». Solaris responde que no, con dos citas.',
      'Abre la página 8 del manual y marca la frase exacta. La regla R-AGR-03 se evalúa siempre igual.',
      'Preguntas quién sustituye a la persona del dossier de la denominación de origen: no consta, y lo dice.',
    ],
  },
  {
    capitulo: '02 · Detecta',
    lineas: [
      'Al abrir el proceso cruza cada regla con cada certificado, ficha y expedición.',
      'Una fecha leída de un escaneo, con confianza 0,74, no se da por cumplida hasta que alguien la valide.',
      'Cinco huecos, cada uno con su regla y la página del manual que lo exige.',
    ],
  },
  {
    capitulo: '03 · Firma',
    lineas: [
      'Exportación intenta aprobar la renovación del IFS Food y no puede: la regla exige a Dirección de Calidad.',
      'Calidad edita el borrador, lo aprueba y queda registrado quién, qué versión y qué evidencia.',
      'El hueco se cierra: de cinco a cuatro.',
    ],
  },
]

export function VideoCalidad() {
  const visto = useRef(false)
  return (
    <figure className="m-0">
      <video
        className="aspect-video w-full rounded-[18px] bg-ink shadow-[0_0_0_1px_rgba(255,255,255,.12),0_50px_120px_-40px_rgba(242,181,68,.35)]"
        aria-label="Película de Solaris para calidad y exportación, con datos de muestra"
        controls
        playsInline
        preload="none"
        poster={`${BASE_PATH}/media/calidad-y-exportacion.jpg`}
        onPlay={() => {
          if (visto.current) return
          visto.current = true
          track('pieza_calidad_video', { accion: 'play' })
        }}
        onEnded={() => track('pieza_calidad_video', { accion: 'fin' })}
      >
        <source src={`${BASE_PATH}/media/calidad-y-exportacion.mp4`} type="video/mp4" />
      </video>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[14px] text-white/66">
        <span>
          <span
            className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-solar align-middle"
            aria-hidden="true"
          />
          Caso ficticio con datos de muestra. Sin voz: todo se lee en pantalla.
        </span>
        <span className="font-mono text-[12.5px]">1 min 32 s</span>
      </figcaption>
      <details className="mt-5 rounded-[14px] border border-white/14 px-5 py-4 text-left text-white/80">
        <summary className="cursor-pointer text-[15px] font-medium text-white">
          Leer lo que cuenta el vídeo
        </summary>
        <dl className="mt-4 grid gap-4 text-[15px] leading-relaxed">
          {LEYENDAS.map((l) => (
            <div key={l.capitulo}>
              <dt className="font-mono text-[12.5px] text-solar">{l.capitulo}</dt>
              {l.lineas.map((t) => (
                <dd key={t} className="m-0 mt-1">
                  {t}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </details>
    </figure>
  )
}
