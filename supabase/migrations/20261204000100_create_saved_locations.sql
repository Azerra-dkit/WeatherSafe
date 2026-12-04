-- Saved locations: weather locations a user saves (used by the Saved tab).

create table public.saved_locations (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    name text not null check (char_length(name) between 1 and 100),
    latitude double precision not null check (latitude between -90 and 90),
    longitude double precision not null check (longitude between -180 and 180),
    created_at timestamptz not null default now()
);

create index saved_locations_user_id_idx on public.saved_locations (user_id);

-- Access control: a user can only see and change their own saved locations.
alter table public.saved_locations enable row level security;

create policy "Users can view their own saved locations"
    on public.saved_locations for select
    to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can add their own saved locations"
    on public.saved_locations for insert
    to authenticated
    with check ((select auth.uid()) = user_id);

create policy "Users can update their own saved locations"
    on public.saved_locations for update
    to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Users can delete their own saved locations"
    on public.saved_locations for delete
    to authenticated
    using ((select auth.uid()) = user_id);
