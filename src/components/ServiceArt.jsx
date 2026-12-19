// Ilustraciones SVG para cada servicio (colores de marca). Reemplazables por fotos reales.
const V = '#6A2DB0', T = '#2BAE9C', P = '#EC2A8C', B = '#3DB4F2', S = '#B7E0E8', W = '#fff'

const Paw = ({ x, y, s = 1, c = V, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o}>
    <circle cx="-14" cy="-4" r="5" /><circle cx="-5" cy="-14" r="5" /><circle cx="5" cy="-14" r="5" /><circle cx="14" cy="-4" r="5" />
    <path d="M0-2c-9 0-16 8-16 14 0 5 4 7 8 7 3 0 5-1.5 8-1.5s5 1.5 8 1.5c4 0 8-2 8-7 0-6-7-14-16-14z" />
  </g>
)
const Bubbles = ({ c = W }) => (
  <g fill="none" stroke={c} strokeWidth="3" opacity=".9">
    <circle cx="70" cy="50" r="14" /><circle cx="105" cy="30" r="8" /><circle cx="230" cy="45" r="16" /><circle cx="200" cy="25" r="7" /><circle cx="250" cy="110" r="10" />
  </g>
)

const scenes = {
  'Consulta veterinaria': { bg: S, art: (<>
    <Paw x={60} y={120} s={1.6} c={W} o={.6} /><Paw x={245} y={55} s={1.2} c={W} o={.6} />
    <path d="M110 40v40a40 40 0 0 0 80 0V40" fill="none" stroke={V} strokeWidth="9" strokeLinecap="round" />
    <path d="M150 120v14a22 22 0 0 0 44 0" fill="none" stroke={V} strokeWidth="9" strokeLinecap="round" />
    <circle cx="194" cy="102" r="18" fill={T} stroke={V} strokeWidth="6" /><circle cx="110" cy="38" r="7" fill={V} /><circle cx="190" cy="38" r="7" fill={V} />
  </>) },
  'Vacunación': { bg: '#E3F4F1', art: (<>
    <g transform="rotate(-35 150 85)">
      <rect x="70" y="72" width="130" height="26" rx="6" fill={W} stroke={V} strokeWidth="6" />
      <rect x="95" y="72" width="70" height="26" fill={B} opacity=".8" />
      <rect x="200" y="80" width="40" height="10" fill={V} /><path d="M240 85h40" stroke={V} strokeWidth="5" strokeLinecap="round" />
      <rect x="52" y="62" width="18" height="46" rx="5" fill={V} /><rect x="36" y="80" width="18" height="10" fill={V} />
    </g>
    <circle cx="60" cy="40" r="6" fill={P} /><circle cx="250" cy="135" r="8" fill={P} opacity=".7" /><Paw x={240} y={45} s={.9} c={T} />
  </>) },
  'Desparasitación': { bg: '#F3EEFA', art: (<>
    <g transform="rotate(-30 110 90)"><rect x="55" y="70" width="110" height="44" rx="22" fill={P} /><path d="M110 70h55a22 22 0 0 1 0 44h-55z" fill={W} stroke={P} strokeWidth="4" /></g>
    <circle cx="215" cy="100" r="26" fill={B} stroke={V} strokeWidth="5" /><path d="M215 78v44" stroke={V} strokeWidth="4" />
    <circle cx="60" cy="40" r="7" fill={T} /><circle cx="250" cy="40" r="5" fill={T} /><Paw x={250} y={140} s={.8} c={V} o={.5} />
  </>) },
  'Baño normal': { bg: '#DDF1FA', art: (<>
    <Bubbles />
    <path d="M60 95h180a0 0 0 0 1 0 0 40 40 0 0 1-40 40H100a40 40 0 0 1-40-40z" fill={W} stroke={V} strokeWidth="6" />
    <path d="M75 95c0-26 22-28 30-18 8-14 28-14 36 0 10-12 30-8 34 8 14-6 30 2 30 10z" fill={W} stroke={B} strokeWidth="4" />
    <circle cx="105" cy="65" r="9" fill={W} stroke={B} strokeWidth="3" /><circle cx="175" cy="60" r="12" fill={W} stroke={B} strokeWidth="3" />
    <path d="M85 138l-6 12M215 138l6 12" stroke={V} strokeWidth="6" strokeLinecap="round" />
  </>) },
  'Baño medicado': { bg: '#FCE6F2', art: (<>
    <Bubbles c={P} />
    <rect x="115" y="55" width="70" height="90" rx="14" fill={W} stroke={V} strokeWidth="6" />
    <rect x="130" y="38" width="40" height="20" rx="5" fill={V} />
    <path d="M150 80v40M130 100h40" stroke={P} strokeWidth="12" strokeLinecap="round" />
    <Paw x={60} y={125} s={1} c={V} o={.4} />
  </>) },
  'Profilaxis dental con ultrasonido': { bg: '#E8F6F9', art: (<>
    <path d="M100 50c20-14 30 0 50 0s30-14 50 0c18 14 8 50-2 80-6 18-14 22-20-2-4-16-8-30-28-30s-24 14-28 30c-6 24-14 20-20 2-10-30-20-66-2-80z" fill={W} stroke={V} strokeWidth="6" strokeLinejoin="round" />
    <path d="M120 62c6-4 12-4 16 0" stroke={S} strokeWidth="5" strokeLinecap="round" fill="none" />
    <g fill={T}><path d="M235 40l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" /><path d="M60 100l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" /></g>
  </>) },
  'Castración y esterilización': { bg: '#F3EEFA', art: (<>
    <path d="M150 140s-52-30-52-68a28 28 0 0 1 52-12 28 28 0 0 1 52 12c0 38-52 68-52 68z" fill={P} />
    <path d="M150 80v36M132 98h36" stroke={W} strokeWidth="9" strokeLinecap="round" />
    <Paw x={55} y={50} s={1} c={V} o={.5} /><Paw x={250} y={125} s={1} c={T} o={.7} />
  </>) },
  'Alimento y antipulgas': { bg: '#FFF1DC', art: (<>
    <path d="M70 100h160a0 0 0 0 1 0 0c0 28-24 44-80 44s-80-16-80-44z" fill={V} />
    <ellipse cx="150" cy="100" rx="80" ry="12" fill="#4B1F83" />
    <g fill="#C97B2D"><circle cx="110" cy="92" r="9" /><circle cx="135" cy="84" r="9" /><circle cx="160" cy="88" r="9" /><circle cx="185" cy="82" r="9" /><circle cx="148" cy="72" r="9" /></g>
    <circle cx="245" cy="45" r="14" fill={T} /><path d="M235 38l-8-8M255 38l8-8M233 50l-10 2M257 50l10 2" stroke={T} strokeWidth="4" strokeLinecap="round" />
    <path d="M232 36l26 18M258 36l-26 18" stroke={W} strokeWidth="0" />
  </>) },
}

export default function ServiceArt({ name, className = '' }) {
  const s = scenes[name]
  if (!s) return null
  return (
    <svg viewBox="0 0 300 170" role="img" aria-label={name} className={`rounded-[20px] ${className}`} preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="170" fill={s.bg} />
      {s.art}
    </svg>
  )
}
