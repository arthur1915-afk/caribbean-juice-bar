-- Caribbean Juice Bar: menu image positioning
-- Run once in Supabase Dashboard > SQL Editor.
alter table public.menu_items
  add column if not exists image_position text not null default '50% 50%';

update public.menu_items
set image_position = '50% 50%'
where image_position is null or btrim(image_position) = '';

notify pgrst, 'reload schema';
