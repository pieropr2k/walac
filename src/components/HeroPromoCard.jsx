import { Link } from 'react-router-dom'
import useToday from '../hooks/useToday'
import { PROMOS, WA_PROMOS, waPromo } from '../data'

const PRICE = 'S/. 120'

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
)

function Text({ text }) {
  const [a, b] = text.split(PRICE)
  if (b === undefined) return text
  return <>{a}<strong className="whitespace-nowrap rounded-md bg-brand-turquoise px-1.5 py-0.5 text-ink">{PRICE}</strong>{b}</>
}

// Tarjeta de vidrio con la promoción del día (solo PC). Sin promoción hoy, invita a consultar.
export default function HeroPromoCard() {
  const today = useToday()
  const promo = PROMOS.find((p) => !p.tbc && p.day === today)

  return (
    <>
      <aside
        aria-label="Promoción de hoy"
        className="hidden w-full max-w-[400px] animate-up lg:block lg:justify-self-end rounded-3xl bg-white/12 p-6 text-left ring-1 ring-white/25 backdrop-blur-md [animation-delay:.5s] shadow-[0_24px_60px_rgba(0,0,0,.35)] xl:p-7"
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-pink px-3 py-1 text-xs font-extrabold uppercase tracking-[.08em]">
          <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-white" />
          {promo ? `Promo de hoy · ${promo.day}` : 'Promociones del mes'}
        </p>
        <p className="mb-5 font-display text-2xl font-extrabold leading-snug xl:text-[28px]">
          {promo ? <Text text={promo.text} /> : 'Una promoción distinta casi todos los días.'}
        </p>
        <a
          href={promo ? waPromo(promo) : WA_PROMOS}
          target="_blank"
          rel="noopener"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-turquoise px-5 py-3 text-base font-extrabold text-ink no-underline transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,.3)]"
        >
          <WaIcon />{promo ? 'Quiero esta promo' : 'Consultar por WhatsApp'}
        </a>
        <p className="mt-3 mb-0 text-center text-sm text-white/85">
          <a href="#promociones" className="font-bold text-white underline">Ver todas las promociones</a>
          {' · '}
          <Link to="/terminos" className="text-white/85 underline">Términos</Link>
        </p>
      </aside>
    </>
  )
}
