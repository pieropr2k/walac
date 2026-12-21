import { WA_DEFAULT } from '../data'
import WaIcon from './WaIcon'

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed right-4 bottom-4 z-20 flex size-14 animate-pulse-ring items-center justify-center rounded-full bg-brand-turquoise text-ink no-underline shadow-[0_8px_20px_rgba(0,0,0,.2)] transition-transform duration-200 print:hidden lg:right-8 lg:bottom-8 lg:size-auto lg:animate-pulse-wa lg:justify-start lg:gap-3.5 lg:bg-brand-turquoise lg:p-2 lg:pr-8 lg:text-ink lg:shadow-[0_10px_26px_rgba(43,174,156,.45)] lg:hover:-translate-y-1 lg:hover:shadow-[0_14px_32px_rgba(43,174,156,.6)]"
    >
      <span className="flex items-center justify-center lg:size-[52px] lg:rounded-full lg:bg-white lg:text-brand-turquoise">
        <WaIcon size={30} className="lg:size-8" />
      </span>
      <span className="hidden text-left leading-none lg:block">
        <span className="block text-[11px] font-bold tracking-[.14em]">ESCRÍBENOS AL</span>
        <span className="mt-1 block text-[24px] font-extrabold tracking-wide">WHATSAPP</span>
      </span>
    </a>
  )
}
