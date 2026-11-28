-- Run this in your Supabase Dashboard -> SQL Editor -> New Query

-- 1. Notices table
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date_label text not null,
  category text not null check (category in ('Admission', 'Academic', 'Holiday', 'Event')),
  summary text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.notices enable row level security;

drop policy if exists "Public can read active notices" on public.notices;
create policy "Public can read active notices"
  on public.notices for select
  using (is_active = true);

drop policy if exists "Authenticated can manage notices" on public.notices;
create policy "Authenticated can manage notices"
  on public.notices for all
  to authenticated
  using (true)
  with check (true);

-- 2. Gallery photos table
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  category text not null default 'Campus',
  image_url text not null,
  storage_path text not null,
  created_at timestamptz not null default now()
);

alter table public.gallery_photos enable row level security;

drop policy if exists "Public can read gallery photos" on public.gallery_photos;
create policy "Public can read gallery photos"
  on public.gallery_photos for select
  using (true);

drop policy if exists "Authenticated can manage gallery photos" on public.gallery_photos;
create policy "Authenticated can manage gallery photos"
  on public.gallery_photos for all
  to authenticated
  using (true)
  with check (true);

-- 3. Grant table permissions explicitly (fixes "permission denied for table notices")
grant usage on schema public to anon, authenticated, service_role;
grant select on public.notices to anon;
grant all on public.notices to authenticated, service_role;
grant select on public.gallery_photos to anon;
grant all on public.gallery_photos to authenticated, service_role;

-- 4. Public Storage bucket for Gallery photos
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view gallery files" on storage.objects;
create policy "Public can view gallery files"
  on storage.objects for select
  using (bucket_id = 'gallery');

drop policy if exists "Authenticated can manage gallery files" on storage.objects;
create policy "Authenticated can manage gallery files"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');

-- 5. Seed initial notices (only if table is currently empty)
insert into public.notices (title, date_label, category, summary, is_active)
select * from (values
  ('Admissions Open for Upcoming Academic Session', 'Updated for 2026–27', 'Admission', 'Registration and admission enquiries are open for Nursery to Class VIII. Visit the school office or submit an online enquiry.', true),
  ('Parent-Teacher Meeting (PTM) Schedule', 'Monthly', 'Academic', 'Parents are requested to check the school diary or contact the office for the upcoming PTM date and timings.', true),
  ('Annual Sports & Cultural Week', 'Upcoming', 'Event', 'Details and house-wise participation schedules will be shared with students in morning assembly.', true)
) as v(title, date_label, category, summary, is_active)
where not exists (select 1 from public.notices);

-- 6. Seed recovered campus photos (only if table is currently empty)
insert into public.gallery_photos (caption, category, image_url, storage_path)
select * from (values
  ('Gyan Deep Public School Campus', 'Campus', '/images/school/About.jpg', 'local'),
  ('Empowering Young Minds in Ghallour, Kangra', 'Campus', '/images/school/Slider_1.jpg', 'local'),
  ('Holistic Learning Beyond the Classroom', 'Campus', '/images/school/Slider_2.jpg', 'local'),
  ('Building Discipline, Confidence & Values', 'Campus', '/images/school/Slider_3.jpg', 'local'),
  ('Safe, Peaceful & Inspiring Environment', 'Campus', '/images/school/Slider_4.jpg', 'local'),
  ('Dedicated Faculty & Personalized Attention', 'Campus', '/images/school/Slider_5.jpg', 'local')
) as v(caption, category, image_url, storage_path)
where not exists (select 1 from public.gallery_photos);
