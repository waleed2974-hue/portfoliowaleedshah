# Waleed Shah: portfolio

Next.js 16, TypeScript and Tailwind CSS. Needs Node.js 20.9 or newer.
The full brief is in `PROJECT.md`.

## See it on this computer

Double-click `start.bat`, or run `npm install`, `npm run build` and
`npm start`. While editing, `npm run dev` updates the page as you save.

The public pages work with no settings. The dashboard and the contact form need
the accounts below.

## Turn on the dashboard

1. Create a free database at https://neon.com
2. Double-click `setup-dashboard.bat`. It opens `.env.local`. Fill in:
   - `DATABASE_URL`: the **pooled** address from Neon
   - `DATABASE_URL_UNPOOLED`: the **direct** address from Neon
   - `ADMIN_EMAIL`: the email you will sign in with
3. Save, and run `setup-dashboard.bat` again. It prints your password **once**.
4. Run `start.bat`, open http://localhost:3000/admin, sign in and set up
   two-step login with an authenticator app.
5. To upload images, create a **public** Blob store in Vercel (Storage tab) and
   put its token in `BLOB_READ_WRITE_TOKEN`.

Lost your phone or password? Run `setup-dashboard.bat` again.

## Turn on the contact form

Until Turnstile is set, the contact page shows your email address instead.

| Service | Settings |
|---|---|
| Cloudflare Turnstile | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| Upstash Redis | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |
| Resend | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` |

All three are needed. Never share or commit `.env.local`.

## Put it online

Follow section 10 of `PROJECT.md`. Before you do:

- Search for `TODO(waleed)` in `src` and settle each one.
- Publish at least three finished projects in the dashboard.
- Set `NEXT_PUBLIC_SITE_URL` and `BETTER_AUTH_URL` to the real address.
- Use a new `BETTER_AUTH_SECRET` for the live site.
- Optional: create a Sentry project and set `NEXT_PUBLIC_SENTRY_DSN`.
- In GitHub, turn on Dependabot alerts, secret scanning and CodeQL under
  Settings, Code security.

A Vercel build without `DATABASE_URL` stops on purpose, so the site cannot go
live empty by mistake.

## Check it

```bash
npm run lint
npm run build
npx playwright install chromium
npx playwright test
```

Start the site before the last command.

## Where things are

- Name, links, bio and skills: `src/content/site.ts`
- Colours and type: `src/app/globals.css`
- Security headers: `next.config.ts`, and `src/proxy.ts` for the dashboard
- Back up the database every month with `pg_dump`
