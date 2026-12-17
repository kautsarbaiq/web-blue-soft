export interface ContactFormValues {
  name: string
  email: string
  phone: string
  company: string
  services: string[]
  budget: string
  timeline: string
  message: string
  consent: boolean
}

export type ContactFormField = 'name' | 'email' | 'phone' | 'message' | 'consent'

export type ContactFormErrors = Partial<Record<ContactFormField, string>>
