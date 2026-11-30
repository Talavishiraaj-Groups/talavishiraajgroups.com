import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { renderVisual } from './blog-visuals';

marked.use({
  renderer: {
    code(token) {
      return renderVisual((token.lang || '').trim(), token.text) ?? false;
    },
  },
});

/**
 * Blog posts are Markdown files in content/blog (English), content/blog-de (German) and content/blog-es (Spanish). Files starting with "_" are ignored.
 * A local-language post that is a version of an English one names it in `translationOf`, which links the two for search engines (hreflang).
 * See BLOG_WRITING_GUIDE.md for the frontmatter fields and the writing rules.
 */
export type Lang = 'en' | 'de' | 'es';
/** Languages other than English, each published under /<lang>/blog. */
export const LOCAL_LANGS = ['de', 'es'] as const;
export type LocalLang = (typeof LOCAL_LANGS)[number];

export type Post = {
  slug: string;
  lang: Lang;
  /** For a local-language post: the English slug it is a version of, if any. */
  translationOf?: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  keyword?: string;
  answer: string;
  faq: { q: string; a: string }[];
  sources: { title: string; url: string }[];
  cover?: { motif?: string; palette?: string };
  html: string;
  markdown: string;
  toc: { id: string; label: string }[];
  words: number;
  readTime: string;
};

const DIRS: Record<Lang, string> = {
  en: path.join(process.cwd(), 'content', 'blog'),
  de: path.join(process.cwd(), 'content', 'blog-de'),
  es: path.join(process.cwd(), 'content', 'blog-es'),
};
const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function load(file: string, lang: Lang): Post {
  const raw = fs.readFileSync(path.join(DIRS[lang], file), 'utf8');
  const { data, content } = matter(raw);
  const toc: Post['toc'] = [];
  let html = marked.parse(content, { async: false, gfm: true }) as string;
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const id = slugify(inner);
    toc.push({ id, label: inner.replace(/<[^>]+>/g, '') });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  // External links open in a new tab and pass no referrer weight.
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener nofollow"');
  const words = content.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  const updated = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : data.updated ? String(data.updated) : undefined;
  return {
    slug: file.replace(/\.md$/, ''),
    lang,
    translationOf: data.translationOf ? String(data.translationOf) : undefined,
    title: String(data.title),
    description: String(data.description),
    date,
    updated,
    author: String(data.author || 'Dhiraj T H'),
    tags: (data.tags as string[]) || [],
    keyword: data.keyword ? String(data.keyword) : undefined,
    answer: String(data.answer || ''),
    faq: (data.faq as Post['faq']) || [],
    sources: (data.sources as Post['sources']) || [],
    cover: (data.cover as Post['cover']) || undefined,
    html,
    markdown: content.trim(),
    toc,
    words,
    readTime:
      lang === 'de'
        ? `${Math.max(3, Math.round(words / 200))} Min. Lesezeit`
        : lang === 'es'
          ? `${Math.max(3, Math.round(words / 210))} min de lectura`
          : `${Math.max(3, Math.round(words / 220))} min read`,
  };
}

const cache: Partial<Record<Lang, Post[]>> = {};
export function getPosts(lang: Lang = 'en'): Post[] {
  const hit = cache[lang];
  if (hit && process.env.NODE_ENV === 'production') return hit;
  if (!fs.existsSync(DIRS[lang])) return [];
  const today = new Date().toISOString().slice(0, 10);
  const posts = fs
    .readdirSync(DIRS[lang])
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => load(f, lang))
    .filter((p) => p.date <= today)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  cache[lang] = posts;
  return posts;
}

export const getPost = (slug: string, lang: Lang = 'en') => getPosts(lang).find((p) => p.slug === slug);

/** Local-language versions of an English post (German, Spanish), where they exist. */
export const localVersionsOf = (enSlug: string) =>
  LOCAL_LANGS.flatMap((l) => getPosts(l).filter((p) => p.translationOf === enSlug));

export const formatDate = (d: string, lang: Lang = 'en') =>
  new Date(d + 'T00:00:00Z').toLocaleDateString(lang === 'de' ? 'de-DE' : lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const BASE = 'https://www.talavishiraajgroups.com';

/** A post as clean Markdown for AI assistants and agents: answer first, then the article, FAQ and sources. */
export function postMarkdown(p: Post) {
  const plainVisuals = p.markdown.replace(/```(chart|stats|steps|flow|compare|timeline)\n([\s\S]*?)```/g, (_, kind: string, json: string) => {
    try {
      const d = JSON.parse(json);
      if (kind === 'chart') return [d.title && `${d.title}:`, ...(d.data || []).map((r: { label: string; value: number }) => `- ${r.label}: ${d.unit ?? ''}${r.value}${d.suffix ?? ''}`), d.note && `(${d.note})`].filter(Boolean).join('\n');
      if (kind === 'stats') return (d as { value: string; label: string }[]).map((x) => `- ${x.value}: ${x.label}`).join('\n');
      if (kind === 'flow')
        return [d.title && `${d.title}:`, (d.nodes || []).map((n: { label: string; note?: string }) => n.label + (n.note ? ` (${n.note})` : '')).join(' -> '), d.note && `(${d.note})`].filter(Boolean).join('\n');
      if (kind === 'compare')
        return [
          d.title && `${d.title}:`,
          ...(d.options || []).map((o: { name: string; points?: string[]; best?: boolean }) => `- ${o.name}${o.best ? ' (our pick)' : ''}: ${(o.points || []).join('; ')}`),
          d.verdict && `Verdict: ${d.verdict}`,
        ]
          .filter(Boolean)
          .join('\n');
      if (kind === 'timeline') return [d.title && `${d.title}:`, ...(d.items || []).map((t: { when: string; what: string }) => `- ${t.when}: ${t.what}`), d.note && `(${d.note})`].filter(Boolean).join('\n');
      return (d as string[]).map((x, i) => `${i + 1}. ${x}`).join('\n');
    } catch {
      return '';
    }
  });
  const abs = plainVisuals.replace(/\]\(\//g, `](${BASE}/`);
  return [
    `# ${p.title}`,
    '',
    `> ${p.description}`,
    '',
    `Published ${p.date}${p.updated ? `, updated ${p.updated}` : ''} by ${p.author}. Canonical URL: ${BASE}/blog/${p.slug}`,
    '',
    `**Short answer:** ${p.answer}`,
    '',
    abs,
    '',
    p.faq.length ? '## Questions people ask\n\n' + p.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n') : '',
    '',
    p.sources.length ? '## Sources\n\n' + p.sources.map((s) => `- [${s.title}](${s.url})`).join('\n') : '',
    '',
    `Talavishiraaj Groups helps companies decide what to build, buy or automate with AI, and then builds it. Contact: ${BASE}/contact`,
  ].join('\n');
}
