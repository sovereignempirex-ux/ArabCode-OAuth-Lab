CREATE TABLE IF NOT EXISTS pending_auth (sid TEXT PRIMARY KEY,state TEXT, verifier TEXT, mode TEXT, client TEXT, expires INTEGER);
CREATE TABLE IF NOT EXISTS lab_sessions (sid TEXT PRIMARY KEY,subject TEXT, label TEXT, source TEXT,expires INTEGER);
CREATE INDEX IF NOT EXISTS pending_expiry ON pending_auth(expires);
CREATE INDEX IF NOT EXISTS session_expiry ON lab_sessions(expires);
