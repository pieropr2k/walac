import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

// Al cambiar de ruta: si hay #ancla baja a esa sección; si no, vuelve arriba.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Aparición suave al entrar en pantalla: títulos, tarjetas y fotos de cada sección (con escalonado).
// Se omiten el hero, la franja de ofertas y los carruseles/pestañas (sus elementos pueden estar fuera de vista).
function RevealOnScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    const root = document.getElementById('contenido')
    if (!root || !('IntersectionObserver' in window)) return
    const sections = root.querySelectorAll('section:not(.hero-bg):not([aria-labelledby="ofertas-titulo"])')
    const targets = []
    sections.forEach((sec) => {
      sec.querySelectorAll('h2, li, figure, iframe').forEach((el) => {
        if (el.closest('[role="region"], [role="tablist"], dialog')) return
        targets.push(el)
      })
    })
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('in')
        io.unobserve(e.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    targets.forEach((el) => {
      const i = [...el.parentElement.children].indexOf(el)
      el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 90}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => {
      io.disconnect()
      targets.forEach((el) => el.classList.remove('reveal', 'in'))
    }
  }, [pathname])
  return null
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <RevealOnScroll />
      <a
        href="#contenido"
        className="absolute left-3 top-[-64px] z-30 rounded-xl bg-brand-violet px-[18px] py-3 text-base font-extrabold text-white no-underline focus:top-3 print:hidden"
      >
        Saltar al contenido
      </a>
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
