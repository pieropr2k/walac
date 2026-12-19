import { Link } from 'react-router-dom'
import { Button, Container } from './ui'
import { LEGAL, MAPS_DIR, NAV, PHONE, WA_DEFAULT } from '../data'

const icon = { width: 22, height: 22, viewBox: '0 0 24 24', 'aria-hidden': true }

const SOCIALS = [
  {
    name: 'Instagram', href: 'https://instagram.com/veterinaria.walac', hover: 'hover:bg-brand-pink',
    svg: (
      <svg {...icon} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook', href: 'https://www.facebook.com/veterinariawalac/', hover: 'hover:bg-brand-blue',
    svg: (
      <svg {...icon} fill="currentColor"><path d="M13.6 21v-7.9h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.6 1.7-1.6h1.6V3.5c-.3 0-1.3-.2-2.5-.2-2.5 0-4.1 1.5-4.1 4.2v2.4H7.6v3.2h2.7V21z" /></svg>
    ),
  },
  {
    name: 'TikTok', href: 'https://www.tiktok.com/@veterinariawalac', hover: 'hover:bg-brand-violet',
    svg: (
      <svg {...icon} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3v11.6a3.6 3.6 0 1 1-3.6-3.6" /><path d="M14 3c.3 2.5 1.9 4.1 4.6 4.3" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp', href: WA_DEFAULT, hover: 'hover:bg-brand-turquoise hover:text-ink',
    svg: (
      <svg {...icon} fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
    ),
  },
]

const Title = ({ children }) => (
  <p className="mb-3 font-display text-sm font-bold uppercase tracking-[.08em] text-brand-sky">{children}</p>
)
const linkCls = 'text-white/85 no-underline transition-colors hover:text-white hover:underline'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-sm leading-relaxed text-white print:hidden lg:text-[15px]">
      <div aria-hidden="true" className="h-1 bg-[linear-gradient(90deg,var(--color-brand-pink),var(--color-brand-turquoise),var(--color-brand-violet),var(--color-brand-blue))]" />

      <Container className="grid gap-10 pt-10 pb-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:pt-14 lg:pb-10">
        {/* Marca */}
        <div>
          <Link to="/" aria-label="Veterinaria Walac, inicio" className="inline-flex flex-col no-underline">
            <span aria-hidden="true" className="font-display text-[34px] font-extrabold leading-none text-brand-turquoise">
              wal<span className="text-brand-pink">a</span>c
            </span>
            <span className="text-[11px] font-bold tracking-[.1em] text-white">CLÍNICA VETERINARIA</span>
          </Link>
          <p className="mt-4 max-w-[34ch] text-white/85">
            Cuidamos a perros y gatos con cariño y compromiso, en Santiago de Surco, Chorrillos y San Borja.
          </p>
          <ul className="m-0 mt-5 flex list-none gap-3 p-0">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.name}
                  title={s.name}
                  className={`flex size-11 items-center justify-center rounded-full bg-white/10 text-white no-underline transition duration-200 hover:-translate-y-0.5 ${s.hover}`}
                >
                  {s.svg}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navegación */}
        <nav aria-label="Pie de página">
          <Title>Explora</Title>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {NAV.map((n) => (
              <li key={n.href}><Link to={`/${n.href}`} className={linkCls}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div>
          <Title>Contacto</Title>
          <address className="m-0 flex flex-col gap-2 not-italic">
            <p className="m-0">WhatsApp: <a href={WA_DEFAULT} target="_blank" rel="noopener" className="font-bold text-white no-underline hover:underline">{PHONE}</a></p>
            <p className="m-0">{LEGAL.sedeSurco}</p>
            <a href={MAPS_DIR} target="_blank" rel="noopener" className="font-bold text-brand-sky no-underline hover:underline">Cómo llegar →</a>
          </address>
          <Button href={WA_DEFAULT} size="block" className="mt-4 max-w-[240px] !min-h-11 text-sm">Escríbenos por WhatsApp</Button>
        </div>

        {/* Legal */}
        <div>
          <Title>Legal</Title>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            <li><Link to="/terminos" className={linkCls}>Términos y privacidad</Link></li>
            <li>
              <Link to="/libro-reclamaciones" className="inline-flex items-center gap-2 text-white/85 no-underline transition-colors hover:text-white hover:underline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M9 9h6M9 13h6" /></svg>
                Libro de Reclamaciones
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-1 py-5 pb-24 text-[13px] text-white/75 lg:flex-row lg:items-center lg:justify-between lg:pb-5">
          <p className="m-0">© 2026 Veterinaria Walac · {LEGAL.razonSocial}</p>
          <p className="m-0">RUC {LEGAL.ruc} · {LEGAL.domicilioFiscal}</p>
        </Container>
      </div>
    </footer>
  )
}
