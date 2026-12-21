import { Container, H2, Section } from './ui'

// Fotos de @veterinaria.walac (Instagram). Confirmar permiso de uso con el negocio.
const PHOTOS = [
  { src: 'obra-social-miraflores', w: 640, h: 640, pos: 'object-center', tag: 'Comunidad', title: 'Jornada de obra social', caption: 'Atendiendo mascotas junto a la Municipalidad de Miraflores.', alt: 'Equipo de Veterinaria Walac atendiendo mascotas en una jornada de obra social con la Municipalidad de Miraflores' },
  { src: 'equipo-cirugias', w: 640, h: 640, pos: 'object-center', tag: 'Cirugía', title: 'Nuestro equipo en cirugía', caption: 'Profesionales cuidando a tu mascota en el área quirúrgica.', alt: 'Integrantes del equipo de Veterinaria Walac en el área de cirugía' },
  { src: 'vet_6', w: 1024, h: 1024, pos: 'object-[50%_55%]', tag: 'Clínica', title: 'Cariño desde la sala de espera', caption: 'Un bulldog recibido con mimos por parte del equipo.', alt: 'Tres integrantes del equipo de Veterinaria Walac saludan a un bulldog blanco y marrón en la sala de espera de la clínica' },
]

export default function Gallery() {
  return (
    <Section id="galeria" bg="bg-surface-soft">
      <Container>
        <H2>Nuestro trabajo</H2>
        <p className="-mt-2 mb-6 max-w-[56ch] text-ink/75 lg:mb-8">Momentos reales del equipo de Walac con las mascotas y la comunidad.</p>

        <ul className="m-0 mb-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 lg:mb-8 lg:gap-6">
          {PHOTOS.map((p) => (
            <li key={p.src}>
              <figure tabIndex={0} className="group relative m-0 aspect-square overflow-hidden rounded-[20px] bg-violet-tint shadow-[0_8px_24px_-12px_rgba(106,45,176,.35)] outline-none transition duration-300 focus-visible:ring-4 focus-visible:ring-brand-turquoise hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(106,45,176,.5)]">
                <img
                  src={`/assets/galeria/${p.src}.jpg`}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className={`size-full object-cover transition duration-500 group-hover:scale-105 group-focus-visible:scale-105 ${p.pos}`}
                />
                {/* Degradado + descripción: visible siempre en táctil, al pasar el mouse en escritorio */}
                <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-[linear-gradient(to_top,rgba(15,76,82,.92)_0%,rgba(15,76,82,.6)_60%,transparent_100%)] px-4 pt-14 pb-4 text-white transition duration-300 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
                  <span className="w-fit rounded-full bg-brand-turquoise px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide">{p.tag}</span>
                  <span className="font-display text-[17px] font-extrabold leading-tight">{p.title}</span>
                  <span className="text-[13px] leading-snug text-white/90">{p.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <a
          href="https://instagram.com/veterinaria.walac"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(45deg,#e8793a_0%,#dc2743_50%,#bc1888_100%)] px-6 py-3 text-base font-extrabold text-white no-underline shadow-[0_10px_26px_-6px_rgba(220,39,67,.55),0_4px_14px_-4px_rgba(188,24,136,.45)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(220,39,67,.65),0_6px_20px_-4px_rgba(188,24,136,.55)] lg:min-h-[52px] lg:px-7 lg:text-[17px]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
          </svg>
          Ver más en Instagram
        </a>
      </Container>
    </Section>
  )
}
