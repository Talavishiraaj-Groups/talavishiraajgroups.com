# talavishiraajgroups.com

Marketing website for Talavishiraaj Groups (engineering, AI and research firm). Goal: inbound enquiries and booked sales calls from Google, Bing and AI assistants.

Target markets in priority order: United States, United Kingdom, United Arab Emirates, Europe, India. Content defaults to a US reader (US English, dollars) and measurement runs in that order.

- Next.js 15 App Router, React 19, Tailwind, Framer Motion. Light theme only.
- `main` deploys to production on Vercel automatically. The local working branch is `redesign-nextjs`; publish with `git push origin HEAD:main`.
- Local build needs about 3 GB: stop the preview server, then `NODE_OPTIONS=--max-old-space-size=3072 npm run build`.
- Secrets (Zoho SMTP, Cal.com webhook) live only in Vercel. Locally, forms answer "Email is not configured"; that is expected.

## Blog

- Posts are Markdown in `content/blog/*.md`. Rules in `BLOG_WRITING_GUIDE.md`; quality gate `npm run blog:check`; originality gate `npm run blog:original -- <post> <saved sources>` (no passage copied from a source, owner rule 23 Dec 2026); IndexNow ping `npm run blog:ping -- /blog/<slug>`.
- Covers are generated from each post (`src/lib/cover.ts`); in-post `chart`, `stats` and `steps` blocks render as visuals (`src/lib/blog-visuals.ts`).
- A daily cloud routine (9:40 PM IST) publishes a new post every day at a random time (owner decision 21 Dec 2026, reviewed at the AdSense resubmission on 21 Jan 2027, owner decision 29 Dec 2026); a weekly routine (Mondays 9:00 AM IST) checks rankings and trends and writes `content/blog/_performance.md`.

## House rules

- Keep every URL that exists. No en or em dashes in copy. No uppercase eyebrow labels. Never invent facts, figures, clients or results.
- Every enquiry email carries the visitor's first page and source (`src/components/Attribution.tsx`, `sourceInfo` in `src/lib/mail.ts`).
- Search titles and descriptions for every URL the old site had come from `src/content/generated/seo-legacy.json` via `withLegacySeo` in `src/lib/seo.ts`. They are tuned to buyer searches; do not replace them without a reason backed by ranking data.
- Article-style pages carry Article, BreadcrumbList and (where headings are questions) FAQPage data from `src/lib/schema.tsx`.
- Every page and post shows only the day it was first published (owner decision 21 and 23 Dec 2026), also after its copy changes: no `updated:` on posts, no "Updated" on guides, and the sitemap dates each static page from `src/content/generated/page-dates.json`, whose recorded dates never change. After adding a new page run `node scripts/page-dates.mjs` before the commit. Never set one shared date for many pages.
- After any change to existing pages is live, submit it to IndexNow: `node scripts/indexnow.mjs /changed/path ...`, or `node scripts/indexnow.mjs --sitemap` for site-wide changes. In Git Bash prefix with `MSYS_NO_PATHCONV=1`.

## Coming back

When the user says "comeback", "resume", "continue" or "catch me up", use the `comeback` skill in `.claude/skills/comeback/`: check what the routines did, check the live site, fix what is safe, and report only what needs the user.
