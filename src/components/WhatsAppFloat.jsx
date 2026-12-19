import { WA_DEFAULT } from '../data'

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed right-4 bottom-4 z-20 flex size-14 animate-pulse-ring items-center justify-center rounded-full bg-brand-turquoise text-ink no-underline shadow-[0_8px_20px_rgba(0,0,0,.2)] transition-transform duration-200 print:hidden lg:right-8 lg:bottom-8 lg:size-auto lg:animate-pulse-wa lg:justify-start lg:gap-3.5 lg:bg-[#25D366] lg:p-2 lg:pr-8 lg:text-white lg:shadow-[0_10px_26px_rgba(37,211,102,.45)] lg:hover:-translate-y-1 lg:hover:shadow-[0_14px_32px_rgba(37,211,102,.6)]"
    >
      <span className="flex items-center justify-center lg:size-[52px] lg:rounded-full lg:bg-white lg:text-[#25D366]">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="lg:size-8"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.87 2.65.7 3.12.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.55-.77-1.79-.86-.24-.09-.41-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.58-1.41-.8-1.93-.21-.5-.43-.43-.59-.44h-.5z" /></svg>
      </span>
      <span className="hidden text-left leading-none lg:block">
        <span className="block text-[11px] font-bold tracking-[.14em]">ESCRÍBENOS AL</span>
        <span className="mt-1 block text-[24px] font-extrabold tracking-wide">WHATSAPP</span>
      </span>
    </a>
  )
}
