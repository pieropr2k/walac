import { Link } from 'react-router-dom'
import { Button, Container } from './ui'
import useToday from '../hooks/useToday'
import { PROMOS, waPromo } from '../data'

const ic = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

// Las 3 promociones destacadas. El texto completo sale de PROMOS; aquí solo se arma el dato grande.
const FEATURED = [
  { day: 'Lunes', big: '3x2', title: 'Baño normal',
    icon: <svg {...ic}><path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z" /></svg> },
  { day: 'Martes', big: '½ precio', title: 'Consulta veterinaria',
    icon: <svg {...ic}><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.7c0 6.1-8 11-8 11z" /></svg> },
  { day: 'Domingo', big: 'S/. 120', title: 'Consulta + vacuna + desparasitación + antipulgas',
    icon: <svg {...ic}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" /></svg> },
]

export default function OfferStrip() {
  const today = useToday()
  const items = FEATURED.map((f) => ({ ...f, promo: PROMOS.find((p) => p.day === f.day) })).filter((f) => f.promo)

  return (
    <section aria-labelledby="ofertas-titulo" className="on-dark relative overflow-hidden bg-[linear-gradient(120deg,#5A22A0_0%,var(--color-brand-violet)_55%,#8A45D6_100%)] py-6 text-white lg:py-8">
      <svg aria-hidden="true" viewBox="0 0 64 64" className="pointer-events-none absolute -right-6 -top-6 size-40 rotate-12 fill-white/[.07] lg:size-64">
        <circle cx="12" cy="30" r="7" /><circle cx="26" cy="14" r="7" /><circle cx="42" cy="14" r="7" /><circle cx="56" cy="30" r="7" />
        <path d="M34 32c-11 0-20 11-20 19 0 6 5 8 10 8 4 0 7-2 10-2s6 2 10 2c5 0 10-2 10-8 0-8-9-19-20-19z" />
      </svg>

      <Container className="relative grid gap-5 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-8">
        <div>
          <p className="mb-1 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[.08em]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" /></svg>
            Ofertas
          </p>
          <h2 id="ofertas-titulo" className="m-0 font-display text-[22px] font-extrabold leading-tight lg:text-[28px]">Promociones del mes</h2>
          <p className="mt-1 mb-0 text-[13px] text-white/90 lg:text-sm">
            Aplican <Link to="/terminos" className="font-bold text-white underline">términos y condiciones</Link>.
          </p>
        </div>

        <ul className="m-0 -mx-5 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-0 px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {items.map((f) => {
            const isToday = f.day === today
            return (
              <li key={f.day} className="flex basis-[74%] shrink-0 snap-start sm:basis-[44%] lg:basis-auto">
                <a
                  href={waPromo(f.promo)}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${f.day}: ${f.promo.text}. Consultar por WhatsApp`}
                  className={`group flex w-full flex-col rounded-2xl bg-white/12 p-4 text-white no-underline ring-1 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-white/20 lg:p-[18px] ${
                    isToday ? 'ring-2 ring-brand-turquoise' : 'ring-white/20'
                  }`}
                >
                  <span className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-brand-blue px-3 py-1 text-[13px] font-extrabold text-ink">{f.day}</span>
                    {isToday && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-pink px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide">
                        <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-white" />Hoy
                      </span>
                    )}
                    <span className="ml-auto flex size-9 items-center justify-center rounded-full bg-white/15 text-brand-turquoise">{f.icon}</span>
                  </span>
                  <span className="block font-display text-[34px] font-extrabold leading-none text-white lg:text-[38px]">{f.big}</span>
                  <span className="mt-2 mb-4 block text-[15px] leading-snug text-white/90">{f.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-turquoise">
                    Quiero esta promo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <Button href="#promociones" className="lg:flex-none">Ver todas</Button>
      </Container>
    </section>
  )
}
