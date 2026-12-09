# Backend plan: Google sign in, user data, payments

The site is static today. Everything a user does is saved in their own browser.
It is built so the backend can be added **without touching the design or the pages**:
all user data already goes through one file, `js/backend.js`.

## What is already in place

| Area | Where | Today | Later |
|---|---|---|---|
| Sign in | `BTB.auth` in `js/backend.js` | Name form, saved in browser | Google sign in |
| Owned courses | `BTB.access.owned()` | Demo list in `js/config.js` | `purchases` table |
| Watched videos | `BTB.progress` | Browser | `lesson_progress` table |
| Notes | `BTB.notes` | Browser | `notes` table |
| AI tools | `BTB.ai` | Example answers | `/api/ai` function |
| Waitlist | `BTB.waitlist` | Netlify Forms | Netlify Forms or `waitlist` table |
| Videos | `video` field in `js/content.js` | Empty | Video links |

`js/config.js` → `demo: true` keeps the demo behaviour. Set it to `false` once the backend is live.

## Recommended stack

- **Supabase** (free tier is enough to start): Google sign in + Postgres database with row level security.
- **Bunny Stream** for videos (see `VIDEOS.md`).
- **Stripe** for payments (works in the UAE, AED supported).
- **Netlify Functions** (or Vercel functions) for the two server pieces: the Stripe webhook and the AI endpoint.

## Steps

### 1. Database
1. Create a Supabase project.
2. SQL editor → paste and run `docs/schema.sql`.

### 2. Google sign in
1. Google Cloud Console → OAuth client (Web). Authorised redirect URI: the one Supabase shows under Auth → Providers → Google.
2. Supabase → Auth → Providers → Google → paste client id and secret.
3. Supabase → Auth → URL configuration → Site URL `https://www.arafinartistry.com`.
4. Add the Supabase script to `index.html` before `js/backend.js`:
   `<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>`
5. In `js/backend.js`:
   - create the client with the project URL and the **anon** key (safe in the browser, RLS protects data);
   - `auth.google()` → `supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/#learn" } })`;
   - on page load, if there is a session: load `profiles`, `purchases`, `lesson_progress`, `notes` into `cache`, then re-render;
   - `persist()` / `progress.set` / `notes.add` / `notes.remove` → upsert or delete the matching row.

Mapping from the cache to tables:

- `cache.user` → `profiles` row (`first_name`, `last_name`, `email`, `avatar_url`)
- `cache.watched[courseId] = [i, ...]` → rows in `lesson_progress` with `watched = true`
- `cache.notes["courseId:i"] = [{ t, at }]` → rows in `notes` (`body` = t, `at_label` = at). Keep the row `id` on each note so delete can target it.
- `access.owned()` → `course_id` of rows in `purchases` that have not expired

### 3. Payments
1. Stripe → one Product per course (Blueprint AED 1,999, Self Makeup AED 499, Pro + Toolkit AED 299/month).
2. "Get the Blueprint" buttons → Stripe Checkout (Payment Links are the fastest start; pass the user's email).
3. Netlify Function `stripe-webhook` → on `checkout.session.completed` insert into `purchases` with the Supabase **service role** key (server only, never in the browser).

### 4. AI tools on the live site
1. Netlify Function `/api/ai` that receives `{ prompt, images }` and calls the Claude API with a server side key, returning JSON.
2. `js/config.js` → `aiEndpoint: "/api/ai"`.
3. Add a simple rate limit (per IP or per signed in user) so the key can't be abused.

### 5. Turn off demo mode
`js/config.js` → `demo: false`. New users then start with zero progress and only see what they paid for.

## Data you will have per user
Name, email, photo (from Google), courses owned and when, each video watched and where they stopped, every note with its time in the video, BRUSH quiz scores, sign up date.
