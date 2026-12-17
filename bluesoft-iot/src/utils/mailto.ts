import { emailHref } from '@/config/company'

/** Builds a mailto: link to the company inbox from labelled fields, skipping the empty ones. */
export function buildMailto(subject: string, fields: Array<[label: string, value: string]>, message: string) {
  const head = fields
    .filter(([, value]) => value.trim() !== '')
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join('\n')
  const body = `${head}\n\n${message.trim()}`
  return `${emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
