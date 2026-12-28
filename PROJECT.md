# Waleed Shah: Portfolio Website

Build brief and technical spec for a personal portfolio with a private dashboard for posting projects, hosted on Vercel.
Give this file to a developer or an AI coding agent, and build it in the order in section 11.

| | |
|---|---|
| **Owner** | Syed Waleed Shah, graphic and UI/UX designer, Dubai |
| **Goal** | Get interviews for graphic, digital and UI design roles |
| **Main visitor** | A recruiter or design lead with under a minute, often on a phone |
| **What they should do** | Open one project, then download the CV or get in touch |
| **How it is updated** | Waleed signs in at `/admin` and posts projects himself. No code needed |
| **Content source** | https://www.behance.net/syedwaleed |
| **Written** | 24 December 2026 |

## 1. Rules for whoever builds this

1. Use only the tools marked **Use** in section 3. Ask before adding any other dependency.
2. Never invent clients, results, quotes, awards or numbers. If a fact is missing, write `TODO(waleed): ...` and list it at the end.
3. Label every self-initiated project **Personal concept**.
4. Do not publish Black Bear. Its own caption says it was traced from someone else's post.
5. No lorem ipsum in anything that ships, including inside mockup images.
6. The site must be fully readable with animation off and with JavaScript slow or blocked.
7. Finish and check each phase before starting the next.
8. Every admin page, server action and admin API route starts with a login check on the server. Hiding a button is not security.
9. Read the `AGENTS.md` that Next.js generates. It points to the documentation for the installed version, which overrides older habits.

## 2. Pages

| Route | Purpose | Contents |
|---|---|---|
| `/` | Show the best work fast | Hero, 4 to 6 projects, short about, contact |
| `/work/[slug]` | Prove how he thinks | One case study per project |
| `/about` | Explain the person | Bio, skills, education, CV download |
| `/contact` | Make contact easy | Form, email, WhatsApp, LinkedIn |
| `/privacy` | Tell people what the form does | Data collected, why, how long it is kept |
| `not-found` | Recover | Link back to the work |
| `/admin` and below | Post and manage projects | Private, opened by "Sign in" in the menu. See section 8 |

Not in version 1: blog, visitor accounts, testimonials, client logos, skill percentage bars.

### Projects, in order

| # | Slug | Project | Before it can go live |
|---|---|---|---|
| 1 | `desi-food` | Desi Food: ordering app case study | Rewrite the intro, fix spelling, rename the "Beyonce" persona, add what changed after testing |
| 2 | `luxury-beauty` | Luxury beauty campaign (Élora + Luméra) | Merge both, add social posts and packaging |
| 3 | `trackblaze` | TrackBlaze: fitness app UI | Export 4 key screens large |
| 4 | `arabic-english-social` | Arabic + English fashion campaign | Extend to 6 posts, have a native speaker check the Arabic |
| 5 | `wood-pecko` | Wood Pecko: brand identity | Replace placeholder copy, show how the logo is built |
| 6 | `dubai-property-launch` | Property launch with motion | New work: billboard, brochure, posts, 10-second ad |
| 7 | `franklin` | Franklin: travel dashboard UI | Fix the wording on the orange card |

`luxury-beauty`, `trackblaze` and `franklin` are live from `src/content/projects.ts`. A dashboard project with the same slug replaces the one there.

Launch as soon as **three** are ready. Three finished projects beat six unfinished ones. Leave the others as drafts in the dashboard.

### Case study structure

1. Title, one-sentence summary, role, year, tools, and "Personal concept" or client name
2. Large final image
3. The problem, in 2 or 3 sentences
4. The key decision and why it was made
5. Process: only the sketches, wireframes or versions that explain that decision
6. Final work, large enough to read on a phone
7. What happened, or for a concept, what he would test next
8. Next project

## 3. Technology decisions

The original wish list had about 60 tools. Many do the same job, and loading them together would make the site slow and hard to maintain. Each one has a decision below.

### Use in version 1

| Job | Tool | Note |
|---|---|---|
| Framework | Next.js 16 (App Router), React, TypeScript | Needs Node.js 20.9 or newer. Use the versions `create-next-app` installs |
| Styling | Tailwind CSS | Design tokens in `globals.css` |
| Scroll and text animation | GSAP with ScrollTrigger and SplitText | Free, including for commercial use |
| Component animation | Motion (formerly Framer Motion) | Menu, hover and small transitions only |
| Smooth scroll | Lenis | Desktop pointer devices only |
| Components | shadcn/ui on Radix UI | Copy in only what is used: button, input, textarea, label, dialog, select |
| Icons | Lucide | One icon set |
| Fonts | Google Fonts through `next/font` | Downloaded at build time, served from the site itself |
| Images | Next.js Image Optimization | |
| Form validation | Zod | On the server |
| Spam check | Cloudflare Turnstile | |
| Rate limit | Upstash Redis | |
| Database | Neon (PostgreSQL) | Free plan sleeps after 5 idle minutes and wakes on the next request |
| Database code | Drizzle ORM, `pg` | Typed queries and versioned migrations |
| Admin login | Better Auth | Password plus authenticator app. Public sign-up is off |
| Image storage | **Vercel Blob** (added, not on the list) | Uploaded images need a home outside the code |
| QR code for login setup | `qrcode` (added) | Drawn in the browser, so the secret goes nowhere |
| Email delivery | **Resend** (added, not on the list) | Nothing on the list sends the form to an inbox. Free plan: 100 emails a day |
| Error tracking | Sentry | Add in phase 6 |
| Analytics and Web Vitals | Vercel Analytics, Vercel Speed Insights | |
| Checks | axe-core with Playwright, PageSpeed Insights | |
| Code and security alerts | GitHub, Dependabot, secret scanning, CodeQL | Some features depend on whether the repository is public |
| Hosting | Vercel | See the plan warning in section 10 |
| Domain | Cloudflare DNS | Set records to **DNS only** |

### Use later, only for a clear reason

| Tool | When it earns its place |
|---|---|
| Three.js + React Three Fiber + Drei | One 3D piece on a separate `/lab` page, loaded on demand |
| Rive | One interactive character or logo |
| Lottie | Playing an animation exported from After Effects |
| Haikei, Hero Patterns | Design-time tools for making an SVG, never a dependency |
| Magic UI, Aceternity UI, React Bits | Copy one component at a time, and restyle it so it does not look like a template |

### Leave out

| Tool | Why |
|---|---|
| React Spring, Anime.js, Theatre.js | GSAP and Motion already cover this |
| PixiJS, OGL, Vanta.js, tsParticles | More graphics engines, mostly for decorative backgrounds that compete with the work |
| DaisyUI | A second component system next to shadcn/ui |
| Iconify, Phosphor Icons | Lucide is enough |
| Bunny Fonts | `next/font` already avoids calls to Google from the visitor's browser |
| Supabase | Good all-in-one, but its free projects are paused after about a week with little activity |
| Firebase, MongoDB Atlas, Turso | One database is enough, and Neon is it |
| Prisma ORM | Does the same job as Drizzle |
| Clerk | Built for apps with many users. This site has one, and Better Auth keeps that account in your own database |
| Helmet | Made for Express. The same headers are set in `next.config.ts` |

**OWASP** is a set of security guidance, not a package. Sections 8 and 9 apply it.

## 4. Design direction

**Idea: reads both ways.** Waleed designs layouts in Latin and Arabic scripts, which few portfolios show. The hero sets his name in both, and the composition mirrors from left-to-right to right-to-left. This is the one big moment. Everything after it is calm, so the projects stand out.

- Hero: "Waleed Shah" and "وليد شاه" at display size. `TODO(waleed): confirm the Arabic spelling`
- On load, the two names slide past each other once and settle. It takes under 1.2 seconds and never blocks scrolling.
- A small button, "Flip", mirrors the hero again on demand.
- Below: "Graphic and UI designer in Dubai", then the first project visible without scrolling.
- Do not claim Arabic fluency. Say "Arabic and English layouts" unless Waleed confirms he speaks it.

### Colour

Taken from his own work: burgundy from Élora, blue from Cold Horizon.

| Token | Value | Use |
|---|---|---|
| `paper` | `#F3F5F8` | Page background |
| `ink` | `#22121B` | Text |
| `wine` | `#7A1F3D` | Links, buttons, the hero |
| `sky` | `#9AD4F0` | One accent, on dark or as a fill. Never for text on `paper` |
| `muted` | `#5E5560` | Secondary text |
| `line` | `#D5D9E0` | Rules and borders |

### Type

- **Display:** Alexandria, weights 500 to 700. It covers Latin and Arabic, so both names match.
- **Text:** IBM Plex Sans, weights 400 and 600.
- Body text 17 to 18 px, line height 1.6, at most 68 characters per line.
- Headings in sentence case. No small uppercase labels above every section.

### Layout

- 12 columns on desktop, 4 on mobile, 20 px side margin on mobile.
- Projects sit in a grid of three columns. The first is four times the size, so six fill the square. Covers are cropped to 4:3 there and shown whole in the case study.
- Corners: 0 px on artwork, 8 px on form controls and buttons.
- Very large headings, flat blocks of colour (`sheet`), and a project grid. No glass and no photo slider (removed 28 December 2026 at Waleed's request).
- Light and dark modes. The first visit follows the device, then the choice is remembered. The dashboard is always light.
- Avoid: gradient text, glass panels, glowing blobs, particle backgrounds, custom cursors, loading screens.

### Motion rules

| Where | What | Limit |
|---|---|---|
| Hero | The mirror movement | Once per visit |
| Hero | The sun sets behind the skyline as you scroll | Off with reduced motion |
| Project images | Short reveal on scroll | 0.6 s, once |
| Links and buttons | Colour or underline change | 0.2 s |
| Anywhere else | Nothing | |

With `prefers-reduced-motion`, show the final state at once and turn Lenis off. Animate only `transform` and `opacity`.

## 5. Folder structure

```text
src/
  app/
    layout.tsx  page.tsx  globals.css  not-found.tsx
    sitemap.ts  robots.ts  opengraph-image.tsx
    about/page.tsx
    contact/page.tsx
    contact/actions.ts
    privacy/page.tsx
    work/[slug]/page.tsx
    admin/
      page.tsx             project list
      actions.ts           save, publish, reorder, delete
      login/               sign-in page and form
      security/            two-step login setup
      projects/[id]/page.tsx           editor ("new" for a new one)
      projects/[id]/preview/page.tsx   draft preview
    api/
      auth/[...all]/route.ts
      admin/upload/route.ts
  components/
    hero.tsx  project-feature.tsx  contact-form.tsx
    smooth-scroll.tsx  site-header.tsx  site-footer.tsx
    image-upload.tsx  project-editor.tsx
    ui/                  shadcn components
  content/
    site.ts              name, links, headline
  db/
    index.ts  schema.ts  auth-schema.ts
  lib/
    auth.ts  auth-client.ts  require-admin.ts
    projects.ts  project-schema.ts  contact-schema.ts
  proxy.ts
public/
  waleed-shah-cv.pdf
scripts/
  admin.ts               creates or resets the admin account
drizzle/                 generated migrations, commit these
tests/
  site.spec.ts
drizzle.config.ts
next.config.ts
.env.example
```

## 6. Setup

```bash
npx create-next-app@latest waleed-portfolio --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd waleed-portfolio
npm install gsap @gsap/react motion lenis lucide-react zod resend @upstash/ratelimit @upstash/redis @marsidev/react-turnstile @vercel/analytics @vercel/speed-insights
npm install better-auth drizzle-orm pg @vercel/functions @vercel/blob qrcode server-only
npm install -D @playwright/test @axe-core/playwright drizzle-kit tsx @types/pg @types/qrcode
npx shadcn@latest init
npx shadcn@latest add button input textarea label dialog select
```

Commit `package-lock.json`. Sentry is added in phase 6 with `npx @sentry/wizard@latest -i nextjs`.

### Environment variables

Put this in `.env.example`, real values in `.env.local`, and the same names in Vercel. Never commit `.env.local`.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Database: pooled address for the site, direct address for migrations
DATABASE_URL=
DATABASE_URL_UNPOOLED=

# Admin login. Make the secret with: openssl rand -base64 32
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
ADMIN_EMAIL=

# Image uploads
BLOB_READ_WRITE_TOKEN=

# Contact form
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RESEND_API_KEY=
CONTACT_FROM_EMAIL="Portfolio <hello@your-domain.com>"
CONTACT_TO_EMAIL=
```

`create-next-app` ignores every `.env*` file, so add `!.env.example` to `.gitignore`.

Anything starting with `NEXT_PUBLIC_` is visible to every visitor. Never put a secret there.

### Database and admin commands

Add these to `scripts` in `package.json`:

```json
"db:generate": "drizzle-kit generate",
"db:migrate": "node --env-file=.env.local node_modules/drizzle-kit/bin.cjs migrate",
"admin": "tsx --env-file=.env.local scripts/admin.ts"
```

First run, in this order:

```bash
# 1. Create an empty file at src/db/auth-schema.ts, then fill it:
npx auth@latest generate --config src/lib/auth.ts --output src/db/auth-schema.ts -y
# 2. Create and apply the tables
npm run db:generate
npm run db:migrate
# 3. Create the admin account and print its password once
npm run admin
```

## 7. Key code: public site

These files are the starting point. Pages and visual components are built from sections 2 and 4.

**`src/content/site.ts`**

```ts
export const site = {
  name: "Waleed Shah",
  nameArabic: "وليد شاه", // TODO(waleed): confirm spelling
  role: "Graphic and UI designer in Dubai",
  description:
    "Campaigns, brand identity and app design, with Arabic and English layouts.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "syedwaleed.1990@outlook.com",
  behance: "https://www.behance.net/syedwaleed",
  linkedin: "", // TODO(waleed): the link on Behance is broken, add the real one
  cv: "/waleed-shah-cv.pdf",
} as const;
```

**`src/lib/projects.ts`**

```ts
import "server-only";
import { and, asc, eq, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";

/** Public pages use only these two, so a draft can never leak. */
export function getPublishedProjects() {
  return db
    .select()
    .from(projects)
    .where(isNotNull(projects.publishedAt))
    .orderBy(asc(projects.position));
}

export async function getPublishedProject(slug: string) {
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), isNotNull(projects.publishedAt)));
  return project;
}
```

**`src/app/work/[slug]/page.tsx`**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPublishedProject, getPublishedProjects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPublishedProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getPublishedProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getPublishedProject((await params).slug);
  if (!project) notFound();

  const cover = project.images.find((image) => image.section === "cover");

  return (
    <main>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      <p>
        {project.kind}, {project.year}. {project.role}.
      </p>
      {cover && (
        <Image
          src={cover.url}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="100vw"
          preload
        />
      )}
      <h2>The problem</h2>
      <p>{project.problem}</p>
      <h2>The key decision</h2>
      <p>{project.decision}</p>
      {/* process, final work, outcome, next project */}
    </main>
  );
}
```

These pages are built once and served as static files. Publishing in the dashboard refreshes them, so visitors do not wait for the database.

**`src/components/smooth-scroll.tsx`**

```tsx
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
      () => {
        const lenis = new Lenis({ anchors: true });
        const tick = (time: number) => lenis.raf(time * 1000);

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );

    return () => media.revert();
  }, []);

  return null;
}
```

**`src/lib/contact-schema.ts`**

```ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.email("Enter an email address like name@example.com.").max(160),
  message: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters so I know how to help.")
    .max(3000),
});

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string[]>>;
  values?: { name: string; email: string; message: string };
};
```

**`src/app/contact/actions.ts`**

```ts
"use server";

import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { contactSchema, type ContactState } from "@/lib/contact-schema";

function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

async function isAllowed(ip: string) {
  const limiter = new Ratelimit({
    redis: new Redis({
      url: env("UPSTASH_REDIS_REST_URL"),
      token: env("UPSTASH_REDIS_REST_TOKEN"),
    }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "contact",
  });
  return (await limiter.limit(ip)).success;
}

async function isHuman(token: string, ip: string) {
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({
        secret: env("TURNSTILE_SECRET_KEY"),
        response: token,
        remoteip: ip,
      }),
      signal: AbortSignal.timeout(5000),
    },
  );
  const result = (await response.json()) as { success: boolean };
  return result.success;
}

export async function sendMessage(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Check the fields marked below.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  try {
    const forwarded = (await headers()).get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";

    if (!(await isAllowed(ip))) {
      return {
        status: "error",
        message: `Too many messages for now. Please email ${site.email}.`,
        values,
      };
    }

    const token = String(form.get("cf-turnstile-response") ?? "");
    if (!token || !(await isHuman(token, ip))) {
      return {
        status: "error",
        message: "The spam check did not pass. Please try again.",
        values,
      };
    }

    const { error } = await new Resend(env("RESEND_API_KEY")).emails.send({
      from: env("CONTACT_FROM_EMAIL"),
      to: env("CONTACT_TO_EMAIL"),
      replyTo: parsed.data.email,
      subject: "New message from your portfolio",
      text: `${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`,
    });
    if (error) throw new Error(error.message);

    return { status: "sent", message: "Message sent. Thank you for writing." };
  } catch (error) {
    console.error("Contact form failed", error);
    return {
      status: "error",
      message: `Your message was not sent. Please email ${site.email}.`,
      values,
    };
  }
}
```

**`src/components/contact-form.tsx`**

```tsx
"use client";

import { useActionState, useEffect, useRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { sendMessage } from "@/app/contact/actions";
import type { ContactState } from "@/lib/contact-schema";

const initialState: ContactState = { status: "idle" };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const turnstile = useRef<TurnstileInstance>(null);

  // Each Turnstile token works once, so ask for a new one after a failed try.
  useEffect(() => {
    if (state.status === "error") turnstile.current?.reset();
  }, [state]);

  if (state.status === "sent") return <p role="status">{state.message}</p>;

  return (
    <form action={action} noValidate>
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            defaultValue={state.values?.[field.name]}
            aria-invalid={Boolean(state.errors?.[field.name])}
            aria-describedby={`${field.name}-error`}
            required
          />
          <p id={`${field.name}-error`}>{state.errors?.[field.name]?.[0]}</p>
        </div>
      ))}

      <label htmlFor="message">Message</label>
      <textarea
        id="message"
        name="message"
        rows={6}
        defaultValue={state.values?.message}
        aria-invalid={Boolean(state.errors?.message)}
        aria-describedby="message-error"
        required
      />
      <p id="message-error">{state.errors?.message?.[0]}</p>

      <Turnstile
        ref={turnstile}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
      />

      <p role="alert">{state.message}</p>
      <button type="submit" disabled={pending}>
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
```

**`next.config.ts`**

```ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${
    isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""
  }`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com${isDev ? " ws:" : ""}`,
  "frame-src https://challenges.cloudflare.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  // Keep this block: create-next-app uses it to turn Tailwind on.
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [
      {
        // The dashboard gets a stricter policy from src/proxy.ts.
        source: "/((?!admin(?:/|$)).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

Merge this into the file `create-next-app` generates. Compare the two first, because the generated settings change between versions. `cacheComponents` and `partialPrefetching` are left out on purpose: every page here is already static.

`'unsafe-inline'` on the public pages is a deliberate trade. The stricter version uses a new code on every request, which would force every page to render on demand and lose static speed. The dashboard is different: it always renders on demand, so `src/proxy.ts` gives it the strict version.

## 8. Admin dashboard

One person signs in, and one person posts. There is no public sign-up, no roles and no user list.

### How Waleed uses it

1. Open `/admin` and sign in with email, password and a 6-digit code from an authenticator app.
2. Choose **New project**, fill in the form and upload images.
3. **Save draft**. Drafts are invisible to the public.
4. **Preview** to see it exactly as visitors will.
5. **Publish**. The site updates by itself, with no new deployment.

### Screens

| Screen | What it needs |
|---|---|
| Project list | Cover, title, Draft or Live, last saved. Buttons: Edit, Preview, Publish or Unpublish, Move up, Move down |
| Editor | The fields below, image uploads, Save draft, Publish |
| Preview | The real case study component with a "Draft preview" bar. Starts with `requireAdmin()` |
| Security | Two-step login, change password, new backup codes, sign out all devices |

Requirements: works on a phone, warns before leaving with unsaved changes, and shows every publishing problem at once next to its field. Deleting asks for the project title to be typed.

### Editor fields

| Field | Needed to publish |
|---|---|
| Title, web address (slug), year | Yes |
| Personal concept or Client work | Yes |
| Summary, role, tools | Summary and role |
| Problem, key decision, outcome | Yes |
| Images: section (cover, process or final), description, order | One cover, one or more final, and a description for each |

The server refuses to publish text containing "lorem ipsum" or "TODO". If the web address of a live project changes, warn that old shared links will stop working.

### How it is protected

| Threat | Protection |
|---|---|
| Someone else creating an account | Sign-up is off. The account is made from the command line only |
| Stolen or guessed password | Random 24-character password, plus a code from an authenticator app |
| Repeated guessing | 5 tries per 5 minutes per address, counted in the database |
| Skipping the login page | `requireAdmin()` runs on the server in every page and action. The upload route makes the same check |
| Stolen session | Secure cookie that scripts cannot read, and expiry after 12 hours without use |
| Harmful uploads | JPG, PNG and WebP only, 10 MB limit, random file names, no SVG |
| Images from other sites | Only Vercel Blob addresses are accepted |
| Injected scripts | Strict script policy on `/admin` |
| Search engines and caches | `noindex` and `no-store` on `/admin` |
| "Who changed this?" | Every save, publish and delete is written to `audit_log` |

**Lost phone or password:** use a backup code, or run `npm run admin` again. It sets a new password, signs out every device and restarts two-step setup. There is no "forgot password" link, because that would let anyone who gets into the email account take over the site.

**Know this:** image addresses are public and hard to guess, even for drafts. Do not upload confidential client work before you have permission to show it.

### Code: database

**`drizzle.config.ts`**

```ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  casing: "snake_case",
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED! },
});
```

**`src/db/schema.ts`**

```ts
import {
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { ProjectImage } from "@/lib/project-schema";

export * from "./auth-schema"; // written by the Better Auth command line

export const projects = pgTable("projects", {
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  title: text().notNull(),
  summary: text().notNull().default(""),
  year: integer().notNull(),
  kind: text({ enum: ["Personal concept", "Client work"] }).notNull(),
  role: text().notNull().default(""),
  tools: text().array().notNull().default([]),
  problem: text().notNull().default(""),
  decision: text().notNull().default(""),
  outcome: text().notNull().default(""),
  images: jsonb().$type<ProjectImage[]>().notNull().default([]),
  position: integer().notNull().default(0),
  publishedAt: timestamp({ withTimezone: true }),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const auditLog = pgTable("audit_log", {
  id: uuid().primaryKey().defaultRandom(),
  action: text().notNull(),
  detail: text().notNull(),
  userId: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
```

**`src/db/index.ts`**

```ts
import { drizzle } from "drizzle-orm/node-postgres";
import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
attachDatabasePool(pool); // closes idle connections before a function sleeps

export const db = drizzle(pool, { schema, casing: "snake_case" });
```

### Code: login

**`src/lib/auth.ts`**

```ts
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { twoFactor } from "better-auth/plugins";
import { db } from "@/db";

export const auth = betterAuth({
  appName: "Waleed Portfolio",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg" }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true, // the only account is made with `npm run admin`
    minPasswordLength: 14,
  },
  session: {
    expiresIn: 60 * 60 * 12, // sign in again after 12 hours without use
    updateAge: 60 * 60,
  },
  rateLimit: {
    enabled: true,
    storage: "database", // memory is not shared between Vercel functions
    customRules: {
      "/sign-in/email": { window: 300, max: 5 },
      "/two-factor/*": { window: 300, max: 5 },
    },
  },
  plugins: [twoFactor(), nextCookies()], // nextCookies must stay last
});
```

**`src/lib/auth-client.ts`**

```ts
import { twoFactorClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({ plugins: [twoFactorClient()] });
```

**`src/app/api/auth/[...all]/route.ts`**

```ts
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

export const { GET, POST } = toNextJsHandler(auth);
```

**`src/lib/require-admin.ts`**

```ts
import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const getSession = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  const isOwner =
    session?.user.email.toLowerCase() ===
    process.env.ADMIN_EMAIL?.toLowerCase();
  return isOwner ? session : null;
});

/** Call this first in every admin page, action and route. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (!session.user.twoFactorEnabled) redirect("/admin/security");
  return session;
}
```

**`src/proxy.ts`**

```ts
import { NextResponse, type NextRequest } from "next/server";

// Stricter script policy for the dashboard. This is not the login check:
// requireAdmin() does that on every page, action and route.
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://*.public.blob.vercel-storage.com",
    `connect-src 'self' https://vercel.com https://*.public.blob.vercel-storage.com${isDev ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
```

**`scripts/admin.ts`**

```ts
// npm run admin
// Creates the only admin account. Run it again to reset a lost password or
// lost phone: it signs out every device and turns two-step login off, so the
// next sign-in has to set it up again.
import { randomBytes, randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { account, session, twoFactor, user } from "@/db/schema";

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  if (!email) throw new Error("Set ADMIN_EMAIL first.");

  const password = randomBytes(18).toString("base64url");
  const hash = await hashPassword(password);
  const existing = await db.query.user.findFirst({
    where: eq(user.email, email),
  });
  const id = existing?.id ?? randomUUID();

  await db.transaction(async (tx) => {
    if (existing) {
      await tx.delete(session).where(eq(session.userId, id));
      await tx.delete(twoFactor).where(eq(twoFactor.userId, id));
      await tx.delete(account).where(eq(account.userId, id));
      await tx
        .update(user)
        .set({ twoFactorEnabled: false })
        .where(eq(user.id, id));
    } else {
      await tx
        .insert(user)
        .values({ id, email, name: "Waleed Shah", emailVerified: true });
    }
    await tx.insert(account).values({
      id: randomUUID(),
      userId: id,
      accountId: id,
      providerId: "credential",
      password: hash,
    });
  });

  console.log(`Email: ${email}\nPassword: ${password}`);
  console.log("Save it in a password manager now. It is not shown again.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

**`src/app/admin/login/page.tsx`**

```tsx
import { redirect } from "next/navigation";
import { getSession } from "@/lib/require-admin";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main>
      <h1>Sign in</h1>
      <LoginForm />
    </main>
  );
}
```

**`src/app/admin/login/login-form.tsx`**

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "code" | "backup">("password");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    setPending(true);
    setError("");

    const { data, error: failure } =
      step === "password"
        ? await authClient.signIn.email({
            email: value("email"),
            password: String(form.get("password") ?? ""),
          })
        : step === "code"
          ? await authClient.twoFactor.verifyTotp({ code: value("code") })
          : await authClient.twoFactor.verifyBackupCode({ code: value("code") });

    setPending(false);
    if (failure) {
      setError(
        failure.status === 429
          ? "Too many tries. Wait 5 minutes, then try again."
          : step === "password"
            ? "The email or password is not correct."
            : "That code is not correct. Try the newest one.",
      );
    } else if (step === "password" && data && "twoFactorRedirect" in data) {
      setStep("code");
    } else {
      router.replace("/admin");
    }
  }

  return (
    <form onSubmit={submit} key={step}>
      {step === "password" ? (
        <>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" required />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </>
      ) : (
        <>
          <label htmlFor="code">
            {step === "code" ? "6-digit code from your app" : "Backup code"}
          </label>
          <input id="code" name="code" autoComplete="one-time-code" autoFocus required />
          <button
            type="button"
            onClick={() => setStep(step === "code" ? "backup" : "code")}
          >
            {step === "code" ? "Use a backup code" : "Use my app"}
          </button>
        </>
      )}
      <p role="alert">{error}</p>
      <button type="submit" disabled={pending}>
        {pending ? "Checking" : "Sign in"}
      </button>
    </form>
  );
}
```

**`src/app/admin/security/page.tsx`**

```tsx
import { redirect } from "next/navigation";
import { getSession } from "@/lib/require-admin";
import { TwoFactorSetup } from "./two-factor-setup";

export default async function SecurityPage() {
  const session = await getSession(); // not requireAdmin: it redirects here
  if (!session) redirect("/admin/login");
  return (
    <main>
      <h1>Security</h1>
      {session.user.twoFactorEnabled ? (
        <p>Two-step login is on.</p>
      ) : (
        <TwoFactorSetup />
      )}
    </main>
  );
}
```

**`src/app/admin/security/two-factor-setup.tsx`**

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { toDataURL } from "qrcode";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type Setup = { qr: string; secret: string; backupCodes: string[] };

export function TwoFactorSetup() {
  const router = useRouter();
  const [setup, setSetup] = useState<Setup>();
  const [error, setError] = useState("");

  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    const { data, error: failure } = await authClient.twoFactor.enable({ password });
    if (failure || !data || !("totpURI" in data)) {
      return setError("That password is not correct.");
    }
    setError("");
    setSetup({
      qr: await toDataURL(data.totpURI), // drawn in the browser, never sent away
      secret: new URL(data.totpURI).searchParams.get("secret") ?? "",
      backupCodes: data.backupCodes,
    });
  }

  async function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code")).trim();
    const { error: failure } = await authClient.twoFactor.verifyTotp({ code });
    if (failure) return setError("That code is not correct. Try the newest one.");
    router.replace("/admin");
  }

  if (!setup) {
    return (
      <form onSubmit={start} key="start">
        <label htmlFor="password">Your password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        <p role="alert">{error}</p>
        <button type="submit">Set up two-step login</button>
      </form>
    );
  }

  return (
    <form onSubmit={confirm} key="confirm">
      <p>Scan this with an authenticator app, or type the key by hand.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={setup.qr} alt="QR code for your authenticator app" />
      <code>{setup.secret}</code>
      <p>Save these backup codes. Each one works once if you lose your phone.</p>
      <ul>
        {setup.backupCodes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <label htmlFor="code">6-digit code from the app</label>
      <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" required />
      <p role="alert">{error}</p>
      <button type="submit">Confirm</button>
    </form>
  );
}
```

### Code: posting projects

**`src/lib/project-schema.ts`**

```ts
import { z } from "zod";

export const imageSchema = z.object({
  url: z.url({ protocol: /^https$/, hostname: /\.public\.blob\.vercel-storage\.com$/ }),
  alt: z.string().trim().max(300),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  section: z.enum(["cover", "process", "final"]),
});

export type ProjectImage = z.infer<typeof imageSchema>;

/** A draft can be incomplete. */
export const draftSchema = z.object({
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and dashes."),
  title: z.string().trim().min(1, "Enter a title.").max(120),
  summary: z.string().trim().max(300),
  year: z.number().int().min(2000).max(2100),
  kind: z.enum(["Personal concept", "Client work"]),
  role: z.string().trim().max(120),
  tools: z.array(z.string().trim().min(1).max(40)).max(12),
  problem: z.string().trim().max(3000),
  decision: z.string().trim().max(3000),
  outcome: z.string().trim().max(3000),
  images: z.array(imageSchema).max(30),
});

const finished = (label: string, min: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} is too short to publish.`)
    .refine(
      (text) => !/lorem ipsum|\btodo\b/i.test(text),
      `${label} still has placeholder text.`,
    );

/** A published project must be complete. */
export const publishSchema = draftSchema.extend({
  summary: finished("Summary", 20),
  role: finished("Role", 3),
  problem: finished("The problem", 40),
  decision: finished("The key decision", 40),
  outcome: finished("The outcome", 20),
  images: z
    .array(
      imageSchema.extend({
        alt: z.string().trim().min(5, "Describe every image."),
      }),
    )
    .refine(
      (images) => images.filter((i) => i.section === "cover").length === 1,
      "Choose exactly one cover image.",
    )
    .refine(
      (images) => images.some((i) => i.section === "final"),
      "Add at least one final image.",
    ),
});

export type DraftInput = z.input<typeof draftSchema>;
```

**`src/app/admin/actions.ts`**

```ts
"use server";

import { del } from "@vercel/blob";
import { count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { auditLog, projects } from "@/db/schema";
import {
  draftSchema,
  publishSchema,
  type DraftInput,
} from "@/lib/project-schema";
import { requireAdmin } from "@/lib/require-admin";

type Result = { ok: true; id: string } | { ok: false; errors: string[] };

const idSchema = z.uuid();
const failed = (error: z.ZodError): Result => ({
  ok: false,
  errors: error.issues.map((issue) => issue.message),
});

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/work/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

export async function saveProject(
  id: string | null,
  input: DraftInput,
): Promise<Result> {
  const { user } = await requireAdmin();

  const parsed = draftSchema.safeParse(input);
  if (!parsed.success) return failed(parsed.error);

  const existing = id
    ? await db.query.projects.findFirst({
        where: eq(projects.id, idSchema.parse(id)),
      })
    : undefined;
  if (id && !existing) return { ok: false, errors: ["Project not found."] };

  // A live project must stay complete.
  if (existing?.publishedAt) {
    const complete = publishSchema.safeParse(parsed.data);
    if (!complete.success) return failed(complete.error);
  }

  const sameSlug = await db.query.projects.findFirst({
    where: eq(projects.slug, parsed.data.slug),
  });
  if (sameSlug && sameSlug.id !== id) {
    return { ok: false, errors: ["Another project uses this web address."] };
  }

  const savedId = await db.transaction(async (tx) => {
    const [{ total }] = await tx.select({ total: count() }).from(projects);
    const [row] = existing
      ? await tx
          .update(projects)
          .set(parsed.data)
          .where(eq(projects.id, existing.id))
          .returning({ id: projects.id })
      : await tx
          .insert(projects)
          .values({ ...parsed.data, position: total })
          .returning({ id: projects.id });
    await tx.insert(auditLog).values({
      action: existing ? "project.updated" : "project.created",
      detail: parsed.data.slug,
      userId: user.id,
    });
    return row.id;
  });

  refreshSite();
  return { ok: true, id: savedId };
}

export async function setPublished(
  id: string,
  publish: boolean,
): Promise<Result> {
  const { user } = await requireAdmin();

  const project = await db.query.projects.findFirst({
    where: eq(projects.id, idSchema.parse(id)),
  });
  if (!project) return { ok: false, errors: ["Project not found."] };

  if (publish) {
    const complete = publishSchema.safeParse(project);
    if (!complete.success) return failed(complete.error);
  }

  await db.transaction(async (tx) => {
    await tx
      .update(projects)
      .set({ publishedAt: publish ? new Date() : null })
      .where(eq(projects.id, project.id));
    await tx.insert(auditLog).values({
      action: publish ? "project.published" : "project.unpublished",
      detail: project.slug,
      userId: user.id,
    });
  });

  refreshSite();
  return { ok: true, id };
}

export async function moveProject(id: string, direction: "up" | "down") {
  await requireAdmin();
  idSchema.parse(id);

  await db.transaction(async (tx) => {
    const rows = await tx
      .select({ id: projects.id })
      .from(projects)
      .orderBy(projects.position)
      .for("update");
    const from = rows.findIndex((row) => row.id === id);
    const to = from + (direction === "up" ? -1 : 1);
    if (from < 0 || to < 0 || to >= rows.length) return;

    [rows[from], rows[to]] = [rows[to], rows[from]];
    for (const [position, row] of rows.entries()) {
      await tx.update(projects).set({ position }).where(eq(projects.id, row.id));
    }
  });

  refreshSite();
}

export async function deleteProject(
  id: string,
  typedTitle: string,
): Promise<Result> {
  const { user } = await requireAdmin();

  const project = await db.query.projects.findFirst({
    where: eq(projects.id, idSchema.parse(id)),
  });
  if (!project) return { ok: false, errors: ["Project not found."] };
  if (typedTitle !== project.title) {
    return { ok: false, errors: ["Type the exact title to delete it."] };
  }

  await db.transaction(async (tx) => {
    await tx.delete(projects).where(eq(projects.id, project.id));
    await tx.insert(auditLog).values({
      action: "project.deleted",
      detail: project.slug,
      userId: user.id,
    });
  });

  refreshSite();
  if (project.images.length > 0) {
    // The project is already gone, so a storage problem is logged, not shown.
    await del(project.images.map((image) => image.url)).catch(console.error);
  }
  return { ok: true, id };
}
```

**`src/app/api/admin/upload/route.ts`**

```ts
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/require-admin";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user.twoFactorEnabled) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  try {
    const result = await handleUpload({
      request,
      body: (await request.json()) as HandleUploadBody,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^projects\/[\w.-]+$/.test(pathname)) {
          throw new Error("Invalid file name.");
        }
        return {
          // No SVG: it can carry scripts.
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp"],
          maximumSizeInBytes: 10 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload refused", error);
    return NextResponse.json({ error: "Upload refused." }, { status: 400 });
  }
}
```

**`src/components/image-upload.tsx`**

```tsx
"use client";

import { useState, type ChangeEvent } from "react";
import { upload } from "@vercel/blob/client";
import type { ProjectImage } from "@/lib/project-schema";

export function ImageUpload({ onAdd }: { onAdd: (image: ProjectImage) => void }) {
  const [status, setStatus] = useState("");

  async function add(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    for (const file of Array.from(input.files ?? [])) {
      setStatus(`Uploading ${file.name}`);
      try {
        const bitmap = await createImageBitmap(file);
        const { width, height } = bitmap;
        bitmap.close();

        const name = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
        const blob = await upload(`projects/${name}`, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload",
        });
        onAdd({ url: blob.url, alt: "", width, height, section: "final" });
        setStatus("");
      } catch {
        setStatus(`${file.name} was not uploaded. Use a JPG, PNG or WebP under 10 MB.`);
        break;
      }
    }
    input.value = "";
  }

  return (
    <div>
      <label htmlFor="images">Add images</label>
      <input
        id="images"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={add}
      />
      <p role="status">{status}</p>
    </div>
  );
}
```

## 9. Quality bar

### Speed

| Measure | Target |
|---|---|
| Largest Contentful Paint | under 2.5 s |
| Interaction to Next Paint | under 200 ms |
| Cumulative Layout Shift | under 0.1 |
| PageSpeed Insights, mobile | 90 or more on every page |
| First-load JavaScript on `/` | under 200 KB compressed |

- Preload only the first large image on each page. Every image has `width`, `height` and `sizes`.
- Load GSAP only in components that animate. Load anything 3D with `next/dynamic`.
- Videos: muted, under 3 MB, with a poster image and a pause button.

### Accessibility (WCAG 2.2 AA)

- Every action works with the keyboard and shows a visible focus ring.
- A "Skip to content" link comes first.
- Arabic text has `lang="ar"` and `dir="rtl"`.
- Alt text says what the design shows. Decorative images use `alt=""`.
- Text contrast is at least 4.5:1, and touch targets are at least 44 px.
- Automated axe checks find only part of the problems, so also test by keyboard and with a screen reader.

### Security

| Risk | What this site does |
|---|---|
| Spam and abuse | Turnstile, plus 5 messages an hour per address |
| Bad input | Zod on the server, length limits, email sent as plain text only |
| Leaked secrets | Vercel environment variables, GitHub secret scanning |
| Script injection | React escaping and the policy in `next.config.ts` |
| Outdated packages | Dependabot weekly, `npm audit` before each release |
| Dashboard access | See section 8 |
| Lost content | Export the database monthly with `pg_dump`. Neon's free plan keeps only a few hours of history |
| Privacy | Contact messages go to email and are not stored in the database. No message text in Sentry |

### Search and sharing

- Unique title and description on every page. A preview image for each project.
- `sitemap.ts`, `robots.ts` and `Person` structured data, using only true facts.
- The `/work` pages must contain real text, not text locked inside images.

## 10. Deploy to Vercel

1. Create a GitHub repository and push the code.
2. In Vercel, choose **Add New Project**, import the repository, and keep the detected Next.js settings.
3. In the Vercel project's **Storage** tab, add **Neon** and a **public Blob** store. Check that the variable names match section 6.
4. Add the remaining variables for **Production**. Set `NEXT_PUBLIC_SITE_URL` and `BETTER_AUTH_URL` to the real address, and use a new `BETTER_AUTH_SECRET`, not the local one.
5. For **Preview**, use a separate Neon branch and leave `ADMIN_EMAIL` empty. Test versions then cannot sign in or change the live site.
6. Copy the live `DATABASE_URL`, `DATABASE_URL_UNPOOLED` and `ADMIN_EMAIL` into a local file named `.env.live`. Prepare the live database, then delete the file:

   ```bash
   node --env-file=.env.live node_modules/drizzle-kit/bin.cjs migrate
   npx tsx --env-file=.env.live scripts/admin.ts
   ```

7. Deploy, sign in at `/admin` straight away and set up two-step login.
8. In Cloudflare Turnstile, add the live domain, and `localhost` for development.
9. In Resend, verify the domain that sends the email.
10. Deploy again, then send yourself a real test message.
11. Buy a domain, add it in Vercel, and copy the records Vercel shows into Cloudflare DNS as **DNS only**.
12. Turn on Web Analytics and Speed Insights in the Vercel project.
13. Add the site address to Behance, LinkedIn and the CV.

Later, every push to `main` deploys the live site, and every pull request gets its own preview link. When the database structure changes, run the migration on the live database before merging.

> **Check your Vercel plan.** The free Hobby plan is for non-commercial personal use, and Vercel lists "advertising the sale of a product or service" as commercial. A portfolio aimed at getting a job is less clear, but offering freelance services or prices probably needs Pro, at $20 a month for one person. Keep version 1 focused on employment, and ask Vercel support if unsure.

## 11. Build order

**Phase 1: foundation**
- [ ] Set up the project, tokens, fonts, header, footer and security headers
- [ ] Deploy the empty site to Vercel on day one
- Done when: the live address loads and `npm run build` passes

**Phase 2: database and dashboard**
- [ ] Set up Neon, the tables, login and two-step setup
- [ ] Build the project list, editor, image upload and preview
- Done when all of these are true:
  - [ ] Opening `/admin` signed out leads to the login page
  - [ ] Signing in without two-step login leads only to the setup page
  - [ ] Trying to sign up at `/api/auth/sign-up/email` is refused
  - [ ] A draft's public address shows "not found"
  - [ ] Publish and unpublish change the site within a few seconds
  - [ ] An upload request without a login is refused, and so is an SVG
  - [ ] The sixth quick wrong password is blocked

**Phase 3: public pages, no animation**
- [ ] Build home, case study, about, privacy and not-found pages
- [ ] Post three real projects through the dashboard
- Done when: the site is complete and convincing with zero animation, at 375, 768 and 1440 px wide

**Phase 4: contact**
- [ ] Build the form, then connect Turnstile, Upstash and Resend
- Done when: a real message arrives, bad input shows clear errors, and the sixth message in an hour is refused

**Phase 5: motion**
- [ ] Build the hero mirror, image reveals and Lenis
- Done when: it feels smooth on a mid-range phone, and reduced motion shows everything at once

**Phase 6: check and launch**
- [ ] Add Sentry, analytics, sitemap and sharing images
- [ ] Run the test below, PageSpeed on every page, and a keyboard pass including `/admin`
- [ ] Ask three people to find the best project and the CV without help
- Done when: section 9 is met and no `TODO` remains

**`tests/site.spec.ts`**

```ts
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const base = process.env.TEST_URL ?? "http://localhost:3000";

for (const path of ["/", "/about", "/contact", "/privacy"]) {
  test(`${path} has no detectable accessibility problems`, async ({ page }) => {
    await page.goto(base + path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
```

Run it with `npx playwright install chromium`, start the site, then `npx playwright test`.

## 12. Waleed needs to supply

- [ ] Arabic spelling of his name, and whether he speaks Arabic
- [ ] Working LinkedIn address, and whether to show WhatsApp
- [ ] One-page CV as a PDF
- [ ] Original project files or 2400 px exports, not Behance screenshots
- [ ] Problem, decision and outcome text for three projects
- [ ] Permission from any real client before showing their work
- [ ] Proof that stock and AI images and mockups may be used
- [ ] Domain name
- [ ] Email address for the admin login
- [ ] An authenticator app and a password manager

## 13. First message to an AI coding agent

```text
Read PROJECT.md in full. Build Phase 1 only.
Follow the rules in section 1 and use only the tools marked "Use" in section 3.
Before writing code, list anything in the file that is unclear or missing.
When you finish, run lint and build, show me the result, and stop.
```
