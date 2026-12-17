import { sendEnquiry } from '@/services/enquiryService'
import type { ContactFormValues } from '../types/contact.types'

export function submitContactForm(values: ContactFormValues) {
  return sendEnquiry({
    subject: `Website enquiry from ${values.name.trim()}`,
    replyTo: values.email.trim(),
    fields: [
      ['Name', values.name],
      ['Email', values.email],
      ['Phone', values.phone],
      ['Company', values.company],
      ['Services', values.services.join(', ')],
      ['Budget', values.budget],
      ['Timeline', values.timeline],
    ],
    message: values.message,
  })
}
