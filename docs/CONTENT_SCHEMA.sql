-- D I S C R E E T · Theme-Agnostic Content & Intake Schema (Postgres / Supabase / Neon)
-- Renders identically in Light Mode (Fire / Vintage) and Dark Mode (Water / Modern).

create table if not exists content_items (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  type        text not null check (type in ('blog', 'resource', 'video', 'dossier')),
  body        text not null default '',
  media_url   text,
  tags        text[] not null default '{}',
  status      text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_content_type_status on content_items (type, status);

create table if not exists intake_submissions (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  arena       text,
  message     text not null,
  created_at  timestamptz not null default now()
);

create table if not exists roadmap_dossiers (
  id          text primary key,
  call_sign   text,
  arena       text not null,
  polarity    text not null check (polarity in ('yin', 'yang', 'gray')),
  payload     jsonb not null,
  created_at  timestamptz not null default now()
);
