import express from 'express'
import crypto from 'node:crypto'
import { pool } from './db.js'
import { validateQuote } from './validate.js'

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(express.json({ limit: '32kb' }))

const PORT = Number(process.env.PORT || 8000)
const SESSION_COOKIE = 'rsl_admin'
const SESSION_TTL_MS = 8 * 60 * 60 * 1000
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || ''

/* ------------------------------------------------------------------ helpers */

const digest = (value) => crypto.createHash('sha256').update(String(value)).digest()

const safeEqual = (a, b) => {
  const left = digest(a)
  const right = digest(b)
  return crypto.timingSafeEqual(left, right) && String(a).length === String(b).length
}

const signSession = (expiresAt) =>
  crypto.createHmac('sha256', SESSION_SECRET).update(`admin.${expiresAt}`).digest('hex')

const createSessionToken = () => {
  const expiresAt = Date.now() + SESSION_TTL_MS
  return `${expiresAt}.${signSession(expiresAt)}`
}

const readSession = (cookieHeader = '') => {
  const raw = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
  if (!raw || !SESSION_SECRET) return false

  const value = decodeURIComponent(raw.slice(SESSION_COOKIE.length + 1))
  const [expiresAt, signature] = value.split('.')
  if (!expiresAt || !signature) return false
  if (!/^\d+$/.test(expiresAt) || Number(expiresAt) < Date.now()) return false
  return safeEqual(signature, signSession(expiresAt))
}

const requireAdmin = (req, res, next) => {
  if (!readSession(req.headers.cookie)) {
    return res.status(401).json({ ok: false, message: 'Please sign in to view enquiries.' })
  }
  return next()
}

// Small in-memory throttle. Nothing is persisted, so no visitor data is retained.
const attempts = new Map()
const throttle = (key, limit, windowMs) => {
  const now = Date.now()
  const entry = attempts.get(key)
  if (!entry || now > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  entry.count += 1
  return entry.count <= limit
}

const cookieOptions = (req) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: req.headers['x-forwarded-proto'] === 'https' && process.env.NODE_ENV === 'production',
  path: '/',
})

/* ------------------------------------------------------------------- routes */

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ ok: true, database: 'up' })
  } catch (error) {
    console.error('[api] health check failed:', error.message)
    res.status(503).json({ ok: false, database: 'down' })
  }
})

app.post('/api/quotes', async (req, res) => {
  if (!throttle(`quote:${req.ip}`, 8, 10 * 60 * 1000)) {
    return res.status(429).json({
      ok: false,
      message: 'Too many requests just now. Please try again shortly, or message us on WhatsApp.',
    })
  }

  const { values, errors } = validateQuote(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ ok: false, errors })
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO quotes
         (full_name, email, phone, cleaning_type, property_type, postcode, preferred_date, details, consent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        values.full_name,
        values.email,
        values.phone,
        values.cleaning_type,
        values.property_type,
        values.postcode,
        values.preferred_date,
        values.details,
        values.consent,
      ],
    )
    return res.status(201).json({ ok: true, id: rows[0].id })
  } catch (error) {
    console.error('[api] could not store quote:', error.message)
    return res.status(500).json({
      ok: false,
      message: 'We could not send your request just now. Please message us on WhatsApp and we will pick it up there.',
    })
  }
})

app.get('/api/admin/session', (req, res) => {
  res.json({
    ok: true,
    configured: Boolean(ADMIN_PASSWORD && SESSION_SECRET),
    authenticated: readSession(req.headers.cookie),
  })
})

app.post('/api/admin/session', (req, res) => {
  if (!ADMIN_PASSWORD || !SESSION_SECRET) {
    return res.status(503).json({
      ok: false,
      message: 'Dashboard access is not configured yet. Add the ADMIN_PASSWORD secret to enable it.',
    })
  }

  if (!throttle(`login:${req.ip}`, 8, 15 * 60 * 1000)) {
    return res.status(429).json({ ok: false, message: 'Too many attempts. Please try again later.' })
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  if (!password || !safeEqual(password, ADMIN_PASSWORD)) {
    return res.status(401).json({ ok: false, message: 'That password does not match.' })
  }

  res.cookie(SESSION_COOKIE, createSessionToken(), {
    ...cookieOptions(req),
    maxAge: SESSION_TTL_MS,
  })
  return res.json({ ok: true })
})

app.delete('/api/admin/session', (req, res) => {
  res.clearCookie(SESSION_COOKIE, { ...cookieOptions(req), maxAge: undefined })
  res.json({ ok: true })
})

app.get('/api/admin/quotes', requireAdmin, async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, created_at, full_name, email, phone, cleaning_type, property_type,
              postcode, preferred_date, details, status
         FROM quotes
        ORDER BY created_at DESC
        LIMIT 300`,
    )
    res.json({ ok: true, quotes: rows })
  } catch (error) {
    console.error('[api] could not load quotes:', error.message)
    res.status(500).json({ ok: false, message: 'Could not load enquiries.' })
  }
})

app.patch('/api/admin/quotes/:id', requireAdmin, async (req, res) => {
  const status = req.body?.status
  if (!['new', 'handled'].includes(status)) {
    return res.status(422).json({ ok: false, message: 'Unknown status.' })
  }
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(400).json({ ok: false, message: 'Unknown enquiry.' })
  }

  try {
    const { rowCount } = await pool.query('UPDATE quotes SET status = $1 WHERE id = $2', [status, req.params.id])
    if (rowCount === 0) return res.status(404).json({ ok: false, message: 'Unknown enquiry.' })
    return res.json({ ok: true })
  } catch (error) {
    console.error('[api] could not update quote:', error.message)
    return res.status(500).json({ ok: false, message: 'Could not update this enquiry.' })
  }
})

app.use('/api', (_req, res) => res.status(404).json({ ok: false, message: 'Not found.' }))

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[api] Royal Sparkle London API listening on ${PORT}`)
  if (!ADMIN_PASSWORD) console.warn('[api] ADMIN_PASSWORD is not set — /admin sign-in is disabled.')
  if (!SESSION_SECRET) console.warn('[api] ADMIN_SESSION_SECRET is not set — /admin sign-in is disabled.')
})
