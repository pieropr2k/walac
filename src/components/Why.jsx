import { Container, H2, Section } from './ui'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

const CARDS = [
  {
    title: 'Trato cercano', text: 'Atendemos a tu mascota como si fuera nuestra.', href: '#nosotros', link: 'Conócenos', accent: 'var(--color-brand-pink)',
    icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.7c0 6.1-8 11-8 11z" /></svg>,
  },
  {
    title: 'Tres sedes', text: 'Estamos en Santiago de Surco, Chorrillos y San Borja.', href: '#ubicacion', link: 'Ver ubicación', accent: 'var(--color-brand-turquoise)',
    icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  },
  {
    title: 'Perros y gatos', text: 'Consulta, vacunas, baños y cirugías para los dos.', href: '#servicios', link: 'Ver servicios', accent: '#7CC8D6',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.8" cy="10.2" r="1.9" /><circle cx="9.6" cy="5.9" r="1.9" /><circle cx="14.4" cy="5.9" r="1.9" /><circle cx="18.2" cy="10.2" r="1.9" /><path d="M12 11c-3 0-5.5 3-5.5 5.2 0 1.6 1.4 2.3 2.6 2.3 1 0 1.8-.5 2.9-.5s1.9.5 2.9.5c1.2 0 2.6-.7 2.6-2.3C17.5 14 15 11 12 11z" /></svg>,
  },
  {
    title: 'Ofertas del mes', text: 'Una promoción distinta casi todos los días de la semana.', href: '#promociones', link: 'Ver promociones', accent: 'var(--color-brand-blue)',
    icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" /></svg>,
  },
]

export default function Why() {
  return (
    <Section bg="bg-white">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-[5fr_7fr] lg:gap-12">
          {/* Foto: banner en móvil, columna alta a la izquierda en PC */}
          <figure className="relative m-0 aspect-[16/10] overflow-hidden rounded-[24px] bg-violet-tint shadow-[0_18px_40px_-18px_rgba(106,45,176,.45)] lg:aspect-auto lg:min-h-[520px] lg:rounded-[32px]">
            {/* scale + origin recortan la flecha y los puntos del carrusel de Instagram que trae la foto */}
            <img
              src="/assets/galeria/vet_3.jpg"
              alt="Una integrante del equipo de Veterinaria Walac abraza con cariño a un bulldog francés blanco"
              width="632"
              height="787"
              loading="lazy"
              className="absolute inset-0 size-full origin-top-right scale-[1.12] object-cover object-[60%_35%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,76,82,.75)_0%,transparent_45%)]" />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white lg:p-7">
              <span className="mb-2 inline-block rounded-full bg-brand-turquoise px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide">Trato cercano</span>
              <p className="m-0 font-display text-lg font-extrabold leading-tight lg:text-[26px]">Cuidamos a tu mascota como si fuera nuestra.</p>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center">
            <div className="mb-5 lg:mb-8">
              <H2 className="mb-2">Por qué Walac</H2>
              <p className="max-w-[560px] text-base leading-normal lg:text-[19px]">
                Cerca de tu casa, con trato humano y precios claros.
              </p>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[430px]:grid-cols-2 lg:gap-4">
              {CARDS.map((c) => (
                <li
                  key={c.title}
                  style={{ '--accent': c.accent }}
                  className="group flex flex-col rounded-[20px] border border-line border-l-[5px] border-l-[var(--accent)] bg-white p-4 transition duration-[250ms] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,.12)] lg:rounded-3xl lg:p-5"
                >
                  <span
                    aria-hidden="true"
                    className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent)_22%,white)] text-brand-violet transition-transform duration-[250ms] group-hover:-rotate-6 group-hover:scale-[1.06] lg:size-14 [&>svg]:size-[26px] lg:[&>svg]:size-[30px]"
                  >
                    {c.icon}
                  </span>
                  <h3 className="mb-1 font-display text-[17px] font-bold leading-snug text-ink lg:text-lg">{c.title}</h3>
                  <p className="mb-3 text-sm leading-[1.45] lg:text-[15px]">{c.text}</p>
                  <a href={c.href} className="mt-auto py-1.5 text-sm font-extrabold text-brand-violet no-underline hover:underline">
                    {c.link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
