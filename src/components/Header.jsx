import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button, Container } from './ui'
import { NAV, WA_DEFAULT } from '../data'

const WaIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
)

// Sección visible en pantalla (solo en la página de inicio), para resaltarla en el menú.
function useActiveSection(enabled) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) { setActive(''); return }
    const els = NAV.map((n) => document.getElementById(n.href.slice(1))).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const top = () => { if (window.scrollY < 200) setActive('') }
    window.addEventListener('scroll', top, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', top) }
  }, [enabled])
  return active
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const box = useRef(null)
  const toggle = useRef(null)
  const { pathname } = useLocation()
  const active = useActiveSection(pathname === '/')

  // Cierra el menú al cambiar de ruta, con Escape, al tocar fuera o al pasar a escritorio.
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [])

  // Evita que la página de fondo se desplace con el menú abierto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      ref={box}
      className={`sticky top-0 z-30 bg-white/95 backdrop-blur transition-shadow duration-200 print:hidden ${
        scrolled || open ? 'shadow-[0_4px_18px_rgba(0,0,0,.10)]' : 'shadow-[0_1px_0_rgba(0,0,0,.06)]'
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between gap-3 !px-4 lg:h-[84px] lg:!px-5">
        <Link to="/" aria-label="Veterinaria Walac, inicio" className="flex items-center gap-1.5 no-underline lg:gap-2.5">
          <img src="/assets/mascota-walac.jpg" alt="" width="673" height="673" className="size-12 shrink-0 object-contain mix-blend-multiply lg:size-[60px]" />
          <span className="flex flex-col">
            <span aria-hidden="true" className="font-display text-2xl font-extrabold leading-none text-brand-turquoise lg:text-[30px]">
              wal<span className="text-brand-pink">a</span>c
            </span>
            <span className="text-[10px] font-bold tracking-[.08em] text-ink lg:text-[11px] lg:tracking-[.1em]">CLÍNICA VETERINARIA</span>
          </span>
        </Link>

        {/* Escritorio */}
        <nav aria-label="Principal" className="hidden gap-6 lg:flex">
          {NAV.map((n) => {
            const on = active === n.href.slice(1)
            return (
              <Link
                key={n.href}
                to={`/${n.href}`}
                aria-current={on ? 'location' : undefined}
                className={`relative px-1 py-2 text-base font-bold no-underline transition-colors after:absolute after:inset-x-1 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-turquoise after:transition-transform after:duration-200 hover:text-brand-violet hover:after:scale-x-100 ${
                  on ? 'text-brand-violet after:scale-x-100' : 'after:scale-x-0'
                }`}
              >
                {n.label}
              </Link>
            )
          })}
        </nav>
        <Button size="header" href={WA_DEFAULT}>
          <span className="mr-2 inline-flex"><WaIcon size={20} /></span>Escríbenos por WhatsApp
        </Button>

        {/* Móvil: WhatsApp compacto + menú */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener"
            aria-label="Escríbenos por WhatsApp"
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-brand-turquoise px-3 text-sm font-extrabold text-ink no-underline transition-transform active:scale-95 min-[400px]:px-4"
          >
            <WaIcon />
            <span className="hidden min-[400px]:inline">WhatsApp</span>
          </a>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
            className="relative flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-violet-tint text-brand-violet transition-transform active:scale-95"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-150 ${open ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </Container>

      {/* Fondo atenuado y panel del menú móvil */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-full h-screen bg-ink/45 transition-opacity duration-200 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      />
      <div
        id="menu-movil"
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto rounded-b-3xl bg-white px-4 pt-2 pb-5 shadow-[0_18px_30px_rgba(0,0,0,.16)] transition duration-200 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Principal (móvil)">
          <ul className="m-0 flex list-none flex-col p-0">
            {NAV.map((n) => {
              const on = active === n.href.slice(1)
              return (
                <li key={n.href} className="border-b border-line last:border-0">
                  <Link
                    to={`/${n.href}`}
                    onClick={() => setOpen(false)}
                    aria-current={on ? 'location' : undefined}
                    className={`flex min-h-14 items-center justify-between px-2 text-lg font-bold no-underline ${on ? 'text-brand-violet' : 'text-ink'}`}
                  >
                    {n.label}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="opacity-40"><path d="M9 6l6 6-6 6" /></svg>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <Button size="block" href={WA_DEFAULT} className="mt-4">
          <span className="mr-2 inline-flex"><WaIcon /></span>Escríbenos por WhatsApp
        </Button>
        <p className="mt-3 text-center text-xs text-ink/70">Sedes en Surco, Chorrillos y San Borja</p>
      </div>
    </header>
  )
}
