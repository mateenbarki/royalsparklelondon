const CLEANING_TYPES = ['Residential Cleaning', 'Commercial Cleaning', 'Other / Not Sure']
const PROPERTY_TYPES = ['House', 'Apartment', 'Office', 'Other']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

const asString = (value) => (typeof value === 'string' ? value.trim() : '')

/**
 * Validates a quote request. Returns normalised values plus a field -> message map.
 * Rules are deliberately conservative: no invented business policy, only enough to
 * make an enquiry usable for the owner.
 */
export function validateQuote(body = {}) {
  const values = {
    full_name: asString(body.fullName),
    email: asString(body.email),
    phone: asString(body.phone),
    cleaning_type: asString(body.cleaningType),
    property_type: asString(body.propertyType),
    postcode: asString(body.postcode),
    preferred_date: asString(body.preferredDate),
    details: asString(body.details),
    consent: body.consent === true || body.consent === 'true',
  }

  const errors = {}

  if (values.full_name.length < 2) errors.fullName = 'Please tell us your name.'
  else if (values.full_name.length > 120) errors.fullName = 'Please use 120 characters or fewer.'

  if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email address.'

  const digits = values.phone.replace(/[^\d]/g, '')
  if (values.phone.length < 6 || digits.length < 6) errors.phone = 'Please enter a contactable phone number.'
  else if (values.phone.length > 40) errors.phone = 'Please use 40 characters or fewer.'

  if (!CLEANING_TYPES.includes(values.cleaning_type)) errors.cleaningType = 'Please choose the type of cleaning.'

  if (!PROPERTY_TYPES.includes(values.property_type)) errors.propertyType = 'Please choose a property type.'

  if (values.postcode.length < 2) errors.postcode = 'Please share your postcode or area.'
  else if (values.postcode.length > 40) errors.postcode = 'Please use 40 characters or fewer.'

  if (values.preferred_date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferred_date)) {
      errors.preferredDate = 'Please choose a valid date.'
    } else {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (new Date(`${values.preferred_date}T00:00:00`) < today) {
        errors.preferredDate = 'Please choose today or a future date.'
      }
    }
  }

  if (values.details.length > 1200) errors.details = 'Please keep the details under 1200 characters.'

  if (!values.consent) errors.consent = 'Please confirm you agree to the privacy policy.'

  return {
    values: {
      ...values,
      preferred_date: values.preferred_date || null,
      details: values.details || null,
    },
    errors,
  }
}

export { CLEANING_TYPES, PROPERTY_TYPES }
