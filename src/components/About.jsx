import { Button, Container, H2, Section } from './ui'
import { MAPS_DIR, WA_DEFAULT } from '../data'

const ic = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

// Datos reales del brief (Instagram y fichas del negocio).
const FACTS = [
  {
    value: '3 sedes', label: 'Surco, Chorrillos y San Borja', color: 'bg-brand-turquoise/25',
    icon: <svg {...ic}><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  },
  {
    value: 'Perros y gatos', label: 'Atención para los dos', color: 'bg-brand-pink/20',
    icon: <svg {...ic} fill="currentColor" stroke="none"><circle cx="5.8" cy="10.2" r="1.9" /><circle cx="9.6" cy="5.9" r="1.9" /><circle cx="14.4" cy="5.9" r="1.9" /><circle cx="18.2" cy="10.2" r="1.9" /><path d="M12 11c-3 0-5.5 3-5.5 5.2 0 1.6 1.4 2.3 2.6 2.3 1 0 1.8-.5 2.9-.5s1.9.5 2.9.5c1.2 0 2.6-.7 2.6-2.3C17.5 14 15 11 12 11z" /></svg>
  },
  {
    value: '39,9 mil', label: 'seguidores en Instagram', color: 'bg-brand-blue/25',
    icon: <svg {...ic}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
  },
]

export default function About() {
  return (
    <Section id="nosotros" bg="bg-surface-soft">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="mb-3 inline-block rounded-full bg-violet-tint px-3 py-1 text-xs font-extrabold uppercase tracking-[.08em] text-brand-violet">Quiénes somos</p>
          <H2>Nosotros</H2>
          <p className="mb-6 text-base leading-relaxed lg:text-xl lg:leading-relaxed">
            En Veterinaria Walac cuidamos a perros y gatos con <strong className="text-brand-violet">cariño</strong> y{' '}
            <strong className="text-brand-violet">compromiso</strong>. Tenemos sedes en Santiago de Surco, Chorrillos y San Borja.
          </p>

          <ul className="m-0 mb-7 grid list-none gap-3 p-0 sm:grid-cols-3">
            {FACTS.map((f) => (
              <li key={f.value} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 sm:flex-col sm:items-start sm:gap-2 lg:p-4">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-brand-violet ${f.color}`}>{f.icon}</span>
                <span>
                  <span className="block font-display text-lg font-bold leading-tight text-ink">{f.value}</span>
                  <span className="block text-[13px] leading-snug text-ink/75">{f.label}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={WA_DEFAULT}>Escríbenos por WhatsApp</Button>
            <Button variant="violet" href={MAPS_DIR}>Cómo llegar</Button>
          </div>
        </div>

        {/* Collage de fotos reales (Instagram @veterinaria.walac) */}
        <div className="relative mx-auto w-full max-w-[560px] pb-10 pl-0 lg:pb-12 lg:pl-8">
          <div aria-hidden="true" className="absolute -right-3 -top-3 size-3/4 rounded-[36px] bg-brand-sky/70 lg:-right-5 lg:-top-5" />
          <div aria-hidden="true" className="absolute -bottom-2 left-6 size-24 rounded-full bg-brand-pink/25 lg:left-10 lg:size-32" />
          <img
            src="/assets/galeria/equipo-3.jpeg"
            alt="Integrantes del equipo de Veterinaria Walac en el área de cirugía"
            width="640"
            height="640"
            loading="lazy"
            className="relative aspect-[4/4] w-full rounded-[28px] border-[6px] border-white object-cover shadow-[0_18px_44px_rgba(106,45,176,.22)] lg:rounded-[32px]"
          />
          <figure className="absolute -bottom-0 left-0 m-0 w-[46%] rotate-[-4deg] overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_14px_32px_rgba(0,0,0,.22)] transition-transform duration-300 hover:rotate-0 lg:w-[44%]">
            <img
              src="/assets/galeria/obra-social-miraflores.jpg"
              alt="Equipo de Walac en una jornada de obra social con la Municipalidad de Miraflores"
              width="640"
              height="640"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="px-2.5 py-2 text-[11px] font-bold leading-tight text-ink lg:text-xs">
              Obra social con la Municipalidad de Miraflores
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  )
}
