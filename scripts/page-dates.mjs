// Records the day each page was first published, for the sitemap's lastmod. Recorded dates never change.
//
//   node scripts/page-dates.mjs        run after adding a page, before the commit
//
// A page's date is the newest change to its own record in the content files (or its own page file),
// so a shared edit does not move every page to the same day. Blog posts carry their own dates.
// Lines not committed yet count as today. Run it in the full repository: Vercel's copy has no history.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const day = (t) => new Date(t * 1000).toISOString().slice(0, 10);
const today = new Date().toISOString().slice(0, 10);
const dates = {};
const bump = (path, d) => { if (d && (!dates[path] || d > dates[path])) dates[path] = d; };

/** Every line of a file with the day it last changed. */
function blame(file) {
  const out = [];
  let t = 0;
  for (const l of git('blame', '-w', '--line-porcelain', '--', file).split('\n')) {
    if (l.startsWith('author-time ')) t = Number(l.slice(12));
    else if (l.startsWith('\t')) out.push({ text: l.slice(1), d: day(t) });
  }
  return out;
}

/** Splits a content file into records and dates each one. `start` captures the record's slug. */
function records(file, start, toPath) {
  let path = null;
  for (const { text, d } of blame(file)) {
    const m = text.match(start);
    if (m) path = toPath(m[1]);
    else if (/^\];?\s*$|^export /.test(text)) path = null;
    if (path && text.trim()) bump(path, d);
  }
}

const C = 'src/content/';
const ts = /^\s{4}slug: '([^']+)'/;
const key = /^ {2}'?([a-z/][a-z0-9/-]*)'?: [[{]/;
const json = /^\s*"slug": "([^"]+)"/;
records(C + 'capabilities.ts', ts, (s) => `/services/${s}`);
records(C + 'service-catalog.ts', /^\s+slug: '([^']+)'/, (s) => `/services/${s}`);
records(C + 'cases.ts', ts, (s) => `/case-studies/${s}`);
records(C + 'careers.ts', ts, (s) => `/careers/${s}`);
records(C + 'generated/sectors.json', json, (s) => `/sectors/${s}`);
records(C + 'generated/insights.json', json, (s) => `/insights/${s}`);
records(C + 'generated/legal.json', /^ {1,2}"([a-z-]+)": \{/, (s) => `/${s}`);
records(C + 'service-notes.ts', key, (s) => `/services/${s}`);
records(C + 'sector-notes.ts', key, (s) => `/sectors/${s}`);
records(C + 'depth/sectors.ts', key, (s) => `/sectors/${s}`);
records(C + 'depth/cases.ts', key, (s) => `/case-studies/${s}`);
records(C + 'depth/tools.ts', key, (s) => s);
for (const f of fs.readdirSync(C + 'depth').filter((f) => f.startsWith('services-'))) records(C + 'depth/' + f, key, (s) => `/services/${s}`);

// Pages with their own page file: the last commit that touched it, or today if it is being changed.
const own = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || /^[[(]|^(api|blog|blog-md|de|es|book|llms)/.test(e.name)) continue;
    const p = `${dir}/${e.name}`;
    if (fs.existsSync(`${p}/page.tsx`)) bump(p.replace('src/app', ''), changed(`${p}/page.tsx`));
    own(p);
  }
};
const changed = (f) => (git('status', '--porcelain', '--', f).trim() ? today : git('log', '-1', '--format=%cs', '--', f).trim());
own('src/app');
bump('/', changed('src/app/page.tsx'));

// Owner decision 23 Dec 2026: a page keeps the day it was first published, also after its copy changes,
// the same rule as blog posts. Dates already recorded never move; only a new page gets a date (the day found above).
const FILE = C + 'generated/page-dates.json';
const kept = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
for (const [path, d] of Object.entries(kept)) dates[path] = d;
fs.writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.entries(dates).sort()), null, 1) + '\n');
const n = {};
for (const d of Object.values(dates)) n[d] = (n[d] || 0) + 1;
console.log(`${Object.keys(dates).length} pages dated`, Object.fromEntries(Object.entries(n).sort()));
