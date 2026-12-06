-- Caribbean Juice Bar community photo/video submissions
-- Run this in the Supabase SQL Editor before enabling the upload form.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community-moments','community-moments',true,41943040,
  array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.community_moments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  instagram text,
  caption text,
  storage_path text not null unique,
  media_type text not null check (media_type in ('image','video')),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  permission_granted boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.community_moments enable row level security;
revoke all on public.community_moments from anon, authenticated;
grant all on public.community_moments to service_role;

-- The upload endpoint uses the server-only service role key. Never expose that key
-- in NEXT_PUBLIC_* variables. Review submissions in Supabase and change status
-- from 'pending' to 'approved' only after checking the content and permission.
