import { useCallback, useEffect, useState } from 'react'
import usePageMeta from '../lib/usePageMeta'
import PageHeader from '../components/PageHeader'
import { ApiError, fetchQuotes, getAdminSession, signIn, signOut, updateQuoteStatus } from '../lib/api'
import { CheckIcon, WhatsAppIcon } from '../components/Icons'

const formatDate = (value) =>
  new Date(value).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

export default function Admin() {
  usePageMeta(
    'Enquiries | Royal Sparkle London',
    'Private enquiries dashboard for Royal Sparkle London.',
  )

  const [session, setSession] = useState({ loading: true, configured: false, authenticated: false })
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [quotes, setQuotes] = useState([])
  const [listError, setListError] = useState('')

  const loadQuotes = useCallback(async () => {
    try {
      const data = await fetchQuotes()
      setQuotes(data.quotes || [])
      setListError('')
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setSession((current) => ({ ...current, authenticated: false }))
        return
      }
      setListError('Could not load enquiries. Please refresh and try again.')
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    getAdminSession()
      .then((data) => {
        if (cancelled) return
        setSession({ loading: false, configured: data.configured, authenticated: data.authenticated })
        if (data.authenticated) loadQuotes()
      })
      .catch(() => {
        if (!cancelled) setSession({ loading: false, configured: false, authenticated: false })
      })
    return () => {
      cancelled = true
    }
  }, [loadQuotes])

  const handleSignIn = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setAuthError('')
    try {
      await signIn(password)
      setPassword('')
      setSession((current) => ({ ...current, authenticated: true }))
      await loadQuotes()
    } catch (error) {
      setAuthError(error instanceof ApiError ? error.message : 'Could not sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSignOut = async () => {
    await signOut().catch(() => {})
    setQuotes([])
    setSession((current) => ({ ...current, authenticated: false }))
  }

  const toggleStatus = async (quote) => {
    const next = quote.status === 'handled' ? 'new' : 'handled'
    setQuotes((current) => current.map((item) => (item.id === quote.id ? { ...item, status: next } : item)))
    try {
      await updateQuoteStatus(quote.id, next)
    } catch {
      setQuotes((current) => current.map((item) => (item.id === quote.id ? { ...item, status: quote.status } : item)))
      setListError('Could not update that enquiry.')
    }
  }

  if (session.loading) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-ivory">
        <p className="text-[0.7rem] uppercase tracking-[0.24em] text-navy/40">Loading…</p>
      </section>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Private"
        title="Quote enquiries"
        text="Every request sent through the website quote form, in one place."
      />

      <section className="bg-ivory py-14 md:py-20">
        <div className="shell">
          {!session.authenticated ? (
            <div className="mx-auto max-w-md rounded-[3px] border border-navy/10 bg-white p-7">
              <h2 className="font-serif text-2xl text-navy">Sign in</h2>
              {!session.configured ? (
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/65">
                  Dashboard access has not been configured yet. Add the <code>ADMIN_PASSWORD</code> secret for
                  this app, and this page will unlock.
                </p>
              ) : (
                <form onSubmit={handleSignIn} className="mt-5">
                  <label className="field-label" htmlFor="admin-password">
                    Dashboard password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={`field ${authError ? 'field-error' : ''}`}
                  />
                  {authError && (
                    <p role="alert" className="mt-2 text-[0.8rem] text-[#b3261e]">
                      {authError}
                    </p>
                  )}
                  <button type="submit" disabled={submitting} className="btn btn-navy mt-5 w-full disabled:opacity-60">
                    {submitting ? 'Signing in…' : 'Open dashboard'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-navy/50">
                  {quotes.length} {quotes.length === 1 ? 'enquiry' : 'enquiries'}
                </p>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={loadQuotes} className="btn btn-outline">
                    Refresh
                  </button>
                  <button type="button" onClick={handleSignOut} className="btn btn-navy">
                    Sign out
                  </button>
                </div>
              </div>

              {listError && (
                <p role="alert" className="mt-5 rounded-[2px] border border-[#b3261e]/30 bg-[#b3261e]/5 px-4 py-3 text-[0.85rem] text-[#8c1d18]">
                  {listError}
                </p>
              )}

              {quotes.length === 0 ? (
                <p className="mt-10 rounded-[3px] border border-navy/10 bg-white p-7 text-[0.95rem] text-ink/60">
                  No enquiries yet. Requests sent through the website form will appear here.
                </p>
              ) : (
                <ul className="mt-8 space-y-4">
                  {quotes.map((quote) => (
                    <li
                      key={quote.id}
                      className={`rounded-[3px] border bg-white p-6 ${
                        quote.status === 'handled' ? 'border-navy/10 opacity-70' : 'border-gold/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                          <p className="font-serif text-xl text-navy">{quote.full_name}</p>
                          <p className="mt-1 text-[0.75rem] uppercase tracking-[0.14em] text-navy/40">
                            {formatDate(quote.created_at)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleStatus(quote)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                            quote.status === 'handled'
                              ? 'border-navy/15 text-navy/50 hover:border-navy/40 hover:text-navy'
                              : 'border-gold bg-gold/15 text-navy hover:bg-gold/30'
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                          {quote.status === 'handled' ? 'Handled' : 'Mark handled'}
                        </button>
                      </div>

                      <dl className="mt-5 grid gap-x-8 gap-y-3 text-[0.9rem] sm:grid-cols-2">
                        <div>
                          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-navy/40">Service</dt>
                          <dd className="text-ink/80">
                            {quote.cleaning_type} · {quote.property_type}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-navy/40">Location</dt>
                          <dd className="text-ink/80">{quote.postcode}</dd>
                        </div>
                        <div>
                          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-navy/40">Email</dt>
                          <dd>
                            <a href={`mailto:${quote.email}`} className="text-navy underline decoration-gold underline-offset-2">
                              {quote.email}
                            </a>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-navy/40">Phone</dt>
                          <dd>
                            <a href={`tel:${quote.phone}`} className="text-navy underline decoration-gold underline-offset-2">
                              {quote.phone}
                            </a>
                          </dd>
                        </div>
                        {quote.preferred_date && (
                          <div>
                            <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-navy/40">Preferred date</dt>
                            <dd className="text-ink/80">
                              {new Date(quote.preferred_date).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                              })}
                            </dd>
                          </div>
                        )}
                      </dl>

                      {quote.details && (
                        <p className="mt-4 rounded-[2px] bg-ivory px-4 py-3 text-[0.9rem] leading-relaxed text-ink/70">
                          {quote.details}
                        </p>
                      )}

                      <a
                        href={`https://wa.me/${quote.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                          `Hello ${quote.full_name}, thank you for your enquiry with Royal Sparkle London.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:text-navy"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                        Start a WhatsApp reply
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
