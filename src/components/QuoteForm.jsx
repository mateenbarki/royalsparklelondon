import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { cleaningTypes, propertyTypes, whatsappLink } from '../data/site'
import { submitQuote, ApiError } from '../lib/api'
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from './Icons'

const emptyValues = {
  fullName: '',
  email: '',
  phone: '',
  cleaningType: '',
  propertyType: '',
  postcode: '',
  preferredDate: '',
  details: '',
  consent: false,
}

function Field({ label, error, children, htmlFor, className = '' }) {
  return (
    <div className={className}>
      <label className="field-label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.78rem] text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function QuoteForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const formId = useId()
  const successRef = useRef(null)

  const update = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    setMessage('')
    setErrors({})

    try {
      await submitQuote(values)
      setStatus('success')
      setValues(emptyValues)
      requestAnimationFrame(() => successRef.current?.focus())
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.fields || {})
        setMessage(error.message)
      } else {
        setMessage('We could not send your request. Please check your connection and try again.')
      }
      setStatus('error')
    }
  }

  const describedBy = (key) => (errors[key] ? `${formId}-${key}-error` : undefined)

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex h-full flex-col justify-center rounded-[3px] border border-gold/40 bg-white p-8 md:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-serif text-3xl text-navy">Thank you — your request is with us.</h3>
        <p className="mt-3 max-w-md text-[0.96rem] leading-relaxed text-ink/70">
          We have your details and will come back to you to discuss the space, the cleaning you need and
          the next steps.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink('Hi Royal Sparkle London, I have just sent a quote request through your website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat on WhatsApp
          </a>
          <button type="button" onClick={() => setStatus('idle')} className="btn btn-outline">
            Send another request
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-[3px] border border-navy/10 bg-white p-6 md:p-8">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <p className="eyebrow text-navy/45">Quote request</p>
        <p className="text-[0.7rem] text-ink/50">Takes about a minute</p>
      </div>

      {status === 'error' && message && (
        <p role="alert" className="mb-5 rounded-[2px] border border-[#b3261e]/30 bg-[#b3261e]/5 px-4 py-3 text-[0.85rem] text-[#8c1d18]">
          {message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName} htmlFor={`${formId}-fullName`}>
          <input
            id={`${formId}-fullName`}
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={update('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy('fullName')}
            className={`field ${errors.fullName ? 'field-error' : ''}`}
            placeholder="Your name"
          />
        </Field>

        <Field label="Email address" error={errors.email} htmlFor={`${formId}-email`}>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={`field ${errors.email ? 'field-error' : ''}`}
            placeholder="you@example.com"
          />
        </Field>

        <Field label="Phone number" error={errors.phone} htmlFor={`${formId}-phone`}>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={`field ${errors.phone ? 'field-error' : ''}`}
            placeholder="Your contact number"
          />
        </Field>

        <Field label="Postcode / location" error={errors.postcode} htmlFor={`${formId}-postcode`}>
          <input
            id={`${formId}-postcode`}
            name="postcode"
            autoComplete="postal-code"
            value={values.postcode}
            onChange={update('postcode')}
            aria-invalid={Boolean(errors.postcode)}
            aria-describedby={describedBy('postcode')}
            className={`field ${errors.postcode ? 'field-error' : ''}`}
            placeholder="e.g. SW1A or Chelsea"
          />
        </Field>

        <Field label="Type of cleaning" error={errors.cleaningType} htmlFor={`${formId}-cleaningType`}>
          <select
            id={`${formId}-cleaningType`}
            name="cleaningType"
            value={values.cleaningType}
            onChange={update('cleaningType')}
            aria-invalid={Boolean(errors.cleaningType)}
            aria-describedby={describedBy('cleaningType')}
            className={`field ${errors.cleaningType ? 'field-error' : ''} ${values.cleaningType ? '' : 'text-ink/45'}`}
          >
            <option value="">Select a service</option>
            {cleaningTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Property type" error={errors.propertyType} htmlFor={`${formId}-propertyType`}>
          <select
            id={`${formId}-propertyType`}
            name="propertyType"
            value={values.propertyType}
            onChange={update('propertyType')}
            aria-invalid={Boolean(errors.propertyType)}
            aria-describedby={describedBy('propertyType')}
            className={`field ${errors.propertyType ? 'field-error' : ''} ${values.propertyType ? '' : 'text-ink/45'}`}
          >
            <option value="">Select a property</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Preferred date"
          error={errors.preferredDate}
          htmlFor={`${formId}-preferredDate`}
          className="sm:col-span-2"
        >
          <input
            id={`${formId}-preferredDate`}
            name="preferredDate"
            type="date"
            value={values.preferredDate}
            onChange={update('preferredDate')}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={describedBy('preferredDate')}
            className={`field ${errors.preferredDate ? 'field-error' : ''}`}
          />
        </Field>

        <Field
          label="Additional details"
          error={errors.details}
          htmlFor={`${formId}-details`}
          className="sm:col-span-2"
        >
          <textarea
            id={`${formId}-details`}
            name="details"
            rows={4}
            value={values.details}
            onChange={update('details')}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={describedBy('details')}
            className={`field resize-y ${errors.details ? 'field-error' : ''}`}
            placeholder="Number of rooms, anything that needs particular attention, access notes…"
          />
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-[0.84rem] leading-relaxed text-ink/70">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={update('consent')}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-1 h-4 w-4 shrink-0 accent-[#101C3D]"
          />
          <span>
            I agree to Royal Sparkle London storing the details I have provided so they can respond to my
            enquiry, as described in the{' '}
            <Link to="/privacy-policy" className="text-navy underline decoration-gold underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${formId}-consent-error`} className="mt-1.5 text-[0.78rem] text-[#b3261e]">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'submitting'} className="btn btn-navy w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
          {status === 'submitting' ? 'Sending…' : 'Request a free quote'}
          {status !== 'submitting' && <ArrowRightIcon className="h-4 w-4" />}
        </button>
        <p className="text-[0.75rem] leading-relaxed text-ink/50 sm:max-w-[15rem]">
          Prefer to talk? WhatsApp is the quickest way to reach us.
        </p>
      </div>
    </form>
  )
}
