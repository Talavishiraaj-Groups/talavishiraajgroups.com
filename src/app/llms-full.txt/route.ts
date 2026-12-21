import { getPosts, postMarkdown } from '@/lib/blog';
import { services } from '@/content/service-catalog';
import { insights, sectors } from '@/content';
import { serviceDepth, sectorDepth } from '@/content/depth';

export const dynamic = 'force-static';

const BASE = 'https://www.talavishiraajgroups.com';
const points = (h: string, p: { title: string; text: string }[]) => [`### ${h}`, '', ...p.map((x) => `- **${x.title}**: ${x.text}`), ''];
const list = (h: string, items: string[]) => [`### ${h}`, '', ...items.map((x) => `- ${x}`), ''];
const faqs = (f: { q: string; a: string }[]) => ['### Questions', '', ...f.flatMap((x) => [`**${x.q}**`, '', x.a, ''])];

/**
 * Full text for AI assistants and agents, in one file: every service, every sector, then every blog post.
 * Generated from the same content as the pages, so it never drifts from what the site says.
 */
export function GET() {
  const svc = services.flatMap((s) => {
    const d = serviceDepth[s.slug];
    return [
      `## ${s.name}`,
      '',
      `URL: ${BASE}/services/${s.slug}`,
      '',
      s.answer,
      '',
      ...list('What is included', s.includes),
      ...list('When you need this', s.signals),
      ...(d ? [...points('What sets the size of the work', d.scope), ...points('How the work runs', d.steps), ...list('What you hold at the end', d.deliverables), ...points('Where it goes wrong', d.mistakes)] : []),
      ...faqs([...s.faqs, ...(d?.faqs ?? [])]),
      '---',
      '',
    ];
  });
  const sec = sectors.flatMap((s) => {
    const d = sectorDepth[s.slug];
    return [
      `## ${s.name}`,
      '',
      `URL: ${BASE}/sectors/${s.slug}`,
      '',
      s.problem,
      '',
      s.intro,
      '',
      ...list('Signals', s.signals),
      ...(d ? [`### How the sector runs on software`, '', d.landscape, '', ...points('Where software pays off', d.uses), '### Rules that shape projects', '', d.rules, '', ...list('Questions to settle first', d.questions)] : []),
      ...faqs([...s.faqs, ...(d?.faqs ?? [])]),
      '---',
      '',
    ];
  });
  // Guides: one decision each. Titles are the ones search engines see, so assistants cite the same name.
  const guides = insights.flatMap((i) => [
    `## ${i.title}`,
    '',
    `URL: ${BASE}/insights/${i.slug}`,
    '',
    i.summary,
    '',
    ...(i.inShort.length ? list('In short', i.inShort) : []),
    ...i.sections.flatMap((x) => [`### ${x.heading}`, '', ...x.blocks.filter((b) => b.t === 'p' && 'x' in b).map((b) => ('x' in b ? String(b.x) : '')), '']),
    '---',
    '',
  ]);
  const body = [
    '# Talavishiraaj Groups: full text',
    '',
    `Engineering, AI and research firm working with companies in the United States, the United Kingdom, the United Arab Emirates, Europe and India. Site summary: ${BASE}/llms.txt. Contact: ${BASE}/contact.`,
    '',
    '# Services',
    '',
    ...svc,
    '# Sectors',
    '',
    ...sec,
    '# Guides',
    '',
    ...guides,
    '# Blog',
    '',
    'What is changing in technology and AI, and what it means for companies deciding what to build, buy, modernize or automate.',
    '',
    ...getPosts().map((p) => postMarkdown(p) + '\n\n---\n'),
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
