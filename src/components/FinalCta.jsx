import { Button, Container } from './ui'
import { MAPS_DIR, WA_DEFAULT } from '../data'

const Paw = ({ className }) => (
  <svg aria-hidden="true" viewBox="0 0 64 64" className={`pointer-events-none absolute fill-white ${className}`}>
    <circle cx="12" cy="30" r="7" /><circle cx="26" cy="14" r="7" /><circle cx="42" cy="14" r="7" /><circle cx="56" cy="30" r="7" />
    <path d="M34 32c-11 0-20 11-20 19 0 6 5 8 10 8 4 0 7-2 10-2s6 2 10 2c5 0 10-2 10-8 0-8-9-19-20-19z" />
  </svg>
)

const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
)

export default function FinalCta() {
  return (
    <section
      aria-labelledby="cta-titulo"
      className="on-dark relative isolate overflow-hidden bg-[linear-gradient(135deg,#0A3A40_0%,var(--color-teal-deep)_45%,#1A6B66_100%)] py-14 text-center text-white lg:py-[100px]"
    >
      {/* Manchas de color difuminadas */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 -z-10 size-72 rounded-full bg-brand-pink/40 blur-3xl lg:size-[420px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-72 rounded-full bg-brand-violet/55 blur-3xl lg:size-[460px]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-turquoise/25 blur-3xl lg:size-[360px]" />

      {/* Huellas decorativas */}
      <Paw className="-z-10 left-[6%] top-[14%] size-14 -rotate-12 opacity-[.07] lg:size-24" />
      <Paw className="-z-10 right-[8%] top-[10%] size-10 rotate-12 opacity-[.08] lg:size-16" />
      <Paw className="-z-10 bottom-[12%] left-[12%] size-10 rotate-[18deg] opacity-[.07] lg:size-20" />
      <Paw className="-z-10 bottom-[16%] right-[6%] size-16 -rotate-6 opacity-[.07] lg:size-28" />

      <Container className="relative">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[.08em] ring-1 ring-white/20 backdrop-blur-sm">
          <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-brand-turquoise" />
          Perros y gatos · Surco, Chorrillos y San Borja
        </p>
        <h2 id="cta-titulo" className="mx-auto mb-3 max-w-[20ch] font-display text-[28px] font-extrabold leading-tight lg:mb-4 lg:max-w-[24ch] lg:text-[46px] lg:leading-[1.15]">
          ¿Tu mascota necesita atención? <span className="text-brand-turquoise">Escríbenos ahora.</span>
        </h2>
        <p className="mx-auto mb-8 max-w-[46ch] text-base leading-normal text-white/90 lg:mb-10 lg:text-xl">
          Cuéntanos qué necesita y te respondemos por WhatsApp.
        </p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:gap-4">
          <Button pulse href={WA_DEFAULT}>
            <span className="mr-2 inline-flex"><WaIcon /></span>Abrir WhatsApp
          </Button>
          <Button variant="outline" href={MAPS_DIR}>Cómo llegar</Button>
        </div>
      </Container>
    </section>
  )
}
