import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Container, H2, Section } from './ui'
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

// Día de la semana actual en Lima (ej. "Lunes"), para resaltar la promoción de hoy.
function useToday() {
  const [today, setToday] = useState('')
  useEffect(() => {
    const d = new Date().toLocaleDateString('es-PE', { weekday: 'long', timeZone: 'America/Lima' })
    setToday(d.charAt(0).toUpperCase() + d.slice(1))
  }, [])
  return today
}

const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
)

export default function Promos() {
  const today = useToday()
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
            <img
              src="/assets/promociones-del-mes.jpg"
              alt="Lámina Promociones del mes"
              width="796"
              height="801"
              loading="lazy"
              className="h-auto w-full rounded-[20px] shadow-[0_14px_40px_rgba(106,45,176,.18)] lg:rounded-3xl"
            />
            <figcaption className="mt-3 text-center text-sm">
              <a href="/assets/promociones-del-mes.jpg" target="_blank" rel="noopener" className="font-bold text-brand-violet underline">Ver lámina completa</a>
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
                      <WaIcon />{p.tbc ? 'Consultar el día' : 'Quiero esta promo'}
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
