import { Container, H2, Section } from './ui'

// Fotos de @veterinaria.walac (Instagram). Confirmar permiso de uso con el negocio.
const PHOTOS = [
  { src: 'obra-social-miraflores', w: 640, h: 640, pos: 'object-center', alt: 'Equipo de Veterinaria Walac atendiendo mascotas en una jornada de obra social con la Municipalidad de Miraflores' },
  { src: 'equipo-cirugias', w: 640, h: 640, pos: 'object-center', alt: 'Integrantes del equipo de Veterinaria Walac en el área de cirugía' },
  { src: 'equipo-jorge-noelia', w: 480, h: 854, pos: 'object-[50%_30%]', alt: 'Jorge Rios y Noelia Casas, del equipo de Veterinaria Walac, en la clínica' },
]

export default function Gallery() {
  return (
    <Section id="galeria" bg="bg-surface-soft">
      <Container>
        <H2>Nuestro trabajo</H2>
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mb-7 lg:gap-5">
          {PHOTOS.map((p) => (
            <img key={p.src} src={`/assets/galeria/${p.src}.jpg`} alt={p.alt} width={p.w} height={p.h} loading="lazy" className={`h-[280px] w-full rounded-[20px] object-cover lg:h-[360px] ${p.pos}`} />
          ))}
        </div>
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
