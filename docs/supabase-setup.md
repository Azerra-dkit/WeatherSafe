# Supabase development setup

WeatherSafe uses one shared **development** Supabase project. Database changes are kept as migration files in `supabase/migrations`, so everyone builds the same database.

## What is in the database

| Table | Purpose | Access |
| --- | --- | --- |
| `profiles` | One row per user, created automatically on sign-up | A user can view and update only their own profile |
| `saved_locations` | Weather locations a user saves (Saved tab) | A user can view, add, change and delete only their own rows |

Row Level Security (RLS) is enabled on every table. Signed-out users cannot read anything.

## First-time setup (one person, once)

1. Create a project at <https://supabase.com/dashboard> named `weathersafe-dev` (Region: West EU / Ireland). Save the database password somewhere safe, not in the repo.
2. Invite the team: **Organization settings > Team**.
3. From the repository root, link the project and push the migrations:

   ```powershell
   npx supabase init        # creates supabase/config.toml (answer No to the VS Code questions)
   npx supabase login
   npx supabase link --project-ref <project-ref>
   npx supabase db push
   ```

   `<project-ref>` is the ID in the dashboard URL: `supabase.com/dashboard/project/<project-ref>`.
4. Create two test accounts: **Authentication > Users > Add user > Create new user**, tick **Auto Confirm User**.
   - `test-a@weathersafe.dev`
   - `test-b@weathersafe.dev`

   Share their passwords privately with the team (not in GitHub).
5. Check access controls: open **SQL Editor**, paste `supabase/tests/rls_check.sql` and run it. Every result should match its "expect" value.

## Everyone on the team

1. Install the client packages (from `mobile/`):

   ```powershell
   npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill
   ```

2. Copy the environment template and fill in the two Supabase values from **Project Settings > API**:

   ```powershell
   Copy-Item .env.example .env
   ```

   Use the **anon / publishable** key only. The `service_role` key must never be put in the app or committed.
3. Restart Expo with `npx expo start --clear`.
4. Import the client where needed:

   ```ts
   import { supabase } from "@/services/supabase";
   ```

## Changing the database

Never change tables by hand in the dashboard. Instead:

```powershell
npx supabase migration new <short_description>
# write the SQL in the new file, including RLS policies for any new table
npx supabase db push
```

Commit the migration file in a pull request. Every new table must have `enable row level security` and own-rows-only policies.
