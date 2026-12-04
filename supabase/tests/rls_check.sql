-- Row Level Security check.
-- Run in the Supabase SQL Editor after creating the two test accounts.
-- Replace the two emails below with your test accounts.
-- Everything runs inside a transaction and is rolled back, so no data is kept.

begin;

-- Act as User A and save a location.
select set_config('request.jwt.claims',
    json_build_object('sub', (select id from auth.users where email = 'test-a@weathersafe.dev'), 'role', 'authenticated')::text,
    true);
set local role authenticated;

insert into public.saved_locations (name, latitude, longitude)
values ('Dundalk', 54.0, -6.4);

select 'User A sees own locations (expect 1)' as check, count(*) from public.saved_locations;

-- Switch to User B.
reset role;
select set_config('request.jwt.claims',
    json_build_object('sub', (select id from auth.users where email = 'test-b@weathersafe.dev'), 'role', 'authenticated')::text,
    true);
set local role authenticated;

select 'User B sees User A locations (expect 0)' as check, count(*) from public.saved_locations;
select 'User B sees profiles (expect 1, own only)' as check, count(*) from public.profiles;

-- Signed-out (anon) users should see nothing.
reset role;
set local role anon;
select 'Anonymous sees locations (expect 0)' as check, count(*) from public.saved_locations;

rollback;
