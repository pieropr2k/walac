import { useEffect, useRef, useState } from 'react'
import { HERO_BG } from '../data'

// Video de fondo a pantalla completa con un degradado encima para que el texto se lea.
// Para ahorrar datos, en celular, con ahorro de datos o con "reducir movimiento"
// solo se muestra el póster (imagen fija).
export default function HeroBackground() {
  const { video, webm, poster } = HERO_BG
  const ref = useRef(null)
  const [still, setStill] = useState(true) // empieza con el póster; el video entra solo si corresponde

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = navigator.connection?.saveData === true
    const mobile = window.matchMedia('(max-width: 767px)').matches
    setStill(reduce || saveData || mobile)
  }, [])

  useEffect(() => {
    if (!still) ref.current?.play().catch(() => {})
  }, [still])

  if (!video && !webm) return null

  return (
    <div aria-hidden="true" className="absolute inset-0">
      {poster && <img src={poster} alt="" width="1920" height="1080" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />}
      {!still && (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster || undefined}
          className="absolute inset-0 size-full object-cover"
        >
          {webm && <source src={webm} type="video/webm" />}
          {video && <source src={video} type="video/mp4" />}
        </video>
      )}
      <div className="hero-overlay absolute inset-0" />
    </div>
  )
}
