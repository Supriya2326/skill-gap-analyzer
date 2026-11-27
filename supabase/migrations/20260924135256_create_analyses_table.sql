/*
# Create analyses table for AI Skill Gap Analyzer

1. New Tables
- `analyses`
  - `id` (uuid, primary key)
  - `method` (text: 'resume' or 'manual')
  - `target_role` (text, the role the user is targeting)
  - `user_skills` (jsonb array of skills the user currently has)
  - `missing_skills` (jsonb array of skills the user needs to learn)
  - `matching_skills` (jsonb array of skills that matched)
  - `match_percentage` (integer 0-100)
  - `recommendations` (jsonb array of recommendation objects)
  - `resume_text` (text, nullable - raw resume text if uploaded)
  - `created_at` (timestamp)
2. Security
- Enable RLS on `analyses`.
- Allow anon + authenticated CRUD because the app has no sign-in (single-tenant, public data).
*/

CREATE TABLE IF NOT EXISTS analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  method text NOT NULL,
  target_role text NOT NULL,
  user_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  missing_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  matching_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  match_percentage integer NOT NULL DEFAULT 0,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  resume_text text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_analyses" ON analyses;
CREATE POLICY "anon_select_analyses" ON analyses FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_analyses" ON analyses;
CREATE POLICY "anon_insert_analyses" ON analyses FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_analyses" ON analyses;
CREATE POLICY "anon_update_analyses" ON analyses FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_analyses" ON analyses;
CREATE POLICY "anon_delete_analyses" ON analyses FOR DELETE
  TO anon, authenticated USING (true);
