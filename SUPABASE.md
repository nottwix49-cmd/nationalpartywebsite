# Supabase integration

This project includes **optional** Supabase modules for **authentication** and the **`announcements`** table. Your existing HTML/CSS is unchanged; you wire calls from your forms when ready.

## Install (optional, for IDE and version lock)

```bash
npm install
```

The browser loads `@supabase/supabase-js` from **esm.sh** in `supabaseClient.js`, so a build step is **not** required for static hosting.

## 1. Paste keys

Edit **`supabase-config.js`** and set:

- `window.SUPABASE_URL` — Project URL (Supabase Dashboard → **Settings** → **API**).
- `window.SUPABASE_ANON_KEY` — **anon public** key (same page).

Never commit service role keys to the client.

## 2. Create the `announcements` table

In Supabase **SQL Editor**, run:

```sql
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  message text not null default '',
  created_at timestamptz not null default now()
);

-- Helpful index for “newest first” (optional; PostgREST can sort without it)
create index if not exists announcements_created_at_idx
  on public.announcements (created_at desc);
```

### Row Level Security (free tier)

Enable **RLS** on `announcements` and add policies that match your app, for example:

- **Read** published rows for anonymous users (if the homepage should show them without login).
- **Insert** only for authenticated users (or only specific roles).

Example (adjust to your security model):

```sql
alter table public.announcements enable row level security;

-- Example: anyone can read
create policy "announcements_select_all"
  on public.announcements for select
  using (true);

-- Example: only signed-in users can insert (uses auth.uid())
create policy "announcements_insert_authenticated"
  on public.announcements for insert
  with check (auth.role() = 'authenticated');
```

Use the **Authentication** and **Table Editor** docs in Supabase for stricter rules.

## 3. Load scripts on a page

Load **in this order**:

```html
<script src="supabase-config.js"></script>
<script type="module" src="supabaseModule.js"></script>
```

After load, **`window.NPWSupabase`** is available:

| Function | Purpose |
|----------|---------|
| `NPWSupabase.login(email, password)` | Returns `{ data, error }` |
| `NPWSupabase.logout()` | Returns `{ error }` |
| `NPWSupabase.getCurrentUser()` | Returns `User \| null` |
| `NPWSupabase.getAnnouncements()` | Returns `{ data, error }` |
| `NPWSupabase.createAnnouncement(title, message)` | Returns `{ data, error }` |
| `NPWSupabase.supabase` | Raw Supabase client |

## 4. Connect existing login (conceptual)

In **`login.html`**, inside your existing submit handler (after `e.preventDefault()`), you can branch:

```javascript
if (window.NPWSupabase) {
  const { data, error } = await window.NPWSupabase.login(email, password);
  if (error) { /* show error */ return; }
  window.location.href = "admin.html";
  return;
}
// else: existing NPWAuth.tryLogin(...)
```

Keep your current UI; only add the branch when Supabase is configured.

## 5. Connect announcements

Your current editor stores **HTML** in `localStorage`. The Supabase table uses **`message` (text)**. You can store plain text, HTML as text, or JSON—just stay consistent when reading with `getAnnouncements()`.

## Files

| File | Role |
|------|------|
| `supabase-config.js` | Paste URL + anon key |
| `supabaseClient.js` | `createClient` |
| `supabaseAuth.js` | `login`, `logout`, `getCurrentUser` |
| `supabaseAnnouncements.js` | `getAnnouncements`, `createAnnouncement` |
| `supabaseModule.js` | Exposes `window.NPWSupabase` |

## Bundlers (Vite, etc.)

Replace `window.SUPABASE_*` in `supabaseClient.js` with `import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_ANON_KEY`, and import `createClient` from `'@supabase/supabase-js'` instead of the esm.sh URL.
