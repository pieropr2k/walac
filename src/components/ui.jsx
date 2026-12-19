export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 ${className}`}>{children}</div>
}

const variants = {
  teal: 'bg-brand-turquoise text-ink',
  outline: 'border-2 border-white bg-transparent text-white',
  violet: 'border-2 border-brand-violet bg-white text-brand-violet',
}
const sizes = {
  default: 'flex lg:inline-flex min-h-12 lg:min-h-[52px] px-5 lg:px-7 py-3 text-base lg:text-[17px]',
  block: 'flex w-full min-h-12 px-5 py-3 text-base',
  header: 'hidden lg:inline-flex min-h-12 px-[22px] py-2.5 text-[17px]',
}

export function Button({ variant = 'teal', size = 'default', pulse, external = true, className = '', children, ...props }) {
  const ext = external && props.href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}
  return (
    <a
      {...ext}
      {...props}
      className={[
        'items-center justify-center rounded-full text-center font-extrabold leading-tight no-underline',
        'transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,.18)] lg:hover:shadow-[0_10px_24px_rgba(0,0,0,.18)]',
        variants[variant], sizes[size], pulse ? 'animate-pulse-ring' : '', className,
      ].join(' ')}
    >
      {children}
    </a>
  )
}

export function H2({ className = 'mb-3.5 lg:mb-5', children }) {
  return (
    <h2 className={`font-display text-[26px] font-bold leading-tight text-brand-violet lg:text-4xl ${className}`}>
      {children}
    </h2>
  )
}

export function Placeholder({ className = '', children }) {
  return (
    <div className={`flex items-center justify-center rounded-[20px] border-2 border-dashed border-brand-violet bg-violet-tint p-3 text-center text-sm font-bold leading-snug text-brand-violet transition-transform duration-300 hover:scale-[1.02] lg:text-[15px] ${className}`}>
      {children}
    </div>
  )
}

export function Chip({ className = 'mr-1.5 mb-1.5 lg:mr-2 lg:mb-2 bg-brand-sky', children }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1.5 text-[13px] font-bold text-ink lg:px-3.5 lg:text-sm ${className}`}>
      {children}
    </span>
  )
}

export const Section = ({ id, bg, children }) => (
  <section id={id} className={`py-10 lg:py-20 ${bg}`}>{children}</section>
)
