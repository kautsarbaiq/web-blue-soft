import { whatsappHref } from '@/config/company'

export function WhatsAppButton() {
  return (
    <a className="wa" href={whatsappHref} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.2z" />
        <path d="M9 8.6c-.5 2.700 3.300 6.600 6.300 6.300l.8-1.600-2-1.200-.9.8c-1-.4-1.800-1.200-2.200-2.200l.8-.9-1.200-2z" fill="currentColor" stroke="none" />
      </svg>
      <span>WhatsApp us</span>
    </a>
  )
}
