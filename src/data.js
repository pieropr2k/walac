export const PHONE = '+51 997 900 000'
export const PHONE_HREF = 'tel:+51997900000'
export const MAPS_DIR = 'https://www.google.com/maps/dir/?api=1&destination=-12.1636,-76.9936'
export const MAPS_EMBED = 'https://maps.google.com/maps?q=-12.1636,-76.9936&z=17&output=embed'

const waUrl = (msg) => 'https://wa.me/51997900000?text=' + encodeURIComponent(msg)
const BASE = 'Hola Veterinaria Walac, quisiera información'

export const WA_DEFAULT = waUrl(BASE + '.')
export const WA_PROMOS = waUrl(BASE + ' sobre las promociones.')
export const waSede = (name) => waUrl(`${BASE} sobre la sede de ${name}.`)
export const waService = (name) => waUrl(`${BASE} sobre: ${name}`)
export const waPromo = (p) => waUrl(`${BASE} sobre la promoción${p.tbc ? '' : ' del ' + p.day.toLowerCase()}: ${p.text}`)

export const NAV = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#promociones', label: 'Promociones' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export const SERVICES = [
  { name: 'Consulta veterinaria', tag: 'Martes: mitad de precio' },
  { name: 'Vacunación', tag: 'Domingo: S/. 120 combo' },
  { name: 'Desparasitación', tag: 'Domingo: S/. 120 combo' },
  { name: 'Baño normal', tag: 'Lunes: 3x2' },
  { name: 'Baño medicado', tag: '2x1 · día por confirmar' },
  { name: 'Profilaxis dental con ultrasonido', tag: 'S/. 100 · día por confirmar' },
  { name: 'Castración y esterilización', tag: 'Jueves: 25% de descuento' },
  { name: 'Alimento y antipulgas', tag: 'Sábado: antipulgas gratis' },
]

export const PROMOS = [
  { day: 'Lunes', text: 'Baño normal 3x2' },
  { day: 'Martes', text: 'Consulta a mitad de precio' },
  { day: 'Jueves', text: 'Castración o esterilización: 25% de descuento' },
  { day: 'Sábado', text: 'Por bolsa de alimento, antipulgas gratis' },
  { day: 'Domingo', text: 'Consulta + vacuna + desparasitación + antipulgas por S/. 120' },
  { day: 'Por confirmar', tbc: true, text: 'Baño medicado 2x1 y profilaxis dental con ultrasonido S/. 100 (miércoles o viernes)' },
]

// Datos legales del proveedor. Lo que no está confirmado se marca [PENDIENTE].
export const LEGAL = {
  razonSocial: 'WALAC S.A.C.',
  ruc: '20536780506',
  sedeRegistrada: 'Chorrillos, Lima',
  domicilioFiscal: 'Av. Paseo de la República N.° 378, Urb. San Judas Tadeo (piso 2, por Plaza Lima Sur), Chorrillos, Lima',
  // Solo para formularios e información legal. Servicios, compras y consultas: WhatsApp.
  correo: 'walacprodog@hotmail.com',
  sedeSurco: 'Jr. Guardia Civil Sur 821, Santiago de Surco, Lima',
  actualizado: '19 de diciembre de 2026',
}

// Marco de video del Hero. Déjalo vacío para mostrar la mascota.
//  - video: ruta de un .mp4 en /public (ej. '/assets/hero/clinica.mp4'). Se reproduce sin sonido, en bucle.
//  - poster: imagen que se ve mientras carga (ej. '/assets/hero/clinica.jpg').
//  - embed: alternativa con reproductor externo (ej. 'https://www.tiktok.com/player/v1/ID'). Tiene prioridad sobre video.
//  - title: texto accesible que describe el video.
export const HERO_MEDIA = {
  video: '',
  poster: '',
  embed: '',
  title: 'Video de Veterinaria Walac',
}

// Sedes. Las direcciones salen de las fichas de Google Maps (verificadas por su ID de lugar).
// embed: mapa interactivo. mapUrl: ficha completa en Google Maps. dirUrl: ruta hasta la sede.
export const SEDES = [
  {
    id: 'surco',
    name: 'Surco',
    district: 'Santiago de Surco',
    address: 'Jr. Guardia Civil Sur 821, Santiago de Surco, Lima',
    embed: 'https://maps.google.com/maps?q=-12.1636,-76.9936&z=17&output=embed',
    mapUrl: 'https://www.google.com/maps/place/Veterinaria+Walac+Surco/data=!4m2!3m1!1s0x0:0x9c072c0709421803',
    dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.1636,-76.9936',
  },
  {
    id: 'chorrillos',
    name: 'Chorrillos',
    district: 'Chorrillos',
    address: 'Prol. Paseo de la República 378, Chorrillos, Lima',
    embed: 'https://maps.google.com/maps?cid=13867445327288403977&z=17&output=embed',
    mapUrl: 'https://maps.google.com/?cid=13867445327288403977',
    dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=Prol.+Paseo+de+la+Rep%C3%BAblica+378,+Chorrillos,+Lima',
  },
  {
    id: 'san-borja',
    name: 'San Borja',
    district: 'San Borja',
    address: 'Av. Aviación 3187, San Borja, Lima',
    embed: 'https://maps.google.com/maps?q=-12.1018372,-77.0013577&z=17&output=embed',
    mapUrl: 'https://www.google.com/maps/place/Veterinaria+Walac+San+Borja/@-12.1018372,-77.0013577,17z',
    dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.1018372,-77.0013577',
  },
]

// Video de fondo del Hero (opcional). Déjalo vacío para usar solo el degradado.
//  - video: ruta de un .mp4 en /public, ej. '/assets/hero/fondo.mp4'
//  - webm: versión .webm opcional (más liviana), ej. '/assets/hero/fondo.webm'
//  - poster: imagen que se ve mientras carga y si el visitante prefiere menos movimiento
export const HERO_BG = {
  video: '/assets/fondo.mp4',
  webm: '/assets/fondo.webm',
  poster: '/fondo.jpg',
}
