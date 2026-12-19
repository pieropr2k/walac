import { Link } from 'react-router-dom'
import { Container } from './ui'

export function LegalPage({ title, updated, children }) {
  return (
    <main id="contenido" className="bg-white py-10 lg:py-16">
      <Container className="max-w-[860px]">
        <Link to="/" className="mb-6 inline-block text-sm font-extrabold text-brand-violet no-underline hover:underline print:hidden">← Volver al inicio</Link>
        <h1 className="mb-2 font-display text-[30px] font-extrabold leading-tight text-brand-violet lg:text-[42px]">{title}</h1>
        {updated && <p className="mb-8 text-sm text-ink/70">Última actualización: {updated}</p>}
        <div className="space-y-4 text-base leading-relaxed [&_a]:font-bold [&_a]:text-brand-violet [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mb-1.5 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </Container>
    </main>
  )
}

export const Confirm = () => <mark className="ml-1 rounded bg-yellow-100 px-1 text-sm font-bold text-ink">[POR CONFIRMAR]</mark>
export const Pend = () => <mark className="rounded bg-yellow-100 px-1 font-bold text-ink">[PENDIENTE]</mark>
