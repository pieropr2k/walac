import { Children, useState } from 'react'
import { Link } from 'react-router-dom'
import { LegalPage, Pend } from '../components/Legal'
import { Button } from '../components/ui'
import { LEGAL } from '../data'

// La hoja se envía al correo legal del proveedor con FormSubmit (formsubmit.co, gratuito) y,
// además, el cliente recibe una constancia imprimible y puede enviarla por WhatsApp.
const RECLAMOS_EMAIL = LEGAL.correo

const input = 'mt-1 block w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base text-ink focus:border-brand-violet'
const label = 'block text-sm font-bold text-ink'

// El texto del campo y su * van arriba; el input (o select/textarea) va debajo.
const Field = ({ children, hint, required = true }) => {
  const parts = Children.toArray(children)
  const text = parts.filter((c) => typeof c === 'string')
  const control = parts.filter((c) => typeof c !== 'string')
  return (
    <label className={label}>
      <span className="block">
        {text}
        {required && <span aria-hidden="true" className="ml-0.5 text-brand-pink">*</span>}
      </span>
      {hint && <span className="block text-xs font-normal text-ink/70">{hint}</span>}
      {control}
    </label>
  )
}

const Fieldset = ({ legend, children }) => (
  <fieldset className="grid gap-4 rounded-[20px] border border-line p-4 lg:grid-cols-2 lg:p-6">
    <legend className="px-2 font-display text-lg font-bold text-brand-violet">{legend}</legend>
    {children}
  </fieldset>
)

const LABELS = {
  nombre: 'Nombres y apellidos', tipoDoc: 'Tipo de documento', nroDoc: 'N.° de documento',
  domicilio: 'Domicilio', telefono: 'Teléfono', correo: 'Correo electrónico',
  apoderado: 'Padre/madre o apoderado (consumidor menor de edad)',
  tipoBien: 'Bien contratado', monto: 'Monto reclamado (S/.)', descBien: 'Descripción del bien contratado',
  tipoReclamo: 'Tipo', detalle: 'Detalle', pedido: 'Pedido del consumidor',
}

function codigoHoja(d) {
  const p = (n) => String(n).padStart(2, '0')
  return `HR-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
}

export default function LibroReclamaciones() {
  const [menor, setMenor] = useState(false)
  const [hoja, setHoja] = useState(null)
  const [estado, setEstado] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const datos = Object.fromEntries(new FormData(e.currentTarget))
    const ahora = new Date()
    const nueva = {
      codigo: codigoHoja(ahora),
      fecha: ahora.toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' }),
      datos,
    }
    setHoja(nueva)
    window.scrollTo(0, 0)
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${RECLAMOS_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `Hoja de Reclamación ${nueva.codigo}`, codigo: nueva.codigo, fecha: nueva.fecha, ...datos }),
      })
      setEstado(r.ok ? 'Tu hoja fue enviada al proveedor por correo.' : 'No pudimos enviar la hoja por correo. Envíala por WhatsApp para que la clínica la reciba.')
    } catch {
      setEstado('No pudimos enviar la hoja por correo. Envíala por WhatsApp para que la clínica la reciba.')
    }
  }

  if (hoja) return <Constancia hoja={hoja} estado={estado} onNuevo={() => { setHoja(null); setEstado('') }} />

  return (
    <LegalPage title="Libro de Reclamaciones" updated={LEGAL.actualizado}>
      <p>
        Hoja de Reclamación virtual, conforme al Código de Protección y Defensa del Consumidor (Ley N.° 29571) y su
        reglamento sobre Libro de Reclamaciones (D.S. N.° 011-2011-PCM). Responderemos en un plazo máximo de <strong>15 días hábiles</strong>.
      </p>

      <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
        <Fieldset legend="1. Identificación del proveedor">
          <p className="m-0 lg:col-span-2">
            <strong>{LEGAL.razonSocial}</strong> · RUC {LEGAL.ruc}<br />
            Sede registrada: {LEGAL.sedeRegistrada} · Domicilio fiscal: {LEGAL.domicilioFiscal}<br />
            Sede de atención: {LEGAL.sedeSurco}<br />
            Correo para reclamos y asuntos legales: {LEGAL.correo}
          </p>
        </Fieldset>

        <Fieldset legend="2. Identificación del consumidor">
          <div className="lg:col-span-2"><Field>Nombres y apellidos<input name="nombre" required autoComplete="name" className={input} /></Field></div>
          <div><Field>Tipo de documento
            <select name="tipoDoc" required className={input} defaultValue="DNI">
              <option>DNI</option><option>Carné de extranjería</option><option>Pasaporte</option><option>RUC</option>
            </select>
          </Field></div>
          <div><Field>N.° de documento<input name="nroDoc" required inputMode="numeric" className={input} /></Field></div>
          <div className="lg:col-span-2"><Field>Domicilio<input name="domicilio" required autoComplete="street-address" className={input} /></Field></div>
          <div><Field>Teléfono<input name="telefono" type="tel" required autoComplete="tel" className={input} /></Field></div>
          <div><Field required={false} hint="Opcional. Si no lo pones, te responderemos por teléfono o WhatsApp.">Correo electrónico<input name="correo" type="email" autoComplete="email" className={input} /></Field></div>
          <label className="flex items-center gap-2 text-sm font-bold lg:col-span-2">
            <input type="checkbox" name="menor" checked={menor} onChange={(e) => setMenor(e.target.checked)} className="size-5 accent-brand-violet" />
            Soy menor de edad
          </label>
          {menor && (
            <div className="lg:col-span-2"><Field>Nombre del padre, madre o apoderado<input name="apoderado" required className={input} /></Field></div>
          )}
        </Fieldset>

        <Fieldset legend="3. Identificación del bien contratado">
          <div><Field>Tipo
            <select name="tipoBien" required className={input} defaultValue="Servicio">
              <option>Servicio</option><option>Producto</option>
            </select>
          </Field></div>
          <div><Field required={false} hint="Si no aplica, déjalo vacío.">Monto reclamado (S/.)<input name="monto" inputMode="decimal" className={input} /></Field></div>
          <div className="lg:col-span-2"><Field>Descripción del servicio o producto<textarea name="descBien" required rows={3} className={input} /></Field></div>
        </Fieldset>

        <Fieldset legend="4. Detalle del reclamo o queja">
          <div className="lg:col-span-2">
            <span className={label}>Tipo <span aria-hidden="true" className="text-brand-pink">*</span></span>
            <div className="mt-1 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <label className="flex items-center gap-2"><input type="radio" name="tipoReclamo" value="Reclamo" required className="size-5 accent-brand-violet" /> Reclamo (disconformidad con el producto o servicio)</label>
              <label className="flex items-center gap-2"><input type="radio" name="tipoReclamo" value="Queja" className="size-5 accent-brand-violet" /> Queja (malestar con la atención, sin relación con el servicio)</label>
            </div>
          </div>
          <div className="lg:col-span-2"><Field>Detalle<textarea name="detalle" required rows={5} className={input} /></Field></div>
          <div className="lg:col-span-2"><Field>Pedido del consumidor<textarea name="pedido" required rows={3} className={input} /></Field></div>
        </Fieldset>

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="conformidad" required className="mt-0.5 size-5 shrink-0 accent-brand-violet" />
          <span>Declaro que los datos son ciertos y acepto el tratamiento de mis datos para atender este reclamo, según la <Link to="/terminos">política de privacidad</Link>. <span aria-hidden="true" className="text-brand-pink">*</span></span>
        </label>

        <p className="text-sm text-ink/80">
          La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para
          interponer una denuncia ante el INDECOPI.
        </p>

        <button type="submit" className="min-h-[52px] cursor-pointer rounded-full border-0 bg-brand-turquoise px-7 py-3 text-[17px] font-extrabold text-ink transition duration-200 hover:-translate-y-0.5">
          Enviar hoja de reclamación
        </button>
      </form>
    </LegalPage>
  )
}

function Constancia({ hoja, estado, onNuevo }) {
  const d = hoja.datos
  const filas = Object.keys(LABELS).filter((k) => d[k]).map((k) => [LABELS[k], d[k]])
  const texto = [
    `Hoja de Reclamación ${hoja.codigo} (${hoja.fecha})`,
    ...filas.map(([k, v]) => `${k}: ${v}`),
  ].join('\n')
  const wa = `https://wa.me/51997900000?text=${encodeURIComponent(texto)}`

  return (
    <LegalPage title="Constancia de tu Hoja de Reclamación">
      <p className="rounded-2xl bg-violet-tint p-4 print:bg-transparent print:p-0">
        Código: <strong>{hoja.codigo}</strong> · Fecha: {hoja.fecha}<br />
        Plazo de respuesta: <strong>15 días hábiles</strong> desde la fecha de registro.
      </p>
      {estado && <p role="status" className="font-bold">{estado}</p>}
      <div className="print:hidden rounded-2xl border border-line p-4 text-sm">
        <strong>Importante:</strong> esta página es tu constancia. Imprímela o guárdala como PDF. Si el correo no se envió, usa el botón de WhatsApp para que la clínica reciba tu hoja.
      </div>

      <h2>Proveedor</h2>
      <p>{LEGAL.razonSocial} · RUC {LEGAL.ruc}<br />Sede registrada: {LEGAL.sedeRegistrada} · Domicilio fiscal: {LEGAL.domicilioFiscal}</p>

      <h2>Datos de la hoja</h2>
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[220px_1fr]">
        {filas.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-bold">{k}</dt>
            <dd className="m-0 whitespace-pre-wrap break-words">{v}</dd>
          </div>
        ))}
      </dl>

      <h2>Acciones adoptadas por el proveedor</h2>
      <p className="min-h-16 rounded-2xl border border-dashed border-line p-3 text-ink/60">(Espacio reservado para la respuesta del proveedor)</p>

      <div className="flex flex-wrap gap-3 pt-2 print:hidden">
        <Button href={wa}>Enviar por WhatsApp</Button>
        <button type="button" onClick={() => window.print()} className="min-h-[52px] cursor-pointer rounded-full border-2 border-brand-violet bg-white px-7 py-3 text-[17px] font-extrabold text-brand-violet">Imprimir constancia</button>
        <button type="button" onClick={onNuevo} className="min-h-[52px] cursor-pointer rounded-full border-0 bg-transparent px-4 py-3 text-base font-bold text-brand-violet underline">Nueva hoja</button>
      </div>
    </LegalPage>
  )
}
