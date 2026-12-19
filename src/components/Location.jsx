import { useRef, useState } from 'react'
import { Button, Container, H2, Section } from './ui'
import { PHONE, PHONE_HREF, SEDES, waSede } from '../data'

const Pin = ({ className = '' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export default function Location() {
  const [i, setI] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const tabs = useRef([])
  const sede = SEDES[i]

  const select = (n) => { if (n !== i) { setLoaded(false); setI(n) } }

  // Flechas del teclado entre pestañas (patrón WAI-ARIA tabs).
  const onKeyDown = (e) => {
    const k = e.key
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(k)) return
    e.preventDefault()
    const last = SEDES.length - 1
    const n = k === 'Home' ? 0 : k === 'End' ? last : (i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1) + SEDES.length) % SEDES.length
    select(n)
    tabs.current[n]?.focus()
  }

  return (
    <Section id="ubicacion" bg="bg-white">
      <Container className="flex flex-col lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-12">
        <div className="mb-5 lg:col-start-1 lg:row-start-1 lg:mb-6">
          <H2 className="mb-1.5">Ubicación</H2>
          <p className="m-0 text-[15px] leading-normal text-ink/80 lg:text-lg">Tenemos 3 sedes. Elige una para ver su mapa.</p>
        </div>

        {/* Pestañas de sedes */}
        <div
          role="tablist"
          aria-label="Sedes de Veterinaria Walac"
          onKeyDown={onKeyDown}
          className="mb-4 grid grid-cols-3 gap-2 lg:col-start-1 lg:row-start-2 lg:mb-5 lg:grid-cols-1 lg:gap-3"
        >
          {SEDES.map((s, n) => {
            const on = n === i
            return (
              <button
                key={s.id}
                ref={(el) => { tabs.current[n] = el }}
                id={`tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="mapa-sede"
                tabIndex={on ? 0 : -1}
                onClick={() => select(n)}
                className={`group flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 px-2 py-3 text-center text-[15px] font-extrabold transition duration-200 lg:justify-start lg:px-4 lg:py-3.5 lg:text-left lg:text-base ${
                  on
                    ? 'border-brand-violet bg-brand-violet text-white shadow-[0_10px_24px_-8px_rgba(106,45,176,.6)]'
                    : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand-violet/50 hover:bg-violet-tint'
                }`}
              >
                <span className={`hidden size-10 shrink-0 items-center justify-center rounded-xl lg:flex ${on ? 'bg-white/20' : 'bg-violet-tint text-brand-violet'}`}>
                  <Pin />
                </span>
                <span className="min-w-0">
                  <span className="block leading-tight">Sede {s.name}</span>
                  <span className={`mt-0.5 hidden text-[13px] font-normal leading-snug lg:block ${on ? 'text-white/90' : 'text-ink/70'}`}>{s.address}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Mapa */}
        <div
          id="mapa-sede"
          role="tabpanel"
          aria-labelledby={`tab-${sede.id}`}
          className="relative mb-4 h-[300px] overflow-hidden rounded-[20px] border border-line bg-violet-tint shadow-[0_10px_30px_rgba(0,0,0,.08)] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:h-full lg:min-h-[480px] lg:rounded-3xl"
        >
          <iframe
            key={sede.id}
            title={`Mapa: Veterinaria Walac, sede ${sede.name}, ${sede.address}`}
            src={sede.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 size-full border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div aria-hidden={loaded} className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-brand-violet transition-opacity duration-300 ${loaded ? 'opacity-0' : 'animate-pulse opacity-100'}`}>
            <Pin className="size-10" />
            <span className="text-sm font-bold">Cargando mapa de {sede.name}…</span>
          </div>
        </div>

        {/* Detalle de la sede elegida */}
        <div aria-live="polite" className="lg:col-start-1 lg:row-start-3 lg:self-start">
          <div className="mb-4 rounded-2xl bg-surface-soft p-4 lg:p-5">
            <p className="m-0 mb-1 text-xs font-extrabold uppercase tracking-[.08em] text-brand-violet">Sede {sede.name}</p>
            <p className="m-0 mb-2 text-lg font-bold leading-snug lg:text-xl">{sede.address}</p>
            <p className="m-0 mb-1 text-[15px]">WhatsApp: <a href={PHONE_HREF} className="font-bold text-brand-violet">{PHONE}</a></p>
            <p className="m-0 text-sm text-ink/75">Escríbenos por WhatsApp para confirmar el horario.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-wrap">
            <Button href={sede.dirUrl}>Cómo llegar</Button>
            <Button variant="violet" href={sede.mapUrl}>Ver en el mapa completo</Button>
          </div>
          <a href={waSede(sede.name)} target="_blank" rel="noopener" className="mt-4 inline-block text-sm font-extrabold text-brand-violet underline">
            Preguntar por la sede {sede.name} por WhatsApp
          </a>
        </div>
      </Container>
    </Section>
  )
}
