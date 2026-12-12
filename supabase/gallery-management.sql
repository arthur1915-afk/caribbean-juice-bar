-- Caribbean Juice Bar: make the existing gallery manageable from Admin.
-- Run once in Supabase Dashboard > SQL Editor before using the new Gallery editor.
alter table public.gallery_items
  add column if not exists category text not null default 'place',
  add column if not exists image_position text not null default '50% 50%';

update public.gallery_items
set category = 'place'
where category is null or btrim(category) = '';

update public.gallery_items
set image_position = '50% 50%'
where image_position is null or btrim(image_position) = '';

notify pgrst, 'reload schema';
