import Hero from '../components/Hero'
import OfferStrip from '../components/OfferStrip'
import Services from '../components/Services'
import Promos from '../components/Promos'
import Why from '../components/Why'
import About from '../components/About'
import Reviews from '../components/Reviews'
import Gallery from '../components/Gallery'
import TikTok from '../components/TikTok'
import FinalCta from '../components/FinalCta'
import Location from '../components/Location'

export default function Home() {
  return (
    <main id="contenido">
      <Hero />
      <OfferStrip />
      <Services />
      <Promos />
      <Why />
      <About />
      <Reviews />
      <Gallery />
      <TikTok />
      <FinalCta />
      <Location />
    </main>
  )
}
