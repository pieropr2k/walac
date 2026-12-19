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

export default function Layout() {
  return (
    <>
      <ScrollManager />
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
