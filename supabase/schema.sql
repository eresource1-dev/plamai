-- ============================================================
-- AetherPalm AI — Supabase Schema
-- Run this in: Supabase Dashboard > SQL Editor
-- ============================================================

create extension if not exists "uuid-ossp";

-- PROFILES
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  credits int not null default 1 check (credits >= 0),   -- never negative
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, credits)
  values (new.id, new.email, 1);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- READINGS
create table if not exists public.readings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  image_url text,
  life_line jsonb,
  heart_line jsonb,
  head_line jsonb,
  career_insight text,
  overall_summary text,
  vitality_score text,
  dominant_theme text,
  created_at timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.readings enable row level security;

create policy "Users view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Service role (used by API) can update credits
create policy "Service role updates credits" on public.profiles
  for update using (true) with check (true);

create policy "Users view own readings" on public.readings
  for select using (auth.uid() = user_id);

create policy "Service role inserts readings" on public.readings
  for insert with check (true);

-- STORAGE BUCKET (run after creating bucket in Dashboard)
insert into storage.buckets (id, name, public)
values ('palm-images', 'palm-images', true)
on conflict do nothing;

create policy "Public read palm images" on storage.objects
  for select using (bucket_id = 'palm-images');

create policy "Auth upload palm images" on storage.objects
  for insert with check (bucket_id = 'palm-images' and auth.role() = 'authenticated');
