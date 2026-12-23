// Originality check: compares a post with the text of the sources it was written from and flags
// any passage copied word for word, so nothing goes out that could be a copyright problem.
//
//   npm run blog:original -- content/blog/<slug>.md <source1.txt> [source2.txt ...]
//   npm run blog:original -- content/blog/<slug>.md <folder with .txt/.html/.md source copies>
//
// Fails when 10 or more words in a row match a source outside quotation marks, or when quoted
// text from sources passes 60 words in the whole post or 30 words in one quote. Warns at 8 or 9 words.
// Numbers, names and standard terms repeat naturally; whole sentences must not.
// Headings and FAQ questions only warn: they use the words buyers type. Fixed legal names may be set aside
// with a one-line reason in the run report (BLOG_WRITING_GUIDE.md, "How to use these rules").
import fs from 'node:fs';
import path from 'node:path';

const [post, ...rest] = process.argv.slice(2);
if (!post || rest.length === 0) {
  console.error('usage: node scripts/originality-check.mjs <post.md> <source files or folders>');
  process.exit(2);
}

const files = rest.flatMap((p) =>
  fs.statSync(p).isDirectory()
    ? fs.readdirSync(p).filter((f) => /\.(txt|html?|md)$/i.test(f)).map((f) => path.join(p, f))
    : [p],
);

const plain = (t) =>
  t
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#|]/g, ' ');
const words = (t) => (t.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%$-]*/gu) || []).map((w) => w.replace(/[.,]+$/, ''));

const N = 8;
const grams = new Map();
for (const f of files) {
  const w = words(plain(fs.readFileSync(f, 'utf8')));
  for (let i = 0; i + N <= w.length; i++) {
    const g = w.slice(i, i + N).join(' ');
    if (!grams.has(g)) grams.set(g, path.basename(f));
  }
}

const raw = fs.readFileSync(post, 'utf8');
const body = raw.replace(/^---[\s\S]*?\n---/, (fm) => fm.replace(/^(?!\s*(?:title|description|answer|q|a):).*$/gm, ''));
// Text inside quotation marks is a marked quote; it is counted, not failed, up to the limits.
// Headings and FAQ questions are meant to match what people type (the keyword), so they only warn.
const parts = [];
const isHeading = (l) => /^\s*#{1,6}\s/.test(l) || /^\s*-?\s*q:\s/.test(l) || /^title:/.test(l);
for (const line of body.split('\n')) {
  if (isHeading(line)) { parts.push({ quoted: false, heading: true, text: plain(line) }); continue; }
  plain(line).replace(/(["“„«])([^"”“«»\n]{1,400})(["”“»])|([^"“„«]+)/g, (m, o, q, c, free) => {
  parts.push(q ? { quoted: true, text: q } : { quoted: false, text: free || m });
  return m;
  });
}

const errors = [];
const warns = [];
let quotedCopied = 0;
for (const part of parts) {
  const w = words(part.text);
  const hit = new Array(w.length).fill(false);
  const src = new Array(w.length).fill('');
  for (let i = 0; i + N <= w.length; i++) {
    const s = grams.get(w.slice(i, i + N).join(' '));
    if (s) for (let k = i; k < i + N; k++) (hit[k] = true), (src[k] = s);
  }
  for (let i = 0; i < w.length; ) {
    if (!hit[i]) { i++; continue; }
    let j = i;
    while (j < w.length && hit[j]) j++;
    const run = j - i;
    const text = w.slice(i, j).join(' ');
    if (part.quoted) {
      quotedCopied += run;
      if (process.env.SHOWQ) console.log(`  quote ${run}: "${text.slice(0, 120)}"`);
      if (run > 30) errors.push(`quote of ${run} words from ${src[i]} (max 30): "${text.slice(0, 140)}"`);
    } else if (run >= 10 && !part.heading) errors.push(`${run} words copied from ${src[i]}, rewrite in our own words: "${text.slice(0, 160)}"`);
    else warns.push(`${run} words match ${src[i]}: "${text}"`);
    i = j;
  }
}
if (quotedCopied > 60) errors.push(`${quotedCopied} quoted words from sources in total (max 60); keep quotes short and few`);

console.log(`${path.basename(post)}: compared with ${files.length} source(s)`);
for (const w of warns) console.log('  warn  ' + w);
for (const e of errors) console.log('  FAIL  ' + e);
if (errors.length) {
  console.log('Not original enough yet. Rewrite the flagged passages from your own understanding, then run again.');
  process.exit(1);
}
console.log('Original: no copied passages.');
