import type { Metadata } from 'next';
import { INCIDENT_GUIDE, inIncidentGuide } from '@/content/incidents';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { Crumbs } from '@/components/PageHero';
import { ReadingProgress, Toc } from '@/components/insights';
import { AskAuthor } from '@/components/AskAuthor';
import { AuthorBox } from '@/components/AuthorBox';
import { SubscribeBox } from '@/components/SubscribeBox';
import { formatDate, getPost, getPosts, localVersionsOf } from '@/lib/blog';
import { AUTHOR, authorLd } from '@/lib/author';
import { kindOf, type PostKind } from '@/lib/post-kind';
import { withLegacySeo } from '@/lib/seo';
import { serviceBySlug } from '@/content/service-catalog';

const BASE = 'https://www.talavishiraajgroups.com';

export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const local = localVersionsOf(p.slug);
  return withLegacySeo(`/blog/${p.slug}`, {
    // Search results cut titles at about 60 characters; drop the brand suffix when it would push past that.
    title: `${p.title} | Talavishiraaj Groups`.length > 60 ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: {
      canonical: `/blog/${p.slug}`,
      types: { 'text/markdown': `/blog/${p.slug}.md` },
      // When local-language versions exist, tell search engines which one to show in which language.
      ...(local.length
        ? { languages: { en: `/blog/${p.slug}`, ...Object.fromEntries(local.map((v) => [v.lang, `/${v.lang}/blog/${v.slug}`])), 'x-default': `/blog/${p.slug}` } }
        : {}),
    },
    authors: [{ name: p.author, ...(p.author === AUTHOR.name ? { url: AUTHOR.path } : {}) }],
    keywords: p.keyword ? [p.keyword, ...p.tags] : p.tags,
    openGraph: { type: 'article', publishedTime: p.date, modifiedTime: p.updated || p.date, tags: p.tags, images: [{ url: `${BASE}/blog/${p.slug}/opengraph-image`, width: 1200, height: 630, alt: p.title }] },
    twitter: { images: [`${BASE}/blog/${p.slug}/opengraph-image`] },
  });
}

/** Closing box by the service a post leads to (its first /services/ link), so an ERP or hardware post does not end on an AI question. */
const CLOSERS: Record<string, { title: string; body: string; label: string }> = {
  'technology-and-engineering': { title: 'Planning a software or systems build?', body: 'Describe what you need built or connected and we will tell you how we would approach it, including when the answer is to buy instead.', label: 'Technology and engineering' },
  'artificial-intelligence-and-automation': { title: 'Have an AI decision on the table?', body: 'Describe the situation and we will tell you how we would approach it, including when AI is not the answer.', label: 'AI and automation' },
  'product-engineering-and-rd': { title: 'Taking a product from idea to prototype?', body: 'Describe the device or product and where it stands, and we will tell you how we would take it to a working, testable prototype.', label: 'Product engineering and R&D' },
  'business-and-operating-systems': { title: 'Changing how your operation runs?', body: 'Describe the systems and the bottleneck, and we will tell you where we would start, before anyone commits to new software.', label: 'Business and operating systems' },
  'growth-and-market-enablement': { title: 'Want revenue that repeats?', body: 'Describe how you win work today and we will tell you which part of the system we would fix first.', label: 'Growth and market enablement' },
  'implementation-and-delivery': { title: 'Have a plan that is not moving?', body: 'Describe the plan and where it is stuck, and we will tell you how we would get it delivered.', label: 'Implementation and delivery' },
};
const closerFor = (html: string) => {
  const slug = html.match(/href="\/services\/([a-z-]+)"/)?.[1];
  const c = slug ? CLOSERS[slug] : undefined;
  return c ? { ...c, href: `/services/${slug}` } : null;
};

/** Named services a post leads to, by its tags and slug. Contextual links from posts are how search
 * engines find and rank the service pages, which otherwise sit two clicks deep. */
const SERVICE_RULES: [RegExp, string][] = [
  [/ai chatbot/, 'ai-chatbot-development'],
  [/ai agent/, 'ai-agent-development'],
  [/ai strategy|roi|ai vendors/, 'ai-strategy-and-use-case-assessment'],
  [/ai models|ai research|openai/, 'ai-prototype-to-production'],
  [/security|vendor risk|breach|post-quantum/, 'application-security'],
  [/erp/, 'crm-and-erp-implementation'],
  [/integration/, 'api-and-systems-integration'],
  [/migration|implementation/, 'system-rollout-and-migration'],
  [/modernization|technical-debt/, 'legacy-system-modernization'],
  [/hardware|pcb|product development/, 'hardware-product-development'],
  [/iot/, 'iot-and-embedded-development'],
  [/maintenance|manufacturing/, 'machine-learning-and-forecasting'],
  [/outage|resilience|devops/, 'governance-and-risk-frameworks'],
  [/operations|supply chain|logistics/, 'operations-dashboards'],
  [/healthcare|insurance|ecommerce|software-development-cost|build vs buy|vendor choice/, 'web-application-development'],
];
const servicesFor = (tags: string[], slug: string) => {
  const t = `${tags.join(' ')} ${slug}`.toLowerCase();
  const svc = [...new Set(SERVICE_RULES.filter(([r]) => r.test(t)).map(([, s]) => s))].slice(0, 3).map((s) => serviceBySlug(s)).filter((s): s is NonNullable<typeof s> => !!s);
  return svc.map((s) => ({ href: `/services/${s.slug}`, label: s.name }));
};

/** The free calculator that fits a post, shown in the mid-article box. */
// Proof beside the ask: readers who just got their answer decide on evidence, so the closing box
// names the case study closest to the post's subject (anonymized work we actually did).
const proofFor = (tags: string[]) => {
  const t = tags.map((x) => x.toLowerCase()).join(' ');
  if (/ai agents|ai chatbots|build vs buy/.test(t)) return { href: '/case-studies/decision-heavy-workflow-automation', label: 'Automating decision-heavy internal workflows' };
  if (/ai strategy|roi|ai models|ai vendors|ai research/.test(t)) return { href: '/case-studies/ai-workflow-notebook-to-production', label: 'Taking an AI workflow from notebook to production' };
  if (/logistics|operations|erp/.test(t)) return { href: '/case-studies/live-operations-visibility-layer', label: 'Building an AI-assisted live operations layer' };
  return { href: '/case-studies', label: 'See the projects we have written up' };
};

const toolFor = (html: string, tags: string[]) => {
  const t = tags.map((x) => x.toLowerCase());
  if (t.some((x) => x.includes('roi')) || html.includes('/resources/roi-payback-calculator'))
    return { href: '/resources/roi-payback-calculator', label: 'ROI and payback calculator', line: 'Put in the cost and the hours saved, and see how many months it takes to pay back.' };
  const svc = html.match(/href="\/services\/([a-z-]+)"/)?.[1];
  if (svc === 'artificial-intelligence-and-automation')
    return { href: '/resources/ai-integration-cost-calculator', label: 'AI integration cost calculator', line: 'Three questions: the build range for a company your size, the integration share and the three year total.' };
  if (svc === 'technology-and-engineering' || svc === 'business-and-operating-systems' || svc === 'implementation-and-delivery' || t.includes('cost'))
    return { href: '/resources/software-development-cost-calculator', label: 'Software development cost calculator', line: 'Three questions: the build range for your project, yearly maintenance and the three year total.' };
  return undefined;
};

/** Splits the post body before its third section heading (or second, for short posts), where the mid-article box goes. */
const splitBody = (html: string) => {
  const at: number[] = [];
  let i = -1;
  while ((i = html.indexOf('<h2', i + 1)) >= 0) at.push(i);
  const cut = at[2] ?? at[1];
  return cut ? [html.slice(0, cut), html.slice(cut)] : [html, ''];
};

const ld = (o: object) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const url = `${BASE}/blog/${p.slug}`;
  const closer = closerFor(p.html);
  const local = localVersionsOf(p.slug);
  const all = getPosts();
  const related = all
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, score: x.tags.filter((t) => p.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ x }) => x);

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author:
      p.author === 'Dhiraj T H'
        ? authorLd
        : { '@type': 'Organization', name: p.author, url: BASE, '@id': `${BASE}/#org` },
    publisher: { '@type': 'Organization', '@id': `${BASE}/#org`, name: 'Talavishiraaj Groups', logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    about: p.keyword,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    keywords: [p.keyword, ...p.tags].filter(Boolean).join(', '),
    wordCount: p.words,
    citation: p.sources.map((s) => s.url),
  };
  const faq = p.faq.length
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ],
  };

  const kind = kindOf(p);
  const tool = toolFor(p.html, p.tags);

  const byline = (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
              {p.author === 'Dhiraj T H' ? (
                <Link href={AUTHOR.path} rel="author" className="inline-flex items-center gap-2 text-ink hover:text-signal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/dhiraj-th-founder.jpg" alt="" width={24} height={24} className="h-6 w-6 rounded-full object-cover" />
                  Dhiraj T H, Founder
                </Link>
              ) : (
                <span>{p.author}</span>
              )}
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.updated && <span>Updated {formatDate(p.updated)}</span>}
              <span>{p.readTime}</span>
              {local.map((v) => (
                <Link key={v.lang} href={`/${v.lang}/blog/${v.slug}`} hrefLang={v.lang} lang={v.lang} className="text-signal hover:underline">
                  {v.lang === 'de' ? 'Auf Deutsch lesen' : 'Leer en español'}
                </Link>
              ))}
            </div>
  );
  const answerCard = p.answer && (
    <div className="rounded-3xl border border-line bg-white p-6 md:p-8">
      <p className="text-[13px] text-signal">The short answer</p>
      <p className="mt-3 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed tracking-tight">{p.answer}</p>
    </div>
  );
  const cover = (
    <div className="overflow-hidden rounded-[28px] border border-line">
      <BlogCover post={p} />
    </div>
  );
  const crumbTrail = <Crumbs items={[{ href: '/blog', label: 'Blog' }, { label: p.tags[0] || 'Post' }]} />;

  // Each kind opens on the thing its reader came for. The title and the answer stay on the first screen in all of them.
  const headers: Record<PostKind, React.ReactNode> = {
    guide: (
      <div className="wrap">
        {crumbTrail}
        <h1 className="mt-8 max-w-5xl text-h1 font-medium md:mt-10">{p.title}</h1>
        <div className="mt-8">{byline}</div>
        <div className="mt-8 max-w-3xl md:mt-10">{answerCard}</div>
        <div className="mt-10 md:mt-12">{cover}</div>
      </div>
    ),
    cost: (
      <div className="wrap">
        {crumbTrail}
        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h1 className="text-h1 font-medium">{p.title}</h1>
            <div className="mt-8">{byline}</div>
            <div className="mt-8">{answerCard}</div>
          </div>
          <div className="lg:col-span-5">
            {cover}
            {tool && (
              <Link href={tool.href} className="group mt-4 flex items-start justify-between gap-4 rounded-3xl border border-line bg-white p-6 transition-colors hover:border-signal">
                <span>
                  <span className="block text-[17px] font-medium tracking-tight group-hover:text-signal">Work out your own number</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted">{tool.label}, free and without sign-up.</span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
              </Link>
            )}
          </div>
        </div>
      </div>
    ),
    news: (
      <div className="wrap">
        <div className="mx-auto max-w-3xl">
          {crumbTrail}
          <h1 className="mt-8 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.035em]">{p.title}</h1>
          {p.answer && <p className="mt-7 border-l-2 border-signal pl-5 text-[clamp(1.1rem,1.7vw,1.35rem)] leading-relaxed tracking-tight md:pl-6">{p.answer}</p>}
          <div className="mt-8 border-y border-line py-4">{byline}</div>
        </div>
      </div>
    ),
    data: (
      <div className="wrap">
        {crumbTrail}
        <div className="mt-8 overflow-hidden rounded-[28px] border border-line bg-white md:mt-10">
          <div className="p-6 md:p-12">
            <h1 className="max-w-4xl text-h1 font-medium">{p.title}</h1>
            {p.answer && <p className="mt-7 max-w-3xl text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed tracking-tight text-ink/80">{p.answer}</p>}
            <div className="mt-8">{byline}</div>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line bg-paper2/60 px-6 py-4 text-[14px] md:px-12">
            {p.sources.length > 0 && <a href="#sources" className="text-signal underline-offset-4 hover:underline">{p.sources.length} sources, all linked</a>}
            {p.faq.length > 0 && <a href="#questions" className="text-signal underline-offset-4 hover:underline">Questions people ask</a>}
            {p.tags.includes('Statistics') && <a href="#cite" className="text-signal underline-offset-4 hover:underline">How to cite this page</a>}
          </div>
        </div>
      </div>
    ),
  };

  const [first, rest] = splitBody(p.html);
  const body = (
    <>
      <div className="prose-tj" dangerouslySetInnerHTML={{ __html: first }} />
      {rest && <AskAuthor title={p.title} tool={kind === 'cost' ? undefined : tool} />}
      {rest && <div className="prose-tj" dangerouslySetInnerHTML={{ __html: rest }} />}
    </>
  );

  const enquiry = (
    <div className="my-14 rounded-3xl bg-ink p-8 text-paper md:p-10">
                <p className="text-2xl font-medium tracking-tight">{closer?.title ?? 'Have a decision like this on the table?'}</p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-paper/65">{closer?.body ?? 'Describe the situation and we will tell you how we would approach it.'}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/contact" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
                    Describe your situation <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-full border border-paper/25 px-6 text-[15px] transition-colors hover:border-paper">
                    Book a call
                  </Link>
                </div>
                {(() => {
                  const pr = proofFor(p.tags);
                  return (
                    <p className="mt-6 text-[14px] text-paper/65">
                      Related work:{' '}
                      <Link href={pr.href} className="text-paper underline underline-offset-4 hover:text-signal">
                        {pr.label}
                      </Link>
                    </p>
                  );
                })()}
                {(() => {
                  const links = [...(closer ? [{ href: closer.href, label: closer.label }] : []), ...servicesFor(p.tags, p.slug)].slice(0, 3);
                  return links.length > 0 ? (
                    <p className="mt-3 text-[14px] text-paper/65">
                      How we help:{' '}
                      {links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && ', '}
                          <Link href={l.href} className="text-paper underline underline-offset-4 hover:text-signal">
                            {l.label}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : null;
                })()}
              </div>
  );
  const readNext = related.length > 0 && (
    <nav aria-label="Read next" className="mb-14">
                  <p className="text-[13px] text-muted">Read next</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {inIncidentGuide(p.slug) && (
                      <li>
                        <Link href={INCIDENT_GUIDE.path} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">Vendor outage or data breach: what to do first</span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                        </Link>
                      </li>
                    )}
                    {related.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/blog/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
  );
  const subscribe = (
    <div className="mb-14">
      <SubscribeBox where={`/blog/${p.slug}`} />
    </div>
  );
  const questions = p.faq.length > 0 && (
    <section className="prose-tj mb-14 scroll-mt-28" id="questions">
                  <h2>Questions people ask</h2>
                  {p.faq.map((f) => (
                    <div key={f.q} className="border-t border-line py-5">
                      <h3 className="!mt-0">{f.q}</h3>
                      <p className="!mb-0">{f.a}</p>
                    </div>
                  ))}
                </section>
  );
  const sourceList = p.sources.length > 0 && (
    <section id="sources" className="my-14 scroll-mt-28 border-t border-line pt-8">
                  <p className="text-[13px] text-muted">Sources</p>
                  <ol className="mt-4 space-y-2 text-[14px] leading-relaxed">
                    {p.sources.map((s, i) => (
                      <li key={s.url} className="flex gap-3">
                        <span className="text-muted">{i + 1}.</span>
                        <a href={s.url} target="_blank" rel="noopener nofollow" className="underline decoration-ink/20 underline-offset-4 hover:text-signal">
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
  );
  const cite = p.tags.includes('Statistics') && (
    <section className="my-14 scroll-mt-28 rounded-2xl border border-line bg-paper2/60 p-6" id="cite">
                  <p className="text-[13px] text-muted">Cite this page</p>
                  <p className="mt-2 text-[14px] leading-relaxed">
                    Every figure above links to its original source, so you can quote it with confidence. If you use these numbers, please cite: Talavishiraaj Groups, &ldquo;{p.title},&rdquo; published {formatDate(p.date)}, {`${BASE}/blog/${p.slug}`}
                  </p>
                </section>
  );
  const endings: Record<PostKind, React.ReactNode> = {
    guide: <>{enquiry}{questions}{readNext}{sourceList}{subscribe}</>,
    cost: <><div className="h-10" />{questions}{enquiry}{readNext}{sourceList}{subscribe}</>,
    news: <>{sourceList}{questions}{enquiry}{readNext}{subscribe}</>,
    data: <>{sourceList}{cite}{questions}{readNext}{enquiry}{subscribe}</>,
  };
  const after = (
    <>
      {endings[kind]}
      {p.author === AUTHOR.name && <AuthorBox />}
      {p.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-muted">{t}</span>
                  ))}
                </div>
      )}
    </>
  );
  const side = (
    <aside className={`hidden lg:col-span-3 lg:block ${kind === 'cost' ? 'lg:order-2 lg:col-start-10' : ''}`}>
      <div className="sticky top-32">
        <p className="mb-5 text-[13px] text-muted">On this page</p>
        <Toc items={p.toc} />
      </div>
    </aside>
  );
  const inlineContents = p.toc.length > 0 && (
    <nav aria-label="In this post" className="mb-12">
      <p className="text-[15px] font-medium">In this post</p>
      <ul className={`mt-3 grid gap-x-8 border-t border-line ${kind === 'data' ? 'md:grid-cols-2' : ''}`}>
        {p.toc.map((t) => (
          <li key={t.id} className="border-b border-line">
            <a href={`#${t.id}`} className="block py-2.5 text-[15px] leading-snug text-ink/80 hover:text-signal">{t.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(article)} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faq)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbs)} />
      <ReadingProgress />
      <article>
        {/* Built so a visitor from search sees the title and the answer on the first screen, with nothing animating in. */}
        <header className="pt-28 md:pt-40">{headers[kind]}</header>
        <div className="wrap py-12 md:py-16">
          {kind === 'news' || kind === 'data' ? (
            <div className={`mx-auto min-w-0 ${kind === 'data' ? 'max-w-4xl' : 'max-w-3xl'}`}>
              {kind === 'data' && inlineContents}
              {body}
              {after}
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-12">
              {side}
              <div className={`min-w-0 ${kind === 'cost' ? 'lg:order-1 lg:col-span-8' : 'lg:col-span-7'}`}>
                {body}
                {after}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
