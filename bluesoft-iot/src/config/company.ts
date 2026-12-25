/** Single source of truth for contact details shown across the site. */
export const company = {
  name: 'BLUESOFT IOT SDN BHD',
  email: 'support@bluesoft-iot.com',
  /** Mobile line. Also used by the WhatsApp button. Digits are E.164 without "+". */
  mobileDigits: '601128596927',
  mobileLabel: '+60 11-2859 6927',
  /** Office landline. */
  officeDigits: '60355255431',
  officeLabel: '+60 3-5525 5431',
  addressLines: ['No. 8, Jalan Anggerik Vanilla BE 31/BE,', 'Kota Kemuning, 40460 Shah Alam,', 'Selangor, Malaysia'],
  city: 'Shah Alam',
  location: 'Shah Alam, Selangor, Malaysia',
  hours: 'Mon – Fri · 9:00 – 18:00',
} as const

/**
 * Projects delivered, years of experience, engineers and client satisfaction.
 * Hidden across the whole site until the figures are confirmed; set to true to bring them back.
 */
export const showCompanyNumbers: boolean = false

export const emailHref = `mailto:${company.email}`

export const mobileHref = `tel:+${company.mobileDigits}`

export const officeHref = `tel:+${company.officeDigits}`

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.addressLines.join(' '))}`

export const whatsappHref = `https://wa.me/${company.mobileDigits}?text=${encodeURIComponent(
  'Hello BlueSoft IoT, I would like to know more about your services.',
)}`
