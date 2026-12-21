import { Button, Chip, Container } from './ui'
import WaIcon from './WaIcon'
import HeroMedia from './HeroMedia'
import HeroBackground from './HeroBackground'
import HeroPromoCard from './HeroPromoCard'
import { HERO_MEDIA, MAPS_DIR, WA_DEFAULT } from '../data'

const ic = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

const FACTS = [
  { label: '3 sedes', sub: 'Surco · Chorrillos · San Borja', href: '#ubicacion',
    icon: <svg {...ic}><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg> },
  { label: 'Perros y gatos', sub: 'Consulta, vacunas, baños y cirugías', href: '#servicios',
    icon: <svg {...ic} fill="currentColor" stroke="none"><circle cx="5.8" cy="10.2" r="1.9" /><circle cx="9.6" cy="5.9" r="1.9" /><circle cx="14.4" cy="5.9" r="1.9" /><circle cx="18.2" cy="10.2" r="1.9" /><path d="M12 11c-3 0-5.5 3-5.5 5.2 0 1.6 1.4 2.3 2.6 2.3 1 0 1.8-.5 2.9-.5s1.9.5 2.9.5c1.2 0 2.6-.7 2.6-2.3C17.5 14 15 11 12 11z" /></svg> },
  { label: 'Promos casi todos los días', sub: 'Mira la de hoy', href: '#promociones',
    icon: <svg {...ic}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" /></svg> },
]

const Wa = () => <WaIcon size={22} />

export default function Hero() {
  const hasFrame = HERO_MEDIA.video || HERO_MEDIA.embed
  return (
    <section className="hero-bg on-dark relative z-[1] flex min-h-[min(82svh,720px)] flex-col justify-center overflow-hidden pt-8 pb-14 text-white lg:min-h-0 lg:justify-start lg:p-0">
      <HeroBackground />

      <Container className="relative lg:pb-[130px] lg:pt-[150px]">
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
        {hasFrame && (
          <div className="order-first mb-8 flex animate-up justify-center lg:order-last lg:mb-0 lg:justify-end">
            <HeroMedia />
          </div>
        )}
        <div>
          <div className="mb-[18px] flex animate-up flex-wrap lg:mb-6">
            <Chip>Santiago de Surco</Chip><Chip>Chorrillos</Chip><Chip>San Borja</Chip><Chip>Perros y gatos</Chip>
          </div>
          <h1 className="mb-3 animate-up font-display text-4xl font-extrabold leading-[1.12] [animation-delay:.1s] [text-shadow:0_2px_16px_rgba(0,0,0,.45)] lg:mb-[18px] lg:text-[48px] lg:leading-[1.08] xl:text-[60px]">
            Tu mascota, en{' '}
            <span className="relative inline-block whitespace-nowrap">
              buenas manos
              <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full lg:h-3.5">
                <path pathLength="1" d="M3 8 C 40 2, 90 12, 130 6 S 185 4, 197 7" fill="none" stroke="var(--color-brand-turquoise)" strokeWidth="5" strokeLinecap="round" className="draw-line" />
              </svg>
            </span>
            .
          </h1>
          <p className="mb-7 animate-up text-lg leading-normal [animation-delay:.25s] [text-shadow:0_1px_10px_rgba(0,0,0,.5)] lg:mb-9 lg:text-[22px]">
            Clínica veterinaria en Surco. Atendemos a tu mascota como si fuera nuestra.
          </p>
          <div className="flex animate-up flex-col gap-3 [animation-delay:.4s] lg:flex-row lg:gap-4">
            <Button pulse href={WA_DEFAULT}>
              <span className="mr-2 inline-flex"><Wa /></span>Escríbenos por WhatsApp
            </Button>
            <Button variant="outline" href={MAPS_DIR}>Cómo llegar</Button>
          </div>
        </div>
        {!hasFrame && <HeroPromoCard />}
        </div>

        {/* Tira de datos reales (enlaza a cada sección) */}
        <ul className="m-0 mt-8 hidden list-none grid-cols-3 gap-3 p-0 sm:grid lg:mt-14 lg:gap-4">
          {FACTS.map((f) => (
            <li key={f.label}>
              <a href={f.href} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 text-white no-underline ring-1 ring-white/20 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/20 lg:p-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-brand-turquoise">{f.icon}</span>
                <span className="min-w-0">
                  <span className="block font-display text-[15px] font-bold leading-tight lg:text-base">{f.label}</span>
                  <span className="block truncate text-xs text-white/85 lg:text-[13px]">{f.sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
