CREATE TABLE IF NOT EXISTS workshop_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  data TEXT NOT NULL,
  revision TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO workshop_state (id, data, revision, updated_at)
VALUES (1, '{"rows":[],"customers":[],"audit":[],"archive":[]}', 'init-1', datetime('now'));

CREATE TABLE IF NOT EXISTS push_devices (
  endpoint_hash TEXT PRIMARY KEY,
  subscription TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS activity_log (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  payload TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_log (created_at DESC);

CREATE TABLE IF NOT EXISTS backups (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  filename TEXT NOT NULL,
  created_at TEXT NOT NULL,
  row_count INTEGER NOT NULL,
  customer_count INTEGER NOT NULL,
  size_bytes INTEGER NOT NULL,
  csv_data TEXT NOT NULL
);
