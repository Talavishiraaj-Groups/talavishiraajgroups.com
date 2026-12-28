// Quality gate for blog posts. Usage: node scripts/blog-check.mjs [file ...]
// With no arguments it checks every post in content/blog, content/blog-de (German) and content/blog-es (Spanish). Exits 1 on any error.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DIRS = ['content/blog', 'content/blog-de', 'content/blog-es'];
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : DIRS.filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => path.join(d, f)));

// German posts: the phrases that make German copy read as machine written or as empty marketing.
const BANNED_DE = [
  'in der heutigen', 'heutzutage', 'schnelllebig', 'sich ständig wandelnd', 'nahtlos', 'bahnbrechend', 'revolutionär', 'revolutionieren', 'gamechanger', 'game changer',
  'synergie', 'ganzheitlich', 'zusammenfassend', 'abschließend lässt sich', 'es ist wichtig zu beachten', 'es sei darauf hingewiesen', 'tauchen wir ein', 'werfen wir einen blick',
  'in diesem artikel', 'in diesem beitrag erfahren sie', 'die zukunft sieht', 'nur die zeit wird', 'auf dem nächsten level', 'next level', 'mehrwert schaffen', 'zielführend',
  'state of the art', 'best practice', 'leverage', 'potenziale heben', 'spielt eine entscheidende rolle', 'von entscheidender bedeutung', 'darüber hinaus', 'des weiteren', 'ferner',
];

// Words and phrases that read as machine written (from blader/humanizer and Wikipedia's "Signs of AI writing").
const BANNED = [
  'delve', 'delves', 'delving', 'tapestry', 'testament to', 'in today\'s', 'fast-paced', 'ever-evolving', 'ever-changing', 'game-changer', 'game changer',
  'unlock the', 'unlocking', 'unleash', 'harness the power', 'leverage the power', 'seamless', 'seamlessly', 'cutting-edge', 'revolutionize', 'revolutionise',
  'paradigm shift', 'navigate the', 'navigating the', 'in the realm of', 'realm', 'embark', 'pivotal', 'crucial', 'vibrant', 'bustling', 'nestled', 'showcase',
  'showcasing', 'underscore', 'underscores', 'intricate', 'meticulous', 'boasts', 'serves as a', 'stands as', 'it is important to note', 'it\'s important to note',
  'it is worth noting', 'it\'s worth noting', 'let\'s dive', 'dive in', 'deep dive', 'in conclusion', 'to sum up', 'in summary', 'at its core', 'at the end of the day',
  'the future looks bright', 'only time will tell', 'let that sink in', 'here\'s the thing', 'the truth is', 'make no mistake', 'buckle up', 'great question',
  'i hope this helps', 'whether you\'re', 'whether you are a', 'look no further', 'elevate', 'empower', 'synergy', 'holistic', 'robust solution', 'transformative',
  'landscape of', 'evolving landscape', 'digital landscape', 'ai landscape', 'plays a crucial role', 'plays a vital role', 'a myriad of', 'myriad', 'furthermore',
  'moreover', 'additionally,', 'in essence', 'ultimately,', 'stay ahead of the curve', 'as an ai', 'knowledge cutoff',
  // Business jargon that makes readers work harder for no reason.
  'leverage', 'leveraging', 'synergies', 'paradigm', 'operationalize', 'operationalise', 'utilize', 'utilise', 'facilitate', 'best-in-class',
  'value proposition', 'mission-critical', 'frictionless', 'next-gen', 'low-hanging fruit', 'move the needle', 'actionable insights',
  'stakeholder alignment', 'thought leadership', 'circle back', 'deep learning journey', 'digital transformation journey', 'ecosystem play',
];
// Acronyms most readers know. Anything else must be spelled out the first time it is used.
// Spanish posts: filler that reads as machine written or as empty marketing.
const BANNED_ES = [
  'en el mundo actual', 'hoy en día', 'en la era digital', 'sin fisuras', 'de vanguardia', 'revolucionario', 'revolucionar', 'sinergia', 'holístico', 'potenciar',
  'en conclusión', 'en resumen', 'cabe destacar', 'es importante destacar', 'es importante tener en cuenta', 'sumergirnos', 'adentrémonos', 'en este artículo descubrirás',
  'el futuro es prometedor', 'solo el tiempo dirá', 'llevar al siguiente nivel', 'valor añadido', 'juega un papel crucial', 'crucial', 'asimismo', 'apalancar', 'disruptivo',
  'game changer', 'mejores prácticas del sector',
];
const KNOWN = new Set(['IA', 'RGPD', 'UE', 'PYME', 'PYMES', 'IVA', 'KI', 'BGB', 'DSGVO', 'GmbH', 'AG', 'ProdHaftG', 'EUR', 'AI', 'IT', 'HR', 'US', 'UK', 'EU', 'UAE', 'CEO', 'CTO', 'COO', 'CFO', 'CRM', 'ERP', 'API', 'APIs', 'SaaS', 'FAQ', 'PDF', 'IBM', 'GPU', 'GPUs', 'CPU', 'USD', 'INR', 'SEO', 'ROI', 'KPI', 'OK', 'Q1', 'Q2', 'Q3', 'Q4', 'B2B', 'SMB', 'SMBs', 'AWS', 'GPT', 'LLM', 'LLMs', 'TV', 'PC', 'URL', 'ID', 'MVP', 'NASA', 'SAP']);
const syllables = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  return Math.max(1, (w.match(/[aeiouy]{1,2}/g) || []).length);
};
const INTERNAL = /\]\(\/(de\/blog|es\/blog|services|insights|what-it-costs|build-vs-buy|in-house-vs-agency|products|case-studies|sectors|resources|blog|contact|book)[^)]*\)/g;

let failed = 0;
const slugs = new Set();
for (const file of files) {
  const errors = [];
  const warn = [];
  const raw = fs.readFileSync(file, 'utf8');
  let parsed;
  try {
    parsed = matter(raw);
  } catch (e) {
    console.log(`\n${file}\n  ERROR frontmatter does not parse: ${e.message}`);
    failed++;
    continue;
  }
  const { data, content } = parsed;
  const slug = path.basename(file, '.md');
  const norm = file.replace(/\\/g, '/');
  const de = norm.includes('blog-de/');
  const es = norm.includes('blog-es/');
  const local = de || es;
  const all = raw.replace(/^---[\s\S]*?---/, '') + '\n' + [data.title, data.description, data.answer, ...(data.faq || []).flatMap((f) => [f.q, f.a])].join('\n');
  const lower = all.toLowerCase();
  const words = content.replace(/```[\s\S]*?```/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;

  // Endings must be written for the post: the same closing section on every post was one reason AdSense called the site low value.
  if (/^## how we would approach/im.test(content)) errors.push('closing heading "How we would approach this" is retired; write one that only fits this post (guide, buyer rule 7)');
  for (const s of ['no reseller deals', 'second pair of eyes', 'run it without us', 'the answers tell you more than the total'])
    if (lower.includes(s)) errors.push(`stock line "${s}"; say something specific to this post instead`);
  for (const [, alt, src] of content.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)) {
    if (alt.trim().split(/\s+/).length < 4) errors.push(`image ${src} needs alt text that says what it shows`);
    if (!src.startsWith('/blog-images/') || !fs.existsSync(path.join('public', src))) errors.push(`image ${src} must be a file in public/blog-images`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 70) errors.push('file name must be a short lowercase-hyphen slug (max 70 chars)');
  const key = (de ? 'de:' : es ? 'es:' : '') + slug;
  if (slugs.has(key)) errors.push('duplicate slug');
  slugs.add(key);
  if (local && data.translationOf && !fs.existsSync(path.join('content/blog', `${data.translationOf}.md`))) errors.push(`translationOf names an English post that does not exist: ${data.translationOf}`);
  for (const k of ['title', 'description', 'date', 'tags', 'answer', 'faq', 'sources']) if (!data[k]) errors.push(`missing frontmatter: ${k}`);
  if (data.updated) errors.push('remove updated: posts show only their publish date, also after an improvement (owner decision 21 Dec 2026)');
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push('date must be YYYY-MM-DD');
  if (data.title && String(data.title).length > 60) errors.push(`title is ${String(data.title).length} chars; keep it to 60 so search results show it in full`);
  if (data.description && (String(data.description).length < 110 || String(data.description).length > 160)) errors.push(`description is ${String(data.description).length} chars, needs 110 to 160`);
  const aw = String(data.answer || '').split(/\s+/).filter(Boolean).length;
  if (aw < 35 || aw > 75) errors.push(`answer is ${aw} words, needs 35 to 75`);
  if (!Array.isArray(data.tags) || data.tags.length < 2 || data.tags.length > 5) errors.push('tags: 2 to 5');
  else if (String(data.tags[0]).length > 22) errors.push('first tag is printed on the cover; keep it to 22 characters');
  // Target search phrase: must appear where search engines weigh it most.
  const STOP = new Set(['para', 'con', 'los', 'las', 'del', 'una', 'que', 'por', 'cuánto', 'cuanto', 'cómo', 'como', 'qué', 'der', 'die', 'das', 'und', 'für', 'mit', 'von', 'bei', 'ein', 'eine', 'den', 'dem', 'des', 'wie', 'was', 'ist', 'auf', 'zu', 'ab', 'im', 'the', 'and', 'for', 'with', 'how', 'what', 'why', 'when', 'are', 'you', 'your', 'from', 'into', 'does', 'that', 'this', 'than', 'vs', 'or', 'a', 'an', 'to', 'of', 'in', 'is', 'on']);
  const kw = String(data.keyword || '').toLowerCase().trim();
  if (!kw) errors.push('missing frontmatter: keyword (the one search phrase this post targets)');
  else {
    const n = kw.split(/\s+/).length;
    if (n < 2 || n > 8) errors.push(`keyword should be 2 to 8 words, got ${n}`);
    const words = kw.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !STOP.has(w));
    const has = (s) => words.every((w) => String(s || '').toLowerCase().includes(w.replace(/s$/, '')));
    if (!has(data.title)) errors.push(`title must contain the keyword words: ${words.join(', ')}`);
    if (!has(data.description)) errors.push(`description must contain the keyword words: ${words.join(', ')}`);
    if (!has(content.split(/\s+/).slice(0, 120).join(' '))) errors.push('the keyword words must appear in the first 120 words of the body');
    if (!(content.match(/^##+ .+$/gm) || []).some((h) => words.filter((w) => h.toLowerCase().includes(w.replace(/s$/, ''))).length >= Math.min(2, words.length))) warn.push('no heading mentions the keyword; consider phrasing one H2 around it');
    const ascii = (w) => w.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (!words.some((w) => slug.includes(ascii(w).replace(/s$/, '')))) warn.push('the slug does not contain the keyword');
  }
  if (data.cover) {
    const motifs = ['network', 'bars', 'shield', 'layers', 'wave', 'flow', 'grid', 'chip', 'orbit'];
    const palettes = ['signal', 'ink', 'paper', 'ember', 'mint', 'night', 'sky', 'sand'];
    if (data.cover.motif && !motifs.includes(data.cover.motif)) errors.push(`cover.motif must be one of ${motifs.join(', ')}`);
    if (data.cover.palette && !palettes.includes(data.cover.palette)) errors.push(`cover.palette must be one of ${palettes.join(', ')}`);
    if (data.cover.layout && !['scene', 'number', 'data'].includes(data.cover.layout)) errors.push('cover.layout must be scene, number or data');
  }
  if (!Array.isArray(data.faq) || data.faq.length < 3 || data.faq.length > 6 || data.faq.some((f) => !f.q || !f.a)) errors.push('faq: 3 to 6 items, each with q and a');
  if (!Array.isArray(data.sources) || data.sources.length < 3 || data.sources.some((s) => !s.title || !/^https:\/\//.test(s.url || ''))) errors.push('sources: at least 3, each with title and https url');
  // Sunday posts are signature posts (deep teardowns, cost models, benchmarks), which the guide sets at 1,800 to 2,600 words.
  const signature = /^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date + 'T00:00:00Z').getUTCDay() === 0;
  const maxWords = signature ? 2600 : 1900;
  if (words < 900 || words > maxWords) errors.push(`body is ${words} words, needs 900 to ${maxWords}`);
  const h2 = content.match(/^## .+$/gm) || [];
  if (h2.length < 4) errors.push(`only ${h2.length} H2 sections, needs at least 4`);
  if (!h2.some((h) => h.trim().endsWith('?'))) errors.push('at least one H2 should be a question a reader would search for');
  if (/^# /m.test(content)) errors.push('do not use an H1 in the body; the title is the H1');
  if (/[–—]/.test(all) || / -- /.test(all)) errors.push('em or en dash found; rewrite the sentence');
  const links = content.match(INTERNAL) || [];
  if (links.length < 2) errors.push(`only ${links.length} internal links, needs at least 2 to site pages`);
  if (!/\]\(https:\/\//.test(content)) errors.push('cite at least one source inline with a link');
  if (/^\s*[-*] \*\*[^*]+:\*\*/m.test(content) || /^\s*[-*] \*\*[^*]+\*\*:/m.test(content)) errors.push('bold labels on list items read as machine written');
  if ((content.match(/\*\*/g) || []).length > 8) errors.push('too much bold; use it for at most four phrases');
  if ((all.match(/!/g) || []).length > 1) errors.push('exclamation marks; keep at most one');
  if (/[\u{1F300}-\u{1FAFF}]/u.test(all)) errors.push('emoji found');
  for (const b of de ? BANNED_DE : es ? BANNED_ES : BANNED) {
    const re = new RegExp(`(^|[^a-z])${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i');
    if (re.test(lower)) errors.push(`banned phrase: "${b}"`);
  }
  const notBut = (all.match(/\b(isn't|is not|not just|not only)\b[^.]{0,80}\b(but|it's|it is)\b/gi) || []).length;
  if (!local && notBut > 1) errors.push(`${notBut} "not X but Y" contrasts; keep at most one`);
  // Visuals: every post needs at least one table, chart, stats or steps block, and visual blocks must be valid JSON.
  const blocks = [...content.matchAll(/```(chart|stats|steps|flow|compare|timeline)\n([\s\S]*?)```/g)];
  for (const [, kind, json] of blocks) {
    try {
      JSON.parse(json);
    } catch {
      errors.push(`the ${kind} block is not valid JSON`);
    }
  }
  if (!blocks.length && !/^\|.*\|\s*\n\|\s*-/m.test(content)) errors.push('add at least one visual: a table, or a chart, stats, steps, flow, compare or timeline block (see the guide)');

  // Plain language: short sentences and paragraphs, readable words, no unexplained acronyms.
  const prose = content.replace(/```[\s\S]*?```/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/^\|.*$/gm, '').replace(/^#.*$/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const paras = prose.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !/^[-*\d]/.test(p));
  const longParas = paras.filter((p) => p.split(/\s+/).length > 95).length;
  if (longParas) errors.push(`${longParas} paragraph(s) over 95 words; split them`);
  const proseSentences = prose.split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length > 2);
  const sw = proseSentences.map((s) => s.split(/\s+/).length);
  const avg = sw.reduce((a, b) => a + b, 0) / (sw.length || 1);
  const veryLong = sw.filter((n) => n > 38).length;
  // German and Spanish posts are held to a slightly stricter average, since the English reading ease score does not apply to them.
  if (avg > (local ? 20 : 22)) errors.push(`average sentence is ${avg.toFixed(1)} words; keep it under ${local ? 20 : 22}`);
  if (veryLong > 2) errors.push(`${veryLong} sentences over 38 words; break them up`);
  const allWords = prose.split(/\s+/).filter((w) => /[a-z]/i.test(w));
  const syl = allWords.reduce((a, w) => a + syllables(w), 0);
  const ease = 206.835 - 1.015 * (allWords.length / (proseSentences.length || 1)) - 84.6 * (syl / (allWords.length || 1));
  // The reading ease formula is built for English; German and Spanish posts rely on the sentence limits instead.
  if (local) {
    /* no English reading ease score */
  } else if (ease < 35) errors.push(`reading ease ${ease.toFixed(0)} is too hard (aim for 50+); use shorter words and sentences`);
  else if (ease < 50) warn.push(`reading ease ${ease.toFixed(0)}; aim for 50 or more`);
  const seen = new Set();
  for (const m of prose.matchAll(/\b([A-Z][A-Z0-9]{1,5}s?)\b/g)) {
    const a = m[1];
    if (KNOWN.has(a) || seen.has(a)) continue;
    seen.add(a);
    const around = prose.slice(Math.max(0, m.index - 80), m.index + a.length + 80);
    if (!/\(/.test(around)) warn.push(`acronym "${a}" is not explained near its first use`);
  }

  const sentences = content.replace(/^#.*$/gm, '').split(/(?<=[.?!])\s+/).filter((s) => s.split(/\s+/).length > 2);
  const lens = sentences.map((s) => s.split(/\s+/).length);
  const mean = lens.reduce((a, b) => a + b, 0) / (lens.length || 1);
  const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / (lens.length || 1));
  if (sd < 5) warn.push(`sentence lengths are very even (sd ${sd.toFixed(1)}); vary the rhythm`);
  const openers = {};
  for (const s of sentences) {
    const w = s.trim().split(/\s+/)[0]?.toLowerCase();
    if (w) openers[w] = (openers[w] || 0) + 1;
  }
  for (const [w, n] of Object.entries(openers)) if (n / sentences.length > 0.12 && n > 4 && !['the', 'a', 'we'].includes(w)) warn.push(`${n} sentences start with "${w}"`);

  // Newsroom habits (measured 28 Dec 2026 against BBC, Reuters, Times of India and Hindustan Times articles, and fameweb.in's blog).
  if (!local) {
    // Placeholder "case studies" read as invented, and they are: we never invent clients or results.
    const fake = lower.match(/\b(xyz|abc) (company|corp|corporation|ltd|inc|group)\b|\bcompany [xyz]\b|\bclient [abc]\b|\bacme (corp|inc|ltd)\b/);
    if (fake) errors.push(`placeholder case "${fake[0]}"; use a real, sourced example or none`);
    // Phrases from the marketing posts in the sample that the main list did not catch yet.
    for (const b of ['next level', 'unveil', 'unveiling', 'unveils', 'unprecedented pace', 'driving force', 'one-stop', 'no longer just an option', 'in this blog post', 'in this blog', 'we will be talking about', 'golden nugget', 'game-changing', 'game changing', 'in the digital age', 'digital age', 'trusted partner', 'take your business'])
      if (new RegExp(`(^|[^a-z])${b.replace(/[-]/g, '\\-')}([^a-z]|$)`).test(lower)) errors.push(`banned phrase: "${b}"`);
    // A closing paragraph that only restates the post ("Overall, ...") was the commonest machine ending in the sample.
    const lastPara = paras[paras.length - 1] || '';
    if (/^(overall|in short|all in all|to conclude|to wrap up)\b/i.test(lastPara)) warn.push('the last paragraph opens with a summary word; end on the next step or the fact that matters most instead');
    // Every newsroom article in the sample named who said or found each claim; ours average 3 per post.
    const attributions = (prose.match(/\b(said|says|told|according to|reported|reports|found|finds|wrote|writes|estimates?|published|shows?|showed|puts|gives|lists|listed|read|counts|prices|priced|expects|describes?|described|requires|notes|warns|advises|sets out|calls)\b/gi) || []).length;
    if (attributions < 3) warn.push(`only ${attributions} attributed claims ("according to", "said", "found"); name who found or said each fact`);
    // News sites mix in short sentences (11 to 14 percent at 8 words or fewer on the BBC) after a big number or turn.
    const shortShare = sw.filter((n) => n <= 8).length / (sw.length || 1);
    if (shortShare < 0.05) warn.push(`only ${Math.round(shortShare * 100)}% of sentences are 8 words or fewer; let a short one land after a key fact`);
    // Sales-page tone: the marketing posts in the sample used "you" 20 to 49 times per 1,000 words, the newsrooms almost never.
    const youRate = ((prose.match(/\byou(r|rs)?\b/gi) || []).length / (allWords.length || 1)) * 1000;
    if (youRate > 30) warn.push(`"you" ${youRate.toFixed(0)} times per 1,000 words reads like a sales page; describe the facts more and the reader less`);
  }

  console.log(`\n${file}: ${words} words, ${h2.length} sections, ${links.length} internal links, ${(data.sources || []).length} sources`);
  for (const e of errors) console.log('  ERROR ' + e);
  for (const w of warn) console.log('  warn  ' + w);
  if (errors.length) failed++;
}
console.log(failed ? `\n${failed} post(s) failed` : '\nAll posts pass');
process.exit(failed ? 1 : 0);
