-- Royal Sparkle London — quote enquiries.
-- Applied by the `migrate` service on every stack start; safe to re-run.

CREATE TABLE IF NOT EXISTS quotes (
  id            bigserial PRIMARY KEY,
  created_at    timestamptz NOT NULL DEFAULT now(),
  full_name     text        NOT NULL,
  email         text        NOT NULL,
  phone         text        NOT NULL,
  cleaning_type text        NOT NULL,
  property_type text        NOT NULL,
  postcode      text        NOT NULL,
  preferred_date date,
  details       text,
  consent       boolean     NOT NULL DEFAULT false,
  status        text        NOT NULL DEFAULT 'new',
  source        text        NOT NULL DEFAULT 'website'
);

CREATE INDEX IF NOT EXISTS quotes_created_at_idx ON quotes (created_at DESC);
