import { Link } from 'react-router-dom'
import { Button, Container } from './ui'
import { PROMOS } from '../data'

// Las 3 promociones destacadas del mes (se toman de PROMOS para no repetir textos).
const FEATURED = ['Lunes', 'Martes', 'Domingo']
const PRICE = 'S/. 120'

function PromoText({ text }) {
  const [a, b] = text.split(PRICE)
  if (b === undefined) return text
  return <>{a}<strong className="whitespace-nowrap rounded-md bg-brand-turquoise px-1.5 py-0.5 text-ink">{PRICE}</strong>{b}</>
}

export default function OfferStrip() {
  const items = FEATURED.map((d) => PROMOS.find((p) => p.day === d)).filter(Boolean)
  return (
    <section aria-labelledby="ofertas-titulo" className="on-dark relative overflow-hidden bg-[linear-gradient(120deg,#5A22A0_0%,var(--color-brand-violet)_55%,#8A45D6_100%)] py-6 text-white lg:py-8">
      <svg aria-hidden="true" viewBox="0 0 64 64" className="pointer-events-none absolute -right-6 -top-6 size-40 rotate-12 fill-white/[.07] lg:size-64">
        <circle cx="12" cy="30" r="7" /><circle cx="26" cy="14" r="7" /><circle cx="42" cy="14" r="7" /><circle cx="56" cy="30" r="7" /><path d="M34 32c-11 0-20 11-20 19 0 6 5 8 10 8 4 0 7-2 10-2s6 2 10 2c5 0 10-2 10-8 0-8-9-19-20-19z" />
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
          {items.map((p) => (
            <li key={p.day} className="basis-[78%] shrink-0 snap-start rounded-2xl bg-white/12 p-4 ring-1 ring-white/20 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/20 sm:basis-[46%] lg:basis-auto">
              <span className="mb-2 inline-block rounded-full bg-brand-blue px-3 py-1 text-[13px] font-extrabold text-ink">{p.day}</span>
              <p className="m-0 text-[15px] leading-snug lg:text-base"><PromoText text={p.text} /></p>
            </li>
          ))}
        </ul>

        <Button href="#promociones" className="lg:flex-none">Ver todas</Button>
      </Container>
    </section>
  )
}
