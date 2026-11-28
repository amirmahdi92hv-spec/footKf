CREATE TABLE player_profiles (
  player_id INTEGER PRIMARY KEY REFERENCES players(id),
  qid TEXT, image_url TEXT, image_credit_url TEXT, height_cm INTEGER, birth_place TEXT, citizenship TEXT,
  career_json TEXT, honors_json TEXT, fetched_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ok','not_found'))
);
ALTER TABLE news ADD COLUMN image_url TEXT;
ALTER TABLE news ADD COLUMN title_fa TEXT;
CREATE TABLE highlights (
  id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, youtube_id TEXT NOT NULL UNIQUE,
  channel TEXT, is_published INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
