import { useEffect, useRef, useState } from 'react'
import { HERO_MEDIA } from '../data'

// Mascota por defecto. Si HERO_MEDIA trae video o embed, se muestra un marco de video
// y la mascota pasa a ser una insignia en la esquina.
const Mascot = ({ className = '' }) => (
  <div className={`flex items-center justify-center rounded-3xl bg-white p-3 ${className}`}>
    <img src="/assets/mascota-walac.jpg" alt="Mascota de Walac" width="673" height="673" fetchPriority="high" decoding="async" className="size-full object-contain" />
  </div>
)

function VideoFrame({ video, poster, embed, title }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) v.play().catch(() => {})
  }, [video])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play(); else v.pause()
  }

  return (
    <div className="relative w-[min(78vw,300px)] lg:w-[340px]">
      {/* Marco con borde de color y sombra */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border-[6px] border-white bg-teal-deep shadow-[0_24px_60px_rgba(0,0,0,.45)] lg:rounded-[36px]">
        {embed ? (
          <iframe title={title} src={embed} loading="lazy" allow="fullscreen" allowFullScreen className="absolute inset-0 size-full border-0" />
        ) : (
          <>
            <video
              ref={ref}
              src={video}
              poster={poster || undefined}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={title}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="absolute inset-0 size-full object-cover"
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pausar video' : 'Reproducir video'}
              className="absolute right-3 bottom-3 flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-black/55 text-white backdrop-blur transition-transform hover:scale-105"
            >
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
          </>
        )}
      </div>
      {/* Mascota como insignia */}
      <Mascot className="absolute -bottom-5 -left-4 size-[84px] rotate-[-6deg] shadow-[0_10px_24px_rgba(0,0,0,.35)] lg:-left-8 lg:size-[108px]" />
    </div>
  )
}

export default function HeroMedia() {
  const { video, embed } = HERO_MEDIA
  if (video || embed) return <VideoFrame {...HERO_MEDIA} />
  return <Mascot className="size-[200px] lg:size-[420px] lg:rounded-[32px] lg:p-8" />
}
