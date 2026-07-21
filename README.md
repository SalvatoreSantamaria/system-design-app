# System Design Learning App

Practice system design with an interactive React Flow whiteboard, interviewer-style follow-up questions, and cross-device session sync via Supabase.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

3. In Supabase → Authentication → URL Configuration, add redirect URLs:

- `http://localhost:3000/auth/callback`
- Your production URL + `/auth/callback` when deploying

4. Run the SQL in `db/schema.sql` and seed with `db/seed.sql` (see `db/README.md`).

   If you see **"permission denied for table prompts"** after login, also run `db/fix-permissions.sql` in the Supabase SQL Editor.

5. Start the dev server:

```bash
npm run dev
```

## App routes

| Route | Description |
|-------|-------------|
| `/` | Home with progress stats |
| `/login` | Magic-link sign in |
| `/prompts` | Browse system design prompts |
| `/prompt/[id]` | Whiteboard + interview practice |
| `/practice` | Resume past sessions |

## Stack

- Next.js (App Router)
- Tailwind CSS
- React Flow
- Supabase (auth + Postgres)
