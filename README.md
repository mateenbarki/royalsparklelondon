# Royal Sparkle London

Premium website for Royal Sparkle London — residential and commercial cleaning across London.
Built as a Vite + React single-page site with a small Express/Postgres API for quote
enquiries and a private dashboard for the business owner.

- **Site**: `/`, `/services`, `/about`, `/our-work`, `/contact`, `/privacy-policy`, `/terms`
- **Enquiries**: `POST /api/quotes` → Postgres (`quotes` table)
- **Dashboard**: `/admin` (needs the `ADMIN_PASSWORD` secret)
- **Photography**: all images and videos are the business's own, in `public/media`

## Run locally

```bash
docker compose -f docker-compose.base44.yml up -d
open http://localhost:3000
```

See `AGENTS.md` for the service layout, verification commands and the launch checklist
(domain for the sitemap, canonical URLs, and the legal details that need owner confirmation).
