-- Caribbean Juice Bar: homepage content + image publishing repair
-- Run once in Supabase Dashboard > SQL Editor.
-- Safe to re-run. Existing homepage text and image URLs are preserved.

create extension if not exists pgcrypto;

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  content_key text not null,
  content_value text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Bring older versions of the table up to the expected schema.
alter table public.site_content
  add column if not exists content_key text,
  add column if not exists content_value text not null default '',
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

-- Remove duplicate keys before enforcing one row per setting.
delete from public.site_content
where ctid in (
  select row_ctid
  from (
    select ctid as row_ctid,
           row_number() over (
             partition by content_key
             order by updated_at desc nulls last, created_at desc nulls last, ctid desc
           ) as row_number
    from public.site_content
  ) ranked
  where row_number > 1
);

create unique index if not exists site_content_content_key_unique_idx
  on public.site_content (content_key);

alter table public.site_content enable row level security;

-- The website's server API uses the service-role key for content reads/writes.
revoke all on public.site_content from anon, authenticated;
grant all on public.site_content to service_role;

-- Ensure the existing media bucket serves uploaded homepage images publicly.
-- This does not delete or replace any files already stored in the bucket.
insert into storage.buckets (id, name, public)
values ('caribbean-media', 'caribbean-media', true)
on conflict (id) do update set public = true;

-- Public pages need permission to read image objects from this bucket.
drop policy if exists "Public can view Caribbean media" on storage.objects;
create policy "Public can view Caribbean media"
on storage.objects
for select
to public
using (bucket_id = 'caribbean-media');

-- Seed missing homepage settings only. Existing saved values are never overwritten.
insert into public.site_content (content_key, content_value)
values
  ('story_lead', 'A little island spirit, poured fresh in Puteri Harbour.'),
  ('story_intro', 'At Caribbean Juice Bar, we bring vibrant flavours and colour to your day. We use locally sourced produce whenever possible, choosing fresh ingredients that capture the bright, feel-good spirit of the islands.'),
  ('story_image_main', 'https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_900,h_900,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg'),
  ('story_image_detail', 'https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_750,h_900,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg'),
  ('community_title', 'Island Community'),
  ('community_text', 'More than a place to grab a drink, we''re a relaxed meeting point where locals and visitors can come together, share a moment and savour a taste of the tropics.'),
  ('sustainability_title', 'Sustainable Practices'),
  ('sustainability_text', 'We aim to make thoughtful choices, from eco-conscious packaging to supporting local producers whenever we can. Better habits make a difference.'),
  ('quality_title', 'Pure Integrity'),
  ('quality_text', 'We believe in keeping things honest. Every ingredient is chosen with care, so the natural flavour of what goes into your glass can shine through.'),
  ('serving_intro', 'From vibrant vegan juices and creamy smoothies to wellness shots, smoothie bowls and delicious vegan snacks, there''s something for a quick pick-me-up, a light meal or a little treat.'),
  ('serving_image_juices', 'https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg'),
  ('serving_image_bowls', 'https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg'),
  ('serving_coldpress_title', 'Cold-pressed, made in-house'),
  ('serving_coldpress_text', 'Our own juices, freshly prepared in daily batches.'),
  ('serving_sugar_title', 'No added sugar'),
  ('serving_sugar_text', 'Fresh flavour without adding sugar to our juices.'),
  ('serving_ice_title', 'No ice fillers'),
  ('serving_ice_text', 'Our smoothies and bowls are made without ice fillers.')
on conflict (content_key) do nothing;

-- Verification: this should return 19 rows after setup.
select content_key, length(content_value) as value_length, updated_at
from public.site_content
order by content_key;
