-- Beyond the Brush: database tables (Supabase / Postgres)
-- Run once in Supabase → SQL editor. Every user can only see and change their own rows.

-- Who signed in (filled from Google on first sign in)
create table if not exists profiles (
  id          uuid primary key references auth.users on delete cascade,
  first_name  text,
  last_name   text,
  email       text,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- Which paid courses a user owns (written by the payment webhook, never by the browser)
create table if not exists purchases (
  user_id     uuid not null references auth.users on delete cascade,
  course_id   text not null,               -- same id as in js/content.js, e.g. 'blueprint'
  amount      numeric(10,2),
  currency    text default 'AED',
  provider    text,                        -- 'stripe', 'manual', ...
  provider_ref text,                       -- payment / session id
  created_at  timestamptz not null default now(),
  expires_at  timestamptz,                 -- null = lifetime
  primary key (user_id, course_id)
);

-- Which videos a user watched, and where they stopped
create table if not exists lesson_progress (
  user_id       uuid not null references auth.users on delete cascade,
  course_id     text not null,
  lesson_index  int  not null,             -- 0 = first lesson in js/content.js
  watched       boolean not null default false,
  position_sec  int  not null default 0,
  updated_at    timestamptz not null default now(),
  primary key (user_id, course_id, lesson_index)
);

-- Private notes on a video, with the time in the video
create table if not exists notes (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users on delete cascade,
  course_id     text not null,
  lesson_index  int  not null,
  body          text not null,
  at_label      text,                      -- "01:12"
  created_at    timestamptz not null default now()
);
create index if not exists notes_user_lesson on notes (user_id, course_id, lesson_index);

-- BRUSH score quiz results
create table if not exists quiz_results (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users on delete cascade,   -- null if taken signed out
  score       int  not null,
  pillars     jsonb,                                           -- { "B": 12, "R": 8, ... }
  created_at  timestamptz not null default now()
);

-- "Join free" email list (insert only from the site)
create table if not exists waitlist (
  email       text primary key,
  source      text default 'site',
  created_at  timestamptz not null default now()
);

-- ---------- security: everyone only sees their own data ----------
alter table profiles        enable row level security;
alter table purchases       enable row level security;
alter table lesson_progress enable row level security;
alter table notes           enable row level security;
alter table quiz_results    enable row level security;
alter table waitlist        enable row level security;

create policy "own profile"   on profiles        for all    using (auth.uid() = id)      with check (auth.uid() = id);
create policy "read own purchases" on purchases  for select using (auth.uid() = user_id);   -- writes only from the server
create policy "own progress"  on lesson_progress for all    using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own notes"     on notes           for all    using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own quiz"      on quiz_results    for all    using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "anyone can join waitlist" on waitlist for insert with check (true);

-- Make a profile automatically when someone signs in with Google the first time
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, first_name, last_name, avatar_url)
  values (
    new.id,
    new.email,
    split_part(coalesce(new.raw_user_meta_data->>'full_name', ''), ' ', 1),
    nullif(substr(coalesce(new.raw_user_meta_data->>'full_name', ''), length(split_part(coalesce(new.raw_user_meta_data->>'full_name', ''), ' ', 1)) + 2), ''),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
