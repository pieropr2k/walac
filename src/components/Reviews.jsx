import { Button, Container, H2, Section } from './ui'

const GOOGLE_REVIEWS = 'https://www.google.com/search?q=Veterinaria+Walac+rese%C3%B1as'

// Reseñas públicas de Google Maps (nombre público, antigüedad y texto tal como se publicaron).
// Las valoraciones en estrellas no se muestran: agregar `stars: 5` a una reseña solo si se confirma.
const REVIEWS = [
  {
    name: 'yracema goncalvez', photo: '/assets/resenas/yracema.png',
    when: 'Hace 2 años',
    text: 'Excelente servicio! En diciembre llevé a mi perrita porque se sentía mal, la doctora nos explicó de forma clara y precisa el procedimiento, y se mejoró en poco tiempo. Todos los días nos preguntaba por nuestra el estado de mi perrita y recomendaciones para una pronta mejoría. El personal muy amable 🥰',
  },
  {
    name: 'Keivimar Pereira', photo: '/assets/resenas/keivimar.png',
    when: 'Hace 9 meses',
    text: 'Excelente servicio, dejaron a mi mascota hermosa, la atención es muy buena',
  },
  {
    name: 'pamela eche', photo: '/assets/resenas/pamela.png',
    when: 'Hace un año',
    text: 'Muy buena veterinaria, desde ambientes amplios, limpios y el trato del personal es increíble🙂‍↔️',
  },
]

const GoogleG = () => (
  <svg width="24" height="24" viewBox="0 0 48 48" role="img" aria-label="Google" className="shrink-0">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.3 5.7c4.3-4 6.9-9.9 6.9-17.4z" />
    <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.3-5.7c-2 1.4-4.9 2.3-8.6 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
)

function Avatar({ name, photo }) {
  return (
    <img
      src={photo}
      alt=""
      width="56"
      height="56"
      loading="lazy"
      referrerPolicy="no-referrer"
      className="size-14 shrink-0 rounded-full bg-violet-tint object-cover ring-2 ring-white"
      onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
      data-name={name}
    />
  )
}

export default function Reviews() {
  return (
    <Section bg="bg-violet-tint">
      <Container>
        <H2>Lo que dicen las familias</H2>
        <p className="-mt-2 mb-6 max-w-[56ch] text-ink/75 lg:mb-8">Reseñas reales de clientes en Google Maps.</p>
        <ul className="m-0 mb-6 grid list-none gap-4 p-0 lg:mb-9 lg:grid-cols-3 lg:gap-6">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex">
              <figure className="m-0 flex w-full flex-col rounded-[22px] bg-white p-5 shadow-[0_6px_20px_-8px_rgba(106,45,176,.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-12px_rgba(106,45,176,.4)] lg:p-7">
                <figcaption className="mb-4 flex items-center gap-3.5 lg:mb-5">
                  <Avatar name={r.name} photo={r.photo} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[17px] font-bold capitalize leading-tight text-ink">{r.name}</span>
                    <span className="text-sm text-ink/60">{r.when}</span>
                  </span>
                  <GoogleG />
                </figcaption>
                {r.stars && (
                  <p className="m-0 mb-3 text-[22px] leading-none tracking-wide text-[#E8A200]" aria-label={`${r.stars} de 5 estrellas`}>{'★'.repeat(r.stars)}</p>
                )}
                <blockquote className="m-0 mb-5 text-[15px] leading-relaxed text-ink lg:text-base">{r.text}</blockquote>
                <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener" className="mt-auto text-sm font-semibold text-ink/60 no-underline hover:text-brand-violet hover:underline">
                  Publicado en Google ↗
                </a>
              </figure>
            </li>
          ))}
        </ul>
        <Button variant="violet" href={GOOGLE_REVIEWS}>Ver reseñas en Google</Button>
      </Container>
    </Section>
  )
}
