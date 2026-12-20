import type { ReactNode } from 'react'
import { BASE_PATH } from '../lib/site'
import { Container, cx } from './ui'

/* Piezas comunes de las páginas por enlace directo (ADR-0037, raíz). */

export function Antetitulo({
  children,
  onDark = false,
}: {
  children: ReactNode
  onDark?: boolean
}) {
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

export function Titulo({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="headline mt-3.5 text-[32px] leading-[1.06] md:text-[46px] lg:text-[50px]"
    >
      {children}
    </h2>
  )
}

/** El sol de Solaris sobre el cierre oscuro. */
export function SolCierre() {
  return (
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
  )
}

export function PiezaFooter() {
  return (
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
  )
}
