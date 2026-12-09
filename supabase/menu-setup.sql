-- Caribbean Juice Bar menu setup
-- Run this entire file in Supabase Dashboard > SQL Editor > New query.

create extension if not exists pgcrypto;

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null default 'Other',
  description text not null default '',
  price numeric(10,2) not null default 0,
  image_url text,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Existing installations may already have this table without a unique constraint.
-- Remove duplicate exact names first, then enforce uniqueness for the upsert below.
delete from public.menu_items a
using public.menu_items b
where a.name = b.name
  and a.ctid > b.ctid;

create unique index if not exists menu_items_name_unique_idx
  on public.menu_items (name);

alter table public.menu_items enable row level security;

drop policy if exists "Public can read available menu items" on public.menu_items;
create policy "Public can read available menu items"
  on public.menu_items for select
  to anon, authenticated
  using (is_available = true);

grant select on public.menu_items to anon, authenticated;
grant all on public.menu_items to service_role;

insert into public.menu_items
  (name, category, description, price, image_url, is_available, sort_order)
select v.name, v.category, v.description, v.price, v.image_url, v.is_available, v.sort_order
from (values
  ('Natty Coco Bowl', 'Smoothie Bowls', 'Coconut milk, vanilla, salt & banana. Topped with granola, rice puffs, coconut flakes & gula melaka syrup.', 16, '/images/gallery/IMG_7229.jpeg', true, 1),
  ('Purple Paradise Bowl', 'Smoothie Bowls', 'Banana, dragonfruit, pineapple, berries, coconut milk & blue pea powder. Topped with granola, banana, coconut flakes & flaxseeds.', 16, '/images/gallery/IMG_7232.jpeg', true, 2),
  ('Munchies Bowl', 'Smoothie Bowls', 'Banana, coconut milk, cocoa powder & a pinch of salt. Topped with granola, choco chips, rice puff & peanut butter.', 16, '/images/gallery/IMG_7198.jpeg', true, 3),
  ('All Fruits Ripe Bowl', 'Smoothie Bowls', 'Dragonfruit, berries, banana & pineapple. Topped with homemade granola, chia seeds, coconut flakes & rice puffs.', 16, '/images/gallery/IMG_7226.jpeg', true, 4),
  ('Key Lime Pie Bowl', 'Smoothie Bowls', 'Lime, banana, coconut milk, vanilla & salt. Topped with homemade granola, rice puffs & coconut flakes.', 16, '/images/gallery/IMG_7239.jpeg', true, 5),
  ('Acai Bowl', 'Smoothie Bowls', 'Banana, dragonfruit, pineapple, berries & acai. Topped with granola, banana, rice puffs, coconut flakes, berries & flaxseeds.', 16, '/images/gallery/IMG_7231.jpeg', true, 6),
  ('Pandan Bowl', 'Smoothie Bowls', 'Coconut milk, banana & pandan. Topped with homemade granola, banana, coconut flakes, rice puffs & flax seeds.', 16, '/images/gallery/IMG_7242.jpeg', true, 7),
  ('Mini Bowls', 'Mini Appetites', 'A smaller bowl for guests 12 and under.', 10, null, true, 8),
  ('Morning Smoothie', 'Smoothies', 'Banana, mixed berries, coconut milk & oats.', 13, '/images/gallery/IMG_7196.jpeg', true, 9),
  ('Pink Smoothie', 'Smoothies', 'Dragonfruit, mixed berries, pineapple & banana.', 13, '/images/gallery/IMG_7235.jpeg', true, 10),
  ('Green Smoothie', 'Smoothies', 'Pineapple, banana, spinach, wheatgrass & lime.', 13, '/images/gallery/IMG_7230.jpeg', true, 11),
  ('Banana Split', 'Smoothies', 'Banana, cacao, coconut milk & chocolate chips.', 13, 'https://static.wixstatic.com/media/67bd81_ccb04afcfa3742af910bb8456e3ec2e5~mv2.jpeg/v1/fill/w_600%2Ch_600%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/67bd81_ccb04afcfa3742af910bb8456e3ec2e5~mv2.jpeg', true, 12),
  ('Sunday Smoothie', 'Smoothies', 'Banana, mixed berry, coconut milk & peanut butter.', 13, '/images/gallery/IMG_7236.jpeg', true, 13),
  ('Tropicana', 'Smoothies', 'Pineapple, lime, banana & coconut milk.', 13, null, true, 14),
  ('Loaded Papaya', 'Healthy Bites', 'Half papaya stuffed with homemade granola, coconut milk, goji berries, flaxseeds, chia seeds & lemon wedge.', 16, '/images/gallery/IMG_7240.jpeg', true, 15),
  ('Sourdough Spread', 'Healthy Bites', 'Toasted sourdough with homemade vegan pink beetroot hummus & veggie sticks.', 16, 'https://static.wixstatic.com/media/67bd81_c00deb45fcac4d77adf22d5c8f6ab98c~mv2.jpeg/v1/fill/w_517%2Ch_690%2Cal_c%2Clg_1%2Cq_80%2Cenc_avif%2Cquality_auto/67bd81_c00deb45fcac4d77adf22d5c8f6ab98c~mv2.jpeg', true, 16),
  ('Vegan Cake', 'Healthy Bites', 'Ask our team about our current selection of vegan cheesecakes.', 17, 'https://static.wixstatic.com/media/67bd81_2de8db576bdd4c51b2ec5af4b5066bdb~mv2.jpeg/v1/fill/w_529%2Ch_705%2Cal_c%2Clg_1%2Cq_85%2Cenc_avif%2Cquality_auto/67bd81_2de8db576bdd4c51b2ec5af4b5066bdb~mv2.jpeg', true, 17),
  ('Fresh Fruit Bowl', 'Healthy Bites', 'Freshly cut variety of seasonal fruits.', 13, '/images/gallery/IMG_7244.jpeg', true, 18),
  ('Berry Mojito', 'Mocktails', 'Berries, mint, brown sugar & soda.', 13, '/images/gallery/IMG_7248.jpeg', true, 19),
  ('Classic Mojito', 'Mocktails', 'Lime, mint, brown sugar & soda.', 11, '/images/gallery/IMG_7220.jpeg', true, 20),
  ('Watermelon Mojito', 'Mocktails', 'Watermelon, mint & soda.', 13, '/images/gallery/IMG_7238.jpeg', true, 21),
  ('Pina Colada', 'Mocktails', 'Pineapple, coconut milk, brown sugar & ice.', 13, '/images/gallery/IMG_7194.jpeg', true, 22),
  ('Sangria', 'Mocktails', 'Fresh mixed fruit juice on fruit salad & ice.', 16, '/images/gallery/IMG_7192.jpeg', true, 23),
  ('Immunity Boost', 'Fresh Juices', 'Orange, carrot, ginger & lemon.', 13, '/images/gallery/IMG_7205.jpeg', true, 24),
  ('Papaya Punch', 'Fresh Juices', 'Papaya, pineapple & lemon.', 13, null, true, 25),
  ('Detox Me', 'Fresh Juices', 'Apple, mixed berries & lemon.', 13, null, true, 26),
  ('Coa', 'Fresh Juices', 'Carrot, orange & apple.', 13, null, true, 27),
  ('Revitalizer', 'Fresh Juices', 'Apple, carrot, ginger & lime.', 13, '/images/gallery/IMG_7245.jpeg', true, 28),
  ('Sunshine', 'Fresh Juices', 'Watermelon & pineapple.', 13, '/images/gallery/IMG_7207.jpeg', true, 29),
  ('Classic Lemonade', 'Lemonades', 'Lemon juice, brown sugar, soda water & ice.', 10, '/images/gallery/IMG_7248.jpeg', true, 30),
  ('Blueberry Lemonade', 'Lemonades', 'Blueberries, lemon juice, brown sugar, soda water & ice.', 12, null, true, 31),
  ('Dragonfruit Lemonade', 'Lemonades', 'Dragonfruit, lemon juice, brown sugar, soda water & ice.', 12, null, true, 32),
  ('Wellness Shot', 'Wellness Shots', 'Choose from Gut Health, Vitality, Skin Glow or Jamu.', 4, null, true, 33),
  ('3 Wellness Shots', 'Wellness Shots', 'Choose any three wellness shots.', 10, null, true, 34),
  ('Kombucha', 'Kombucha', 'Fermented tea. Flavours include lychee lavender, strawberry watermelon mint, pear osmanthus, dragonfruit pineapple cinnamon, green apple cucumber mint and orange passionfruit chilli.', 14, null, true, 35),
  ('Organic Fair Trade Tea', 'Tea & Coffee', 'Hibiscus, black, chamomile, rooibos or peppermint. With non-dairy milk RM 10.', 7, null, true, 36),
  ('French Press Coffee', 'Tea & Coffee', 'Coarsely ground beans steeped for 4–5 minutes. With non-dairy milk RM 13.', 10, null, true, 37)) as v(name, category, description, price, image_url, is_available, sort_order)
where not exists (
  select 1 from public.menu_items existing where existing.name = v.name
);

create index if not exists menu_items_sort_order_idx on public.menu_items (sort_order);
create index if not exists menu_items_available_idx on public.menu_items (is_available);
