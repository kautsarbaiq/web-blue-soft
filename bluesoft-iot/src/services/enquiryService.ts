import { buildMailto } from '@/utils/mailto'

export interface Enquiry {
  subject: string
  /** Visitor's address; replies go here. */
  replyTo: string
  fields: Array<[label: string, value: string]>
  message: string
}

/** `sent`: delivered by our server. `mail-app`: opened as a draft in the visitor's email app. */
export type EnquiryOutcome = 'sent' | 'mail-app'

/**
 * Sends a form to the company inbox through the Node server (hosting/godaddy/server.js).
 * Static hosts have no /api, so there the enquiry opens in the visitor's email app instead.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<EnquiryOutcome> {
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(enquiry),
  })

  if (!response.headers.get('content-type')?.includes('application/json')) {
    window.location.href = buildMailto(enquiry.subject, enquiry.fields, enquiry.message)
    return 'mail-app'
  }
  if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`)
  return 'sent'
}
