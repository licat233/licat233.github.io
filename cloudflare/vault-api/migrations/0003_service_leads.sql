CREATE TABLE IF NOT EXISTS service_leads (
  id TEXT PRIMARY KEY,
  service_key TEXT NOT NULL,
  service_title TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  current_website TEXT NOT NULL DEFAULT '',
  budget TEXT NOT NULL DEFAULT '',
  timeline TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'zh' CHECK (lang IN ('zh', 'en')),
  source_path TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_service_leads_status_created
  ON service_leads (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_service_leads_email
  ON service_leads (email, created_at DESC);
