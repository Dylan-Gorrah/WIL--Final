# TutorLink — Supabase Setup Guide

A plain-English, click-by-click guide for getting the database set up in Supabase. You only need to do this once. After this, the app is fully live and persistent.

---

## Before you start

You'll need:
- A free Supabase account at [supabase.com](https://supabase.com)
- The TutorLink project open in your code editor
- About 20 minutes

---

## Step 1 — Create a new Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **New project**
3. Give it a name like `tutorlink`
4. Set a strong database password and save it somewhere — you'll need it if you ever connect a database tool directly
5. Choose the region closest to South Africa (usually **South Africa** or **Europe West**)
6. Click **Create new project** and wait about 60 seconds for it to spin up

---

## Step 2 — Run the database schema

This creates all the tables.

1. In your project, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open `database/schema.sql` from this project in your code editor
4. Copy the entire contents and paste it into the SQL editor
5. Click **Run** (the green button, or press Ctrl+Enter)
6. You should see "Success. No rows returned." — that means it worked

---

## Step 3 — Set up Row Level Security

This makes sure users only see their own data.

1. Still in **SQL Editor**, click **New query** again
2. Open `database/rls-policies.sql` from this project
3. Copy the entire contents and paste it in
4. Click **Run**
5. Again you should see "Success. No rows returned."

---

## Step 4 — Add the starting data

This gives the system a working set of settings and response templates.

1. Click **New query** one more time
2. Open `database/seed.sql` from this project
3. Copy and paste it in
4. Click **Run**

---

## Step 5 — Create storage buckets

The app needs two private buckets for PDF uploads — one for academic statements and one for attendance registers.

The easiest way is through the Supabase dashboard:

1. In the left sidebar, click **Storage**
2. Click **New bucket**
3. Name it `academic-statements`
4. Make sure **Public bucket** is **OFF** (it should be off by default)
5. Click **Create bucket**
6. Click **New bucket** again
7. Name it `attendance-registers`
8. Make sure **Public bucket** is **OFF**
9. Click **Create bucket**

> Alternatively, you can run `database/storage-buckets.sql` in the SQL editor to create the buckets and their policies in one go. Either approach works.

---

## Step 6 — Set up Authentication

Tell Supabase how users are allowed to sign in.

1. In the left sidebar, click **Authentication**
2. Click **Providers**
3. Make sure **Email** is enabled (it should be on by default)
4. Under **Email**, you can turn off **Confirm email** for now if you want users to be able to sign in immediately without verifying their email — this is useful for a demo or testing environment
5. Click **Save**

---

## Step 7 — Get your API keys

1. In the left sidebar, click **Project Settings** (the gear icon at the bottom)
2. Click **API**
3. You'll see two things you need:
   - **Project URL** — looks like `https://abcdefghij.supabase.co`
   - **anon public key** — a long string starting with `eyJ...`

---

## Step 8 — Connect the app

1. In your project folder, copy `.env.example` and rename the copy to `.env`
2. Open `.env` and fill in your values:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Open `src/lib/supabase.js`
4. You'll see the Supabase client setup is commented out — uncomment those lines and delete or comment out the stub line at the bottom. It should end up looking like this:

```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

5. Save the file and restart your dev server (`npm run dev`)

---

## Step 9 — Create the admin user

The admin account needs to be created in Supabase Auth, then linked to the profiles table with the admin role.

1. In Supabase, go to **Authentication → Users**
2. Click **Add user → Create new user**
3. Enter the admin email (e.g. `admin@rosebank.ac.za`) and a strong password
4. Click **Create user**
5. Copy the UUID shown next to the new user
6. Go to **SQL Editor → New query** and run this, replacing the UUID and details with your own:

```sql
insert into public.profiles (id, name, email, role)
values (
  'paste-the-uuid-here',
  'Admin',
  'admin@rosebank.ac.za',
  'admin'
);
```

7. Click **Run**

The admin can now log in at `/admin`.

---

## Step 10 — Swap the service stubs

Each file in `src/lib/` has comments showing the exact Supabase call that replaces the demo data. Once the database is set up, go through each file and swap the demo implementations for the real Supabase calls. The function signatures stay the same — only the internals change. Your components won't need to be touched.

The files to update are:
- `src/lib/auth.js`
- `src/lib/services/applications.js` *(planned for future phase)*
- `src/lib/services/tutors.js` *(planned for future phase)*
- `src/lib/services/sessions.js` *(planned for future phase)*
- `src/lib/services/files.js` *(planned for future phase)*
- `src/lib/services/settings.js` *(planned for future phase)*

---

## Troubleshooting

**"relation does not exist" error when running SQL**
You're probably running the files out of order. Run schema.sql first, then rls-policies.sql, then seed.sql.

**Users can sign in but see no data**
The RLS policies are working correctly. You need to insert a row into `profiles` for that user with the right role. Check Step 9 for how to do this manually.

**File uploads fail**
Make sure the storage buckets were created and are set to private (not public). Also make sure the storage policies from `storage-buckets.sql` were applied.

**Environment variables not loading**
Make sure your file is named `.env` (not `.env.example`) and that you restarted the dev server after editing it.
