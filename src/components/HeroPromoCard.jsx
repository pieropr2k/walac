import { Link } from 'react-router-dom'
import WaIcon from './WaIcon'
import useToday from '../hooks/useToday'
import { PROMOS, WA_PROMOS, waPromo } from '../data'

const PRICE = 'S/. 120'

const Wa = () => <WaIcon size={20} />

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
          <Wa />{promo ? 'Quiero esta promo' : 'Consultar por WhatsApp'}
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
