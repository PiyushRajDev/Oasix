# OASIX

OASIX is planned as an AI marketing operator: it finds Instagram Reels trends that suit a brand's market and acts on them, starting with fashion brands in India.

**This repository is the product site at [oasix.in](https://oasix.in)**, not the operator itself, which is still being built.

## What's here

- A scroll-driven walkthrough of the idea, built with React, Vite and GSAP. The numbers and campaigns in it are illustrations, not customer results.
- A waitlist form with validation, saved to Supabase.
- Anonymous usage events, also in Supabase. No email addresses or names are sent with them, and there is no tracking cookie.

## Run it

```bash
npm install
cp .env.example .env    # add your Supabase URL and anon key
npm run dev
```

Without those settings the site runs, but the form reports that sign-ups are unavailable.

`npm test` covers email validation. CI runs lint, tests and a build on every pull request.

## Supabase

The browser writes straight to two tables, `waitlist` and `events`, with the public anon key. That key is visible to every visitor, so row level security has to protect the data. Allow `INSERT` for the `anon` role and nothing else:

```sql
alter table waitlist enable row level security;
alter table events enable row level security;

create policy "anyone can join" on waitlist for insert to anon with check (true);
create policy "anyone can log events" on events for insert to anon with check (true);
```

## Known limits

- The submission limit runs in the browser, so it does not stop a script.
- The anon key was committed in early history. It is public by design, but check that the policies above are in place.
