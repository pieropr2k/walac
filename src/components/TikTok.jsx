import { Button, Container, H2, Section } from './ui'

const TIKTOK_URL = 'https://www.tiktok.com/@veterinariawalac'
const VIDEOS = [
  { id: '7679107631255915784', title: 'Video de Veterinaria Walac en TikTok (1)' },
  { id: '7606092331103587605', title: 'Video de Veterinaria Walac en TikTok (2)' },
  { id: '7640488856713694472', title: 'Video de Veterinaria Walac en TikTok (3)' },
]

export default function TikTok() {
  return (
    <Section id="tiktok" bg="bg-white">
      <Container>
        <H2>Walac en TikTok</H2>
        <p className="mb-5 max-w-[560px] text-base leading-normal lg:mb-7 lg:text-[19px]">
          Mira cómo es el día a día en la clínica y sigue a @veterinariawalac.
        </p>
        <ul className="m-0 mb-5 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-0 pb-3 lg:mb-7 lg:justify-center lg:gap-6 lg:overflow-visible">
          {VIDEOS.map((v) => (
            <li key={v.id} className="shrink-0 snap-start">
              <iframe
                title={v.title}
                src={`https://www.tiktok.com/player/v1/${v.id}?music_info=1&description=1`}
                width="325"
                height="578"
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
                className="block rounded-[20px] border-0 bg-violet-tint"
              />
            </li>
          ))}
        </ul>
        <Button variant="violet" href={TIKTOK_URL}>Ver más en TikTok</Button>
      </Container>
    </Section>
  )
}
