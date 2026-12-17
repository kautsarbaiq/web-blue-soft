import { useMutation } from '@tanstack/react-query'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { submitContactForm } from '../services/contactService'
import type { ContactFormErrors, ContactFormField, ContactFormValues } from '../types/contact.types'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  services: [],
  budget: '',
  timeline: '',
  message: '',
  consent: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+()\d][\d\s().-]{6,}$/

function validateField(field: ContactFormField, values: ContactFormValues): string | undefined {
  switch (field) {
    case 'name':
      return values.name.trim().length > 1 ? undefined : 'Please enter your name.'
    case 'email':
      return EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.'
    case 'phone':
      return values.phone.trim() === '' || PHONE_PATTERN.test(values.phone.trim())
        ? undefined
        : 'Please enter a valid phone number.'
    case 'message':
      return values.message.trim().length >= 10 ? undefined : 'Please tell us a little about your project (at least 10 characters).'
    case 'consent':
      return values.consent ? undefined : 'Please accept to continue.'
    default:
      return undefined
  }
}

const REQUIRED_FIELDS: ContactFormField[] = ['name', 'email', 'phone', 'message', 'consent']

export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [submittedEmail, setSubmittedEmail] = useState('')

  const mutation = useMutation({
    mutationFn: submitContactForm,
    onSuccess: () => setSubmittedEmail(values.email),
  })

  function setField<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setField(name as keyof ContactFormValues, value as never)
  }

  function handleConsentChange(e: ChangeEvent<HTMLInputElement>) {
    setField('consent', e.target.checked)
    if (errors.consent) {
      setErrors((prev) => ({ ...prev, consent: validateField('consent', { ...values, consent: e.target.checked }) }))
    }
  }

  function handleBlur(field: ContactFormField) {
    return () => setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }))
  }

  function toggleService(service: string) {
    setValues((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const nextErrors: ContactFormErrors = {}
    for (const field of REQUIRED_FIELDS) {
      const message = validateField(field, values)
      if (message) nextErrors[field] = message
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    mutation.mutate(values)
  }

  function reset() {
    setValues(initialValues)
    setErrors({})
    mutation.reset()
  }

  return {
    values,
    errors,
    handleChange,
    handleConsentChange,
    handleBlur,
    toggleService,
    handleSubmit,
    reset,
    isSubmitting: mutation.isPending,
    isSent: mutation.isSuccess,
    hasFailed: mutation.isError,
    outcome: mutation.data,
    submittedEmail,
  }
}
