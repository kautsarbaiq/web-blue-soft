import { buildMailto } from '@/utils/mailto'
import type { ContactFormValues } from '../types/contact.types'

/**
 * There is no contact endpoint yet, so the enquiry is handed to the visitor's email app
 * as a prefilled message. Swap this for an axios call once the backend exists.
 */
export async function submitContactForm(values: ContactFormValues): Promise<void> {
  window.location.href = buildMailto(
    `Website enquiry from ${values.name.trim()}`,
    [
      ['Name', values.name],
      ['Email', values.email],
      ['Phone', values.phone],
      ['Company', values.company],
      ['Services', values.services.join(', ')],
      ['Budget', values.budget],
      ['Timeline', values.timeline],
    ],
    values.message,
  )
}
