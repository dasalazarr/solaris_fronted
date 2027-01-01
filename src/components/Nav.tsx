'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/content'
import type { NavLink, Profile } from '../data/content'
import { useDemoRequest } from '../lib/demoRequest'
import { Button, Logo, cx } from './ui'

export type NavDemo = {
  /** Origen en el formulario y la analítica; el menú móvil añade «-movil». */
  origin: string
  label: string
  /** Texto del botón en pantallas estrechas. */
  short: string
  perfil?: Profile
  proceso?: string
}

const DEMO_PORTADA: NavDemo = {
  origin: 'nav',
  label: 'Solicitar demostración',
  short: 'Demostración',
}

/** Cabecera común. Las páginas por área pasan sus enlaces, su botón y la ruta de la portada. */
export function Nav({
  links = NAV_LINKS,
  tone = 'dark',
  homeHref = '#top',
  homeLabel = 'Solaris, inicio',
  demo = DEMO_PORTADA,
}: {
  links?: readonly NavLink[]
  /** Fondo de la página bajo la cabecera. */
  tone?: 'dark' | 'light'
  homeHref?: string
  homeLabel?: string
  demo?: NavDemo
}) {
  const light = tone === 'light'
  const menuButton = useRef<HTMLButtonElement>(null)
  const iconButton = cx(
    'grid size-9 place-items-center rounded-full ring-1',
    light ? 'text-ink ring-ink/15' : 'text-white ring-white/15',
  )
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { requestDemo } = useDemoRequest()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    document.body.toggleAttribute('data-menu-abierto', menuOpen)
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.removeAttribute('data-menu-abierto')
    }
  }, [menuOpen])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 h-16 transition-[background-color,border-color,backdrop-filter] duration-300',
        'border-b',
        !scrolled && 'border-transparent bg-transparent',
        scrolled && (light ? 'border-ink/10 bg-sheet/90' : 'border-white/8 bg-ink/90'),
        // El desenfoque encierra al menú móvil (position: fixed) en los 64 px de la cabecera.
        scrolled && !menuOpen && 'backdrop-blur-xl',
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-full max-w-[1200px] items-center gap-6 px-5 md:px-8 xl:px-0"
      >
        <a href={homeHref} className="shrink-0" aria-label={homeLabel}>
          <Logo breathe tone={light ? 'dark' : 'light'} />
        </a>
        <ul className="mx-auto hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cx(
                  'rounded-full px-3.5 py-2 text-[14px] transition-colors',
                  light ? 'text-ink/70 hover:text-ink' : 'text-white/70 hover:text-white',
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Button size="sm" onClick={() => requestDemo(demo.origin, demo.perfil, demo.proceso)}>
            <span className="sm:hidden">{demo.short}</span>
            <span className="hidden sm:inline">{demo.label}</span>
          </Button>
          <button
            ref={menuButton}
            type="button"
            className={cx('lg:hidden', iconButton)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-4.5" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className={cx(
            'fixed inset-0 z-50 flex flex-col px-5 pt-4 pb-8 lg:hidden',
            light ? 'bg-sheet' : 'bg-ink',
          )}
        >
          <div className="flex h-8 items-center justify-between">
            <Logo withBy tone={light ? 'dark' : 'light'} />
            <button
              type="button"
              className={iconButton}
              aria-label="Cerrar menú"
              onClick={() => {
                setMenuOpen(false)
                menuButton.current?.focus()
              }}
              autoFocus
            >
              <X className="size-4.5" />
            </button>
          </div>
          <ul className="mt-12 flex flex-col">
            {links.map((l) => (
              <li
                key={l.href}
                className={cx('border-b', light ? 'border-ink/10' : 'border-white/8')}
              >
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={cx(
                    'block py-4 text-[28px] font-semibold tracking-[-0.02em]',
                    light ? 'text-ink' : 'text-white',
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            size="lg"
            className="mt-auto w-full"
            onClick={() => {
              setMenuOpen(false)
              requestDemo(`${demo.origin}-movil`, demo.perfil, demo.proceso)
            }}
          >
            {demo.label}
          </Button>
        </div>
      )}
    </header>
  )
}
