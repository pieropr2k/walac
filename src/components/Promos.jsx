import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import WaIcon from './WaIcon'
import { Button, Container, H2, Section } from './ui'
import useToday from '../hooks/useToday'
import { PROMOS, WA_PROMOS, waPromo } from '../data'

const PRICE = 'S/. 120'
const ACCENT = {
  Lunes: 'border-l-brand-pink', Martes: 'border-l-brand-turquoise', Jueves: 'border-l-brand-violet',
  Sábado: 'border-l-brand-blue', Domingo: 'border-l-brand-pink',
}

function Text({ text }) {
  const [a, b] = text.split(PRICE)
  if (b === undefined) return text
  return <>{a}<strong className="whitespace-nowrap rounded-md bg-brand-turquoise/25 px-1.5 py-0.5 font-extrabold text-ink">{PRICE}</strong>{b}</>
}

const Wa = () => <WaIcon size={18} />

const LAMINA = '/assets/promociones-del-mes.jpg'

// Modal nativo (<dialog>): Esc, foco atrapado y fondo inerte vienen del navegador.
function LaminaModal({ dialogRef }) {
  const close = () => dialogRef.current?.close()
  return (
    <dialog
      ref={dialogRef}
      aria-label="Lámina de promociones del mes"
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
      onClose={() => document.body.classList.remove('overflow-hidden')}
      className="m-auto max-h-[100svh] w-full max-w-none overflow-visible bg-transparent p-3 backdrop:bg-ink/80 backdrop:backdrop-blur-sm lg:p-6"
    >
      <div className="relative mx-auto w-fit max-w-full">
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar lámina"
          className="absolute -top-2 -right-2 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink shadow-[0_6px_18px_rgba(0,0,0,.35)] transition hover:scale-105 hover:bg-brand-pink hover:text-white lg:-top-3 lg:-right-3"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <img src={LAMINA} alt="Lámina Promociones del mes" className="block h-auto max-h-[88svh] w-auto max-w-full rounded-[20px] bg-white object-contain shadow-[0_20px_60px_rgba(0,0,0,.5)]" />
      </div>
    </dialog>
  )
}

export default function Promos() {
  const today = useToday()
  const dialogRef = useRef(null)
  const openLamina = () => { document.body.classList.add('overflow-hidden'); dialogRef.current?.showModal() }
  useEffect(() => () => document.body.classList.remove('overflow-hidden'), [])
  return (
    <Section id="promociones" bg="bg-surface-soft">
      <Container>
        <div className="mb-6 lg:mb-9">
          <H2 className="mb-1.5">Promociones</H2>
          <p className="m-0 max-w-[52ch] text-[15px] leading-normal text-ink/80 lg:text-lg">
            Una promoción distinta casi todos los días de la semana. Elige la tuya y escríbenos.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-14">
          <figure className="m-0 mb-6 lg:sticky lg:top-28 lg:mb-0">
            <LaminaModal dialogRef={dialogRef} />
            <img
              src="/assets/promociones-del-mes.jpg"
              alt="Lámina Promociones del mes"
              width="796"
              height="801"
              loading="lazy"
              className="h-auto w-full rounded-[20px] shadow-[0_14px_40px_rgba(106,45,176,.18)] lg:rounded-3xl"
            />
            <figcaption className="mt-3 text-center text-sm">
              <button type="button" onClick={openLamina} className="cursor-pointer border-0 bg-transparent p-0 text-sm font-bold text-brand-violet underline">Ver lámina completa</button>
            </figcaption>
          </figure>

          <div>
            <ul className="m-0 grid list-none gap-3 p-0 lg:gap-4">
              {PROMOS.map((p) => {
                const isToday = !p.tbc && p.day === today
                return (
                  <li
                    key={p.day}
                    className={`rounded-2xl border border-l-[6px] bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,.10)] lg:p-5 ${
                      p.tbc ? 'border-dashed border-line border-l-brand-sky' : `border-line ${ACCENT[p.day] ?? 'border-l-brand-violet'}`
                    } ${isToday ? 'ring-2 ring-brand-pink' : ''}`}
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-[13px] font-extrabold text-ink ${p.tbc ? 'bg-brand-sky' : 'bg-brand-blue'}`}>{p.day}</span>
                      {isToday && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-pink px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                          <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-white" />Hoy
                        </span>
                      )}
                    </div>
                    <p className="m-0 mb-3.5 text-base leading-snug lg:text-[17px]"><Text text={p.text} /></p>
                    <a
                      href={waPromo(p)}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-brand-violet px-4 py-2 text-sm font-extrabold text-brand-violet no-underline transition-colors duration-200 hover:bg-brand-violet hover:text-white"
                    >
                      <Wa />{p.tbc ? 'Consultar el día' : 'Quiero esta promo'}
                    </a>
                  </li>
                )
              })}
            </ul>

            <p className="my-5 text-[13px] lg:text-sm">
              Aplican <Link to="/terminos" className="font-bold text-brand-violet underline">términos y condiciones</Link>.
            </p>
            <Button href={WA_PROMOS}>Escríbenos por WhatsApp</Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
