Seed and schema instructions for Supabase

1) Run SQL schema

- Open Supabase project → SQL Editor → New query
- Copy the contents of `db/schema.sql` and run it. This creates `prompts` and `sessions` tables, policies, and the sample prompt.

If logged-in users get **permission denied for table prompts**, run `db/fix-permissions.sql` in the SQL Editor.

2) Seed prompts using SQL (recommended)

- Open Supabase project → SQL Editor
- Run the SQL in `db/seed.sql`
- This inserts five starter prompts into `public.prompts` without requiring a service role key

3) Optional: use the JS seed script later

- If you still want to use the JS script, create a file `.env.seed` with:

```
NEXT_PUBLIC_SUPABASE_URL=https://xyzcompany.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

- Run:

```bash
node db/seed.js
```
