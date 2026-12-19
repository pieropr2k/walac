import { Link } from 'react-router-dom'
import { LegalPage, Pend, Confirm } from '../components/Legal'
import { LEGAL, PHONE, WA_DEFAULT } from '../data'

export default function Terminos() {
  return (
    <LegalPage title="Términos y condiciones y política de privacidad" updated={LEGAL.actualizado}>
      <p>
        Este documento regula el uso del sitio web de Veterinaria Walac y el tratamiento de los datos personales que se
        reciban a través de él. Al usar el sitio, aceptas estas condiciones.
      </p>

      <h2>1. Quién es el proveedor</h2>
      <ul>
        <li>Razón social: {LEGAL.razonSocial}</li>
        <li>RUC: {LEGAL.ruc}</li>
        <li>Sede registrada: {LEGAL.sedeRegistrada}</li>
        <li>Domicilio fiscal: {LEGAL.domicilioFiscal}</li>
        <li>Sede de atención: {LEGAL.sedeSurco}</li>
        <li>Consultas, citas y compras: WhatsApp <a href={WA_DEFAULT} target="_blank" rel="noopener">{PHONE}</a></li>
        <li>Reclamos, derechos sobre tus datos y asuntos legales: <a href={`mailto:${LEGAL.correo}`}>{LEGAL.correo}</a></li>
      </ul>

      <h2>2. Condiciones de uso del sitio</h2>
      <ul>
        <li>El sitio informa sobre los servicios de la clínica veterinaria, sus promociones y su ubicación.</li>
        <li>La información es referencial. Para confirmar disponibilidad, horarios, precios o citas, escríbenos por WhatsApp.</li>
        <li>No debes usar el sitio para fines ilícitos ni intentar dañar su funcionamiento.</li>
        <li>Los textos, el logo, las fotos y los videos pertenecen a sus titulares. No se pueden reproducir sin autorización.</li>
      </ul>

      <h2>3. Servicios y atención</h2>
      <p>
        Los servicios veterinarios se contratan y se prestan en la clínica, no a través de este sitio. El sitio no
        reemplaza una consulta veterinaria. Si tu mascota tiene una urgencia, comunícate de inmediato con la clínica.
      </p>

      <h2>4. Promociones</h2>
      <ul>
        <li>Las promociones publicadas aplican términos y condiciones.</li>
        <li>Las condiciones específicas (vigencia, stock mínimo, horarios aplicables y restricciones por especie o peso de la mascota) se detallan en cada pieza publicitaria o al momento de agendar por WhatsApp. Las promociones no son acumulables con otros descuentos ni canjeables por dinero en efectivo. <Confirm /></li>
        <li>Una promoción puede cambiar o terminar sin aviso previo. Confírmala por WhatsApp antes de acudir.</li>
      </ul>

      <h2>5. Precios, pagos y cambios</h2>
      <p>
        El sitio no cobra pagos en línea. Los precios se expresan en soles (S/) e incluyen IGV. Los pagos se realizan presencialmente en la clínica (efectivo, tarjetas de crédito/débito y billeteras digitales como Yape o Plin) o mediante transferencia previa coordinación por WhatsApp. <Confirm />
      </p>

      <p>
        Para productos de pet shop, los cambios proceden dentro de los <mark className="rounded bg-yellow-100 px-1 font-bold">[7 / 15]</mark> días calendario posteriores a la compra, presentando el comprobante de pago y el producto sellado, sin uso y en su empaque original. Por razones sanitarias, no se aceptan cambios ni devoluciones de medicamentos, alimentos abiertos ni servicios veterinarios ya ejecutados, salvo falla de origen o garantía legal conforme al Código de Protección y Defensa del Consumidor. <Confirm />
      </p>

      <h2>6. Enlaces y contenido de terceros</h2>
      <p>
        El sitio enlaza o incrusta contenido de Instagram, TikTok, Google Maps y WhatsApp, y carga fuentes de Google Fonts.
        Esos servicios tienen sus propias condiciones y políticas de privacidad, y pueden usar cookies o recoger datos
        técnicos cuando los usas. Veterinaria Walac no controla ese tratamiento.
      </p>

      <h2>7. Política de privacidad</h2>
      <p><strong>Responsable del tratamiento:</strong> {LEGAL.razonSocial} (RUC {LEGAL.ruc}).</p>
      <p><strong>Qué datos tratamos y cuándo:</strong></p>
      <ul>
        <li>
          <strong>WhatsApp.</strong> Si nos escribes, recibimos tu número y el contenido de tu mensaje. Los usamos solo
          para responderte y coordinar la atención. WhatsApp es un servicio de Meta, con sus propias condiciones.
        </li>
        <li>
          <strong>Libro de Reclamaciones.</strong> Si presentas un reclamo o queja, tratamos los datos que escribes en la
          hoja (identificación, contacto, detalle del reclamo). Los usamos para atenderlo y responderlo, y para cumplir la
          norma de protección al consumidor.
        </li>
        <li><strong>Datos técnicos.</strong> Este sitio no usa formularios de registro ni cuentas de usuario.</li>
      </ul>
      <p>
        <strong>Base legal:</strong> Ley N.° 29733, Ley de Protección de Datos Personales, y su reglamento vigente (D.S. N.° 016-2024-JUS, que reemplazó al D.S. N.° 003-2013-JUS).
        Tratamos tus datos con tu consentimiento o cuando es necesario para atender tu solicitud o cumplir una obligación legal.
      </p>
      <p>
        <strong>Conservación:</strong> los datos de consultas por WhatsApp se conservan durante el tiempo necesario para gestionar tu atención o cita y hasta por <mark className="rounded bg-yellow-100 px-1 font-bold">[12 meses]</mark> para seguimiento comercial. Los datos del Libro de Reclamaciones se conservan durante un plazo mínimo de dos (2) años desde la atención del reclamo, conforme a la normativa de protección al consumidor. Las historias clínicas veterinarias se conservan por el plazo exigido por la normativa sanitaria aplicable. <Confirm />
      </p>
      <p><strong>Transferencia a terceros:</strong> no vendemos tus datos. Solo los compartimos cuando una norma lo exige o con los servicios necesarios para atenderte (por ejemplo, WhatsApp).</p>
      <p>
        <strong>Tus derechos:</strong> puedes pedir acceso, rectificación, cancelación y oposición sobre tus datos.
        Escríbenos a <a href={`mailto:${LEGAL.correo}`}>{LEGAL.correo}</a> indicando tu nombre y qué solicitas.
        Si consideras que no atendimos tu pedido, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.
      </p>
      <p>
        <strong>Bancos de datos:</strong> los datos recopilados se almacenan en los bancos de datos denominados "Clientes" y "Libro de Reclamaciones", de titularidad de {LEGAL.razonSocial}, inscritos (o en proceso de inscripción) ante el Registro Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos. Código de registro: <Pend /> <Confirm />
      </p>

      <h2>8. Libro de Reclamaciones</h2>
      <p>
        Puedes presentar un reclamo o una queja en nuestro <Link to="/libro-reclamaciones">Libro de Reclamaciones virtual</Link>.
        Responderemos en un plazo máximo de 15 días hábiles.
      </p>

      <h2>9. Limitación de responsabilidad</h2>
      <p>
        Hacemos lo posible por mantener el sitio al día, pero no garantizamos que esté libre de errores ni disponible
        siempre. No respondemos por daños derivados de usar la información del sitio sin confirmarla con la clínica, ni
        por fallas de servicios de terceros. Esto no limita los derechos que la ley reconoce a los consumidores.
      </p>

      <h2>10. Cambios en estos términos</h2>
      <p>Podemos actualizar este documento. La versión vigente es la publicada en esta página, con su fecha de actualización.</p>

      <h2>11. Ley aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de la República del Perú, incluido el Código de Protección y Defensa del
        Consumidor (Ley N.° 29571). Para cualquier controversia, se someten a los jueces y tribunales competentes del Perú.
      </p>
    </LegalPage>
  )
}
