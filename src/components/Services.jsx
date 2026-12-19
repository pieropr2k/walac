import { useCallback, useEffect, useRef, useState } from 'react'
import { Container, H2, Section } from './ui'
import ServiceArt from './ServiceArt'
import { SERVICES, waService } from '../data'

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
)

const Arrow = ({ d, ...props }) => (
  <button
    type="button"
    {...props}
    className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-brand-violet text-white transition duration-200 hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-default disabled:opacity-40 lg:size-[52px]"
  >
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  </button>
)

export default function Services() {
  const track = useRef(null)
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 })
  const [pos, setPos] = useState({ start: true, end: false, left: 0, width: 100 })
  const [dragging, setDragging] = useState(false)

  const update = useCallback(() => {
    const t = track.current
    if (!t) return
    const max = Math.max(t.scrollWidth - t.clientWidth, 1)
    const width = Math.min((t.clientWidth / t.scrollWidth) * 100, 100)
    setPos({
      start: t.scrollLeft <= 2,
      end: t.scrollLeft >= max - 2,
      width,
      left: (t.scrollLeft / max) * (100 - width),
    })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir) => {
    const t = track.current
    const card = t.firstElementChild
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    t.scrollBy({ left: dir * ((card?.getBoundingClientRect().width ?? t.clientWidth) + gap), behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  }

  // Arrastrar con el mouse (en pantallas táctiles ya funciona el deslizamiento nativo).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { active: true, moved: false, x: e.clientX, left: track.current.scrollLeft }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; setDragging(true) }
    if (d.moved) track.current.scrollLeft = d.left - dx
  }
  const endDrag = () => {
    if (!drag.current.active) return
    drag.current.active = false
    setDragging(false)
  }
  // Si hubo arrastre, no abrir el enlace sobre el que se soltó el mouse.
  const onClickCapture = (e) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false }
  }

  return (
    <Section id="servicios" bg="bg-white">
      <Container>
        <div className="mb-5 flex items-end justify-between gap-4 lg:mb-8">
          <div>
            <H2 className="mb-1.5">Servicios</H2>
            <p className="m-0 max-w-[48ch] text-[15px] leading-normal text-ink/80 lg:text-lg">
              Atención para perros y gatos. Elige un servicio y escríbenos por WhatsApp.
            </p>
          </div>
          <div className="flex shrink-0 gap-2 lg:gap-2.5">
            <Arrow d="M15 6l-6 6 6 6" aria-label="Servicio anterior" disabled={pos.start} onClick={() => go(-1)} />
            <Arrow d="M9 6l6 6-6 6" aria-label="Servicio siguiente" disabled={pos.end} onClick={() => go(1)} />
          </div>
        </div>
      </Container>

      <Container className="pr-0 lg:!pr-5">
        <div className="relative">
          {/* Degradados que indican que hay más tarjetas */}
          <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-white to-transparent transition-opacity lg:block ${pos.start ? 'opacity-0' : 'opacity-100'}`} />
          <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white to-transparent transition-opacity lg:block ${pos.end ? 'opacity-0' : 'opacity-100'}`} />

          <div
            ref={track}
            tabIndex={0}
            role="region"
            aria-label="Lista de servicios"
            onScroll={update}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            className={`flex gap-3.5 overflow-x-auto pt-1 pr-5 pb-4 [scrollbar-width:none] lg:cursor-grab lg:gap-5 lg:pr-0 [&::-webkit-scrollbar]:hidden ${
              dragging ? 'cursor-grabbing select-none' : 'snap-x snap-mandatory'
            }`}
          >
            {SERVICES.map((s) => (
              <article
                key={s.name}
                className="group flex basis-[78%] shrink-0 grow-0 snap-start flex-col rounded-[22px] border border-line bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,.06)] transition duration-[250ms] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(106,45,176,.16)] sm:basis-[46%] lg:basis-[calc(25%-15px)] lg:p-3.5"
              >
                <div className="relative mb-3.5 h-[150px] overflow-hidden rounded-[16px] lg:h-[170px]">
                  <ServiceArt name={s.name} className="size-full !rounded-none transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute left-2 top-2 rounded-full bg-brand-blue px-2.5 py-1 text-xs font-extrabold text-ink shadow-[0_2px_8px_rgba(0,0,0,.18)] lg:text-[13px]">
                    {s.tag}
                  </span>
                </div>
                <h3 className="mb-4 min-h-[2.6em] font-display text-lg font-bold leading-snug text-ink lg:text-xl">{s.name}</h3>
                <a
                  href={waService(s.name)}
                  target="_blank"
                  rel="noopener"
                  draggable="false"
                  className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-turquoise px-4 py-3 text-center text-base font-extrabold leading-tight text-ink no-underline transition duration-200 hover:shadow-[0_8px_20px_rgba(0,0,0,.18)] group-hover:-translate-y-0.5"
                >
                  <WaIcon />
                  Consultar por WhatsApp
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Barra de progreso del carrusel */}
        <div aria-hidden="true" className="mt-1 mr-5 h-1.5 overflow-hidden rounded-full bg-line lg:mr-0">
          <div className="relative h-full">
            <div className="absolute h-full rounded-full bg-brand-violet transition-[left,width] duration-150" style={{ left: `${pos.left}%`, width: `${pos.width}%` }} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
