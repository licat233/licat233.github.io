ALTER TABLE knowledge_items ADD COLUMN category TEXT NOT NULL DEFAULT '';
ALTER TABLE knowledge_items ADD COLUMN tags_json TEXT NOT NULL DEFAULT '[]';

CREATE INDEX IF NOT EXISTS idx_knowledge_category
  ON knowledge_items (category, lang, access_scope, status);
