-- Caribbean Juice Bar homepage content setup
-- Run in Supabase Dashboard > SQL Editor > New query.

create extension if not exists pgcrypto;

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  content_key text not null,
  content_value text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep one row per homepage setting so saves update a single value.
delete from public.site_content a
using public.site_content b
where a.content_key = b.content_key
  and a.ctid > b.ctid;

create unique index if not exists site_content_content_key_unique_idx
  on public.site_content (content_key);

alter table public.site_content enable row level security;

-- Homepage content is read on the server using the service-role key.
-- Admin writes also go through the authenticated server API.
revoke all on public.site_content from anon, authenticated;
grant all on public.site_content to service_role;

-- Seed all editable homepage fields. Existing values are preserved.
insert into public.site_content (content_key, content_value)
select v.content_key, v.content_value
from (values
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
) as v(content_key, content_value)
where not exists (
  select 1 from public.site_content existing
  where existing.content_key = v.content_key
);

