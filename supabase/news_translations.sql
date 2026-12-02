-- Localized versions of published news articles (e.g. German at /de/news/<slug>).
-- Filled by the "translate" automation task; read by the static site build.
create table if not exists news_translations (
  id uuid primary key default gen_random_uuid(),
  news_item_id uuid not null references news_items(id) on delete cascade,
  lang text not null,
  slug text not null,
  title text not null,
  description text not null,
  lead text,
  body text not null,
  key_points jsonb not null default '[]'::jsonb,
  why_it_matters text,
  image_alt text,
  model text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (news_item_id, lang),
  unique (lang, slug)
);

create index if not exists idx_news_translations_lang_created_at
on news_translations (lang, created_at desc);

alter table news_translations enable row level security;
