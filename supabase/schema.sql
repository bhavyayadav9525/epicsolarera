-- Run this once in your Supabase Dashboard -> SQL Editor -> New query.
-- Creates the project_inquiries table for Epic Solar Era form submissions.
-- Row Level Security allows public visitors to INSERT new inquiries only;
-- reading, updating, and deleting inquiries stay private inside your
-- Supabase Dashboard (service_role bypasses RLS automatically).

create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique check (char_length(reference_id) between 5 and 32),
  full_name text not null check (char_length(full_name) between 2 and 160),
  company text check (company is null or char_length(company) <= 200),
  email text not null check (char_length(email) between 5 and 254 and position('@' in email) > 1),
  phone text check (phone is null or char_length(phone) <= 50),
  location text check (location is null or char_length(location) <= 240),
  project_type text not null check (char_length(project_type) between 2 and 120),
  required_service text not null check (char_length(required_service) between 2 and 160),
  project_details text not null check (char_length(project_details) between 6 and 5000),
  attached_files jsonb not null default '[]'::jsonb check (jsonb_typeof(attached_files) = 'array'),
  status text not null default 'new' check (status in ('new', 'reviewing', 'quoted', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists project_inquiries_created_at_idx
  on public.project_inquiries (created_at desc);

alter table public.project_inquiries enable row level security;

-- Drop any legacy broad policies if re-running this script.
drop policy if exists "Allow public inquiry submissions" on public.project_inquiries;
drop policy if exists "Block anonymous reads" on public.project_inquiries;
drop policy if exists "Authenticated users can update inquiries" on public.project_inquiries;

-- Public website visitors may only submit new inquiries with status = 'new'.
-- No SELECT, UPDATE, or DELETE policies are granted to anon or authenticated,
-- preventing visitors or regular signed-in users from reading other inquiries.
create policy "Allow public inquiry submissions"
  on public.project_inquiries
  for insert
  to anon, authenticated
  with check (status = 'new');
