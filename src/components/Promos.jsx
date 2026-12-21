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
