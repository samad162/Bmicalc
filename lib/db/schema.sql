-- PostgreSQL schema for Tiny-to-Tech Academy user progress and lesson content.
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  xp_points INTEGER NOT NULL DEFAULT 0,
  current_level INTEGER NOT NULL DEFAULT 1,
  completed_lessons TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lessons (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  track TEXT NOT NULL CHECK (track IN ('Python', 'Java', 'OOP', 'DSA')),
  module_order INTEGER NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 0,
  toddler_analogy JSONB NOT NULL,
  logic_blocks JSONB NOT NULL,
  syntax_examples JSONB NOT NULL,
  quiz_data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_lesson_progress (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lesson_id TEXT REFERENCES lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('locked', 'unlocked', 'in_progress', 'completed')),
  quiz_score INTEGER,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, lesson_id)
);
