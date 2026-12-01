-- Form submissions from the website. Apply once to the D1 database bound as DB.
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  form TEXT NOT NULL,              -- contact | volunteer | partnership | help | session
  lang TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  data TEXT NOT NULL,              -- the full submission as JSON
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS submissions_form_created ON submissions (form, created_at);
