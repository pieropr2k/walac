import { Button, Chip, Container } from './ui'
import HeroMedia from './HeroMedia'
import { MAPS_DIR, WA_DEFAULT } from '../data'

export default function Hero() {
  return (
    <section className="hero-bg on-dark relative overflow-hidden pt-8 pb-10 text-white lg:p-0">
      <div className="mb-8 flex animate-up justify-center lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:w-1/2 lg:items-center lg:pt-12">
        <HeroMedia />
      </div>
      <Container className="relative lg:pt-[150px] lg:pb-[120px]">
        <div className="lg:w-[620px] lg:max-w-[calc(100%-440px)]">
          <div className="mb-[18px] flex animate-up flex-wrap lg:mb-6">
            <Chip>Santiago de Surco</Chip><Chip>Chorrillos</Chip><Chip>San Borja</Chip><Chip>Perros y gatos</Chip>
          </div>
          <h1 className="mb-3 animate-up font-display text-4xl font-extrabold leading-[1.12] [animation-delay:.1s] lg:mb-[18px] lg:text-[60px] lg:leading-[1.08]">
            Tu mascota, en buenas manos.
          </h1>
          <p className="mb-7 animate-up text-lg leading-normal [animation-delay:.25s] lg:mb-9 lg:text-[22px]">
            Clínica veterinaria en Surco. Atendemos a tu mascota como si fuera nuestra.
          </p>
          <div className="flex animate-up flex-col gap-3 [animation-delay:.4s] lg:flex-row lg:gap-4">
            <Button pulse href={WA_DEFAULT}>Escríbenos por WhatsApp</Button>
            <Button variant="outline" href={MAPS_DIR}>Cómo llegar</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
