# Royal Sparkle London — working notes

A single-page React site (Vite) with a small Express API for quote enquiries and a
private dashboard. Everything runs through Docker Compose in development.

## Run

```bash
docker compose -f docker-compose.base44.yml up -d
docker compose -f docker-compose.base44.yml ps
curl -s http://localhost:3000/api/health     # {"ok":true,"database":"up"}
```

| Service   | What it is                                                    |
| --------- | ------------------------------------------------------------- |
| `web`     | Vite dev server on host port 3000, proxies `/api` to `api`     |
| `api`     | Express on 8000 — quote form + admin session                   |
| `migrate` | One-shot: applies `server/schema.sql` (idempotent)             |
| `db`      | Postgres 16, data in the `db_data` named volume                |

Dependencies are installed from `package-lock.json` into named volumes on every
container start, so the bind-mounted source stays live. If `package.json` changes,
restart the service rather than reinstalling on the host.

## Non-obvious things

- **Enquiries live in Postgres**, table `quotes`. The form posts to `POST /api/quotes`;
  validation rules are in `server/validate.js` and are the single source of truth
  (the client only renders the returned field errors).
- **The dashboard at `/admin` needs `ADMIN_PASSWORD`.** Without it the page explains
  that access is not configured and the API returns 503. Sessions are signed with
  `ADMIN_SESSION_SECRET` (HMAC, httpOnly cookie, 8 hours). Both arrive from
  `/run/base44/app.env`; only the session secret has a development placeholder.
- **Assets are the business's own work** in `public/media`. The two videos are from
  their Instagram; `poster-*.jpg` frames were extracted from those videos with ffmpeg.
  Do not replace them with stock photography. There are no genuine paired
  before/after stills, so the site deliberately has no comparison slider.
- **Placeholders to fill before launch**: the domain in `public/sitemap.xml`, the
  `Sitemap:` line in `public/robots.txt`, canonical/absolute `og:image` URLs in
  `index.html`, the items flagged on the privacy and terms pages, and the enquiry
  retention period.
- The WhatsApp short link (`wa.me/message/YQSUPCIBI3ELP1`) comes from the Instagram
  profile. Prefilled text is appended per service in `src/data/site.js`.

## Verify

```bash
# Production build (catches import/CSS errors the dev server tolerates)
docker compose -f docker-compose.base44.yml exec -T web npx vite build && rm -rf dist

# Form guards
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/api/admin/quotes        # 401
curl -s -X POST http://localhost:3000/api/quotes -H 'Content-Type: application/json' \
  -d '{"fullName":"A","email":"bad"}' -w "\n%{http_code}\n"                            # 422
```

Submitting the form from a browser writes a real row. Delete your own test row when
you are done:

```bash
docker compose -f docker-compose.base44.yml exec -T db \
  psql -U rsl -d royalsparkle -c "delete from quotes where email = 'your-test@example.com';"
```
