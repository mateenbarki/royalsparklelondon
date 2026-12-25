const JSON_HEADERS = { 'Content-Type': 'application/json' }

export class ApiError extends Error {
  constructor(message, { fields = {}, status = 0 } = {}) {
    super(message)
    this.name = 'ApiError'
    this.fields = fields
    this.status = status
  }
}

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: JSON_HEADERS,
    credentials: 'same-origin',
    ...options,
  })

  let data = {}
  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    throw new ApiError(data.message || 'Something went wrong. Please try again.', {
      fields: data.errors || {},
      status: response.status,
    })
  }

  return data
}

export const submitQuote = (values) =>
  request('/api/quotes', { method: 'POST', body: JSON.stringify(values) })

export const getAdminSession = () => request('/api/admin/session')

export const signIn = (password) =>
  request('/api/admin/session', { method: 'POST', body: JSON.stringify({ password }) })

export const signOut = () => request('/api/admin/session', { method: 'DELETE' })

export const fetchQuotes = () => request('/api/admin/quotes')

export const updateQuoteStatus = (id, status) =>
  request(`/api/admin/quotes/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
