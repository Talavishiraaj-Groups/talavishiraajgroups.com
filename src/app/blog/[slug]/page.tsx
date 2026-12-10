import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { Crumbs } from '@/components/PageHero';
import { ReadingProgress, Toc } from '@/components/insights';
import { CtaBand } from '@/components/ui';
import { AskAuthor } from '@/components/AskAuthor';
import { ReadNudge } from '@/components/ReadNudge';
import { SubscribeBox } from '@/components/SubscribeBox';
import { formatDate, getPost, getPosts, localVersionsOf } from '@/lib/blog';
import { withLegacySeo } from '@/lib/seo';
import { serviceBySlug } from '@/content/service-catalog';
import { sectors } from '@/content';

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
    authors: [{ name: p.author }],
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

/** Named services and sectors a post leads to, by its tags and slug. Contextual links from posts are how search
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
const SECTOR_RULES: [RegExp, string][] = [
  [/healthcare/, 'healthcare'], [/insurance/, 'insurance'], [/logistics|supply chain/, 'supply-chain-logistics'],
  [/manufacturing|maintenance/, 'manufacturing'], [/ecommerce/, 'ecommerce'], [/iot|pcb/, 'iot-connected-devices'],
  [/payments|treasury|exchange/, 'financial-services'],
];
const servicesFor = (tags: string[], slug: string) => {
  const t = `${tags.join(' ')} ${slug}`.toLowerCase();
  const svc = [...new Set(SERVICE_RULES.filter(([r]) => r.test(t)).map(([, s]) => s))].slice(0, 3).map((s) => serviceBySlug(s)).filter((s): s is NonNullable<typeof s> => !!s);
  const sec = [...new Set(SECTOR_RULES.filter(([r]) => r.test(t)).map(([, s]) => s))].slice(0, 2).map((s) => sectors.find((x) => x.slug === s)).filter((s): s is NonNullable<typeof s> => !!s);
  return [...svc.map((s) => ({ href: `/services/${s.slug}`, label: s.name })), ...sec.map((s) => ({ href: `/sectors/${s.slug}`, label: `${s.name} sector` }))];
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
    return { href: '/resources/software-development-cost-calculator', label: 'Software development cost calculator', line: 'Three questions: the 2026 build range for your project, yearly maintenance and the three year total.' };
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
        ? { '@type': 'Person', name: 'Dhiraj T H', jobTitle: 'Founder and Strategy', url: `${BASE}/about`, image: `${BASE}/dhiraj-th-founder.jpg`, worksFor: { '@id': `${BASE}/#org` } }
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(article)} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faq)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbs)} />
      <ReadingProgress />
      <article>
        {/* Built so a visitor from search sees the title and the answer on the first screen, with nothing animating in. */}
        <header className="pt-28 md:pt-40">
          <div className="wrap">
            <Crumbs items={[{ href: '/blog', label: 'Blog' }, { label: p.tags[0] || 'Post' }]} />
            <h1 className="mt-8 max-w-5xl text-h1 font-medium md:mt-10">{p.title}</h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
              {p.author === 'Dhiraj T H' ? (
                <Link href="/about" className="inline-flex items-center gap-2 text-ink hover:text-signal">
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
            {p.answer && (
              <div className="mt-8 max-w-3xl rounded-3xl border border-line bg-white p-6 md:mt-10 md:p-8">
                <p className="text-[13px] text-signal">The short answer</p>
                <p className="mt-3 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed tracking-tight">{p.answer}</p>
              </div>
            )}
          </div>
          <div className="wrap mt-10 md:mt-12">
            <div className="overflow-hidden rounded-[28px] border border-line">
              <BlogCover post={p} />
            </div>
          </div>
        </header>

        <div className="wrap py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-32">
                <p className="mb-5 text-[13px] text-muted">On this page</p>
                <Toc items={p.toc} />
              </div>
            </aside>
            <div className="min-w-0 lg:col-span-7">
              {(() => {
                const [first, rest] = splitBody(p.html);
                return (
                  <>
                    <div className="prose-tj" dangerouslySetInnerHTML={{ __html: first }} />
                    {rest && <AskAuthor title={p.title} tool={toolFor(p.html, p.tags)} />}
                    {rest && <div className="prose-tj" dangerouslySetInnerHTML={{ __html: rest }} />}
                    <ReadNudge next={(() => { const t = toolFor(p.html, p.tags); return t ? { href: t.href, label: 'Try the calculator' } : undefined; })()} ask={rest ? '#ask' : '/contact'} />
                  </>
                );
              })()}

              <div className="my-14 rounded-3xl bg-ink p-8 text-paper md:p-10">
                <p className="text-2xl font-medium tracking-tight">Thinking about this for your own team?</p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-paper/65">Tell us what you are trying to do. We reply within one business day with how we would approach it, including when the answer is not to build anything.</p>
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
                  const links = servicesFor(p.tags, p.slug);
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

              {related.length > 0 && (
                <nav aria-label="Read next" className="mb-14">
                  <p className="text-[13px] text-muted">Read next</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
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
              )}

              <div className="mb-14">
                <SubscribeBox where={`/blog/${p.slug}`} />
              </div>

              {p.faq.length > 0 && (
                <section className="prose-tj" id="questions">
                  <h2>Questions people ask</h2>
                  {p.faq.map((f) => (
                    <div key={f.q} className="border-t border-line py-5">
                      <h3 className="!mt-0">{f.q}</h3>
                      <p className="!mb-0">{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              {p.sources.length > 0 && (
                <section className="mt-12 border-t border-line pt-8">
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
              )}

              {p.tags.includes('Statistics') && (
                <section className="mt-10 rounded-2xl border border-line bg-paper2/60 p-6" id="cite">
                  <p className="text-[13px] text-muted">Cite this page</p>
                  <p className="mt-2 text-[14px] leading-relaxed">
                    Every figure above links to its original source, so you can quote it with confidence. If you use these numbers, please cite: Talavishiraaj Groups, &ldquo;{p.title},&rdquo; updated {formatDate(p.updated || p.date)}, {`${BASE}/blog/${p.slug}`}
                  </p>
                </section>
              )}

              {p.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-muted">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </article>


      {closer ? (
        <CtaBand
          title={closer.title}
          body={closer.body}
          note={
            <>
              Or read how we work: <Link href={closer.href} className="underline underline-offset-4">{closer.label}</Link>
            </>
          }
        />
      ) : (
        <CtaBand title="Have a decision like this on the table?" body="Describe the situation and we will tell you how we would approach it." />
      )}
    </>
  );
}
