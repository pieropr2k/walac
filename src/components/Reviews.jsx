import { Button, Container, H2, Section } from './ui'

// Reseñas públicas de Google Maps (nombre público, antigüedad y texto tal como se publicaron).
const REVIEWS = [
  {
    name: 'yracema goncalvez',
    when: 'Hace 2 años',
    text: 'Excelente servicio! En diciembre llevé a mi perrita porque se sentía mal, la doctora nos explicó de forma clara y precisa el procedimiento, y se mejoró en poco tiempo. Todos los días nos preguntaba por nuestra el estado de mi perrita y recomendaciones para una pronta mejoría. El personal muy amable 🥰',
  },
  {
    name: 'Keivimar Pereira',
    when: 'Hace 9 meses',
    text: 'Excelente servicio, dejaron a mi mascota hermosa, la atención es muy buena',
  },
  {
    name: 'pamela eche',
    when: 'Hace un año',
    text: 'Muy buena veterinaria, desde ambientes amplios, limpios y el trato del personal es increíble🙂‍↔️',
  },
]

export default function Reviews() {
  return (
    <Section bg="bg-white">
      <Container>
        <H2>Lo que dicen las familias</H2>
        <ul className="m-0 mb-5 grid list-none gap-3.5 p-0 lg:mb-7 lg:grid-cols-3 lg:gap-5">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex">
              <figure className="m-0 flex w-full flex-col rounded-[20px] border border-line border-t-[5px] border-t-brand-turquoise bg-white p-4 shadow-[0_4px_14px_rgba(0,0,0,.06)] lg:rounded-3xl lg:p-6">
                <blockquote className="m-0 mb-4 text-[15px] leading-normal lg:text-base">“{r.text}”</blockquote>
                <figcaption className="mt-auto">
                  <span className="block font-display text-base font-bold text-ink">{r.name}</span>
                  <span className="text-sm text-ink/70">{r.when} · Reseña en Google</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Button variant="violet" href="https://www.google.com/search?q=Veterinaria+Walac+rese%C3%B1as">Ver reseñas en Google</Button>
      </Container>
    </Section>
  )
}
