create table public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  rating int not null default 0 check (rating between 0 and 5),
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);
alter table public.comments enable row level security;
create policy "anyone can read comments" on public.comments for select using (true);
create policy "anyone can post comments" on public.comments for insert with check (true);
-- No update/delete policy: visitors cannot edit or remove comments. Moderate from the Supabase dashboard.
