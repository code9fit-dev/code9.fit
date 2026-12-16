-- Onboarding preferences: one row per user, written by the preferences page.
-- Run once in the Supabase SQL editor (after schema.sql, which defines is_admin()).

create table user_preferences (
  user_id                uuid primary key references auth.users on delete cascade,
  training_data          jsonb not null default '{}'::jsonb,
  health_data            jsonb not null default '{}'::jsonb,
  analytics              jsonb not null default '{}'::jsonb,
  email_essential        boolean not null default true,
  email_weekly           boolean not null default false,
  email_progress         boolean not null default false,
  email_marketing        boolean not null default false,
  coach_full_access      boolean not null default false,
  profile_visibility     text,
  research_participation boolean not null default false,
  privacy_agreed         boolean not null default false,
  data_processing_consent boolean not null default false,
  updated_at             timestamptz not null default now()
);

alter table user_preferences enable row level security;

create policy "own preferences"
  on user_preferences for all
  using (user_id = auth.uid() or is_admin())
  with check (user_id = auth.uid());
