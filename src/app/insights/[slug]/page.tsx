import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights, insightBySlug } from '@/content';
import { capabilityByName } from '@/content/capabilities';
import { Blocks } from '@/components/Blocks';
import { Crumbs } from '@/components/PageHero';
import { Cover, ReadingProgress, Toc } from '@/components/insights';
import { Reveal, SplitWords } from '@/components/motion';
import { CtaBand, Eyebrow } from '@/components/ui';
import { JsonLd, articleLd, breadcrumbLd, faqLd } from '@/lib/schema';
import { withLegacySeo } from '@/lib/seo';
import { getPosts } from '@/lib/blog';
import { serviceBySlug } from '@/content/service-catalog';
import { ReadNudge } from '@/components/ReadNudge';

// Hand-picked next reads for each insight: the blog posts and the calculator on the same decision.
// Readers who land here from search used to reach the end and leave; this gives them the next step.
const SW = { href: '/resources/software-development-cost-calculator', label: 'Software cost calculator' };
const AI = { href: '/resources/ai-integration-cost-calculator', label: 'AI integration cost calculator' };
const ROI = { href: '/resources/roi-payback-calculator', label: 'ROI and payback calculator' };
const READY = { href: '/resources/ai-production-readiness-checklist', label: 'AI production readiness checklist' };
const NEXT: Record<string, { posts: string[]; tool?: { href: string; label: string } }> = {
  'why-ai-prototypes-stall-before-production': { posts: ['prebuilt-ai-agents-vs-custom', 'how-to-measure-ai-roi', 'ai-agent-security-risks'], tool: READY },
  'when-workflow-automation-is-worth-engineering': { posts: ['how-to-measure-ai-roi', 'prebuilt-ai-agents-vs-custom', 'ai-chatbot-cost-for-business'], tool: ROI },
  'do-you-need-data-engineering': { posts: ['data-migration-risks', 'erp-integration-cost', 'how-to-measure-ai-roi'], tool: SW },
  'what-ai-integration-costs': { posts: ['ai-chatbot-cost-for-business', 'prebuilt-ai-agents-vs-custom', 'how-to-measure-ai-roi'], tool: AI },
  'what-is-ai-readiness': { posts: ['how-to-measure-ai-roi', 'ai-agent-security-risks', 'prebuilt-ai-agents-vs-custom'], tool: READY },
  'what-is-vendor-lock-in': { posts: ['fireworks-ai-breach-ai-vendor-security', 'microsoft-365-outage-teardown', 'data-migration-risks'], tool: SW },
  'why-ai-projects-fail': { posts: ['how-to-measure-ai-roi', 'prebuilt-ai-agents-vs-custom', 'ai-agent-liability'], tool: READY },
  'how-to-choose-a-software-development-partner': { posts: ['freelance-developer-vs-agency', 'how-to-choose-a-product-development-firm', 'logistics-software-development-cost'], tool: SW },
  'legacy-system-modernization': { posts: ['data-migration-risks', 'erp-implementation-mistakes', 'microsoft-365-outage-teardown'], tool: SW },
  'supply-chain-visibility': { posts: ['logistics-software-development-cost', 'erp-integration-cost', 'data-migration-risks'], tool: SW },
  'healthcare-interoperability': { posts: ['healthcare-software-development-cost', 'data-migration-risks', 'ai-agent-security-risks'], tool: SW },
  'iot-device-management': { posts: ['hardware-prototype-cost', 'how-to-choose-a-product-development-firm'] },
  'erp-integration': { posts: ['erp-integration-cost', 'erp-implementation-mistakes', 'data-migration-risks'], tool: SW },
  'document-processing-automation': { posts: ['how-to-measure-ai-roi', 'prebuilt-ai-agents-vs-custom', 'ai-chatbot-cost-for-business'], tool: ROI },
  'how-to-evaluate-an-ai-consulting-firm': { posts: ['how-to-measure-ai-roi', 'prebuilt-ai-agents-vs-custom', 'freelance-developer-vs-agency'], tool: AI },
};

/** The one service page each guide hands over to, so the guide explains the decision and the service page sells the work. */
const SERVICE: Record<string, string> = {
  'why-ai-prototypes-stall-before-production': 'ai-prototype-to-production',
  'when-workflow-automation-is-worth-engineering': 'workflow-automation',
  'do-you-need-data-engineering': 'data-engineering',
  'what-ai-integration-costs': 'ai-chatbot-development',
  'what-is-ai-readiness': 'ai-strategy-and-use-case-assessment',
  'what-is-vendor-lock-in': 'web-application-development',
  'why-ai-projects-fail': 'ai-strategy-and-use-case-assessment',
  'how-to-choose-a-software-development-partner': 'dedicated-engineering-team',
  'legacy-system-modernization': 'legacy-system-modernization',
  'supply-chain-visibility': 'operations-dashboards',
  'healthcare-interoperability': 'api-and-systems-integration',
  'iot-device-management': 'iot-and-embedded-development',
  'erp-integration': 'api-and-systems-integration',
  'document-processing-automation': 'document-processing-automation',
  'how-to-evaluate-an-ai-consulting-firm': 'ai-strategy-and-use-case-assessment',
};

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = insightBySlug((await params).slug);
  return i ? withLegacySeo(`/insights/${i.slug}`, { title: i.title, description: i.summary.slice(0, 160) }) : {};
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = insightBySlug((await params).slug);
  if (!a) notFound();
  const cap = capabilityByName(a.category);
  const toc = a.sections.map((s) => ({ id: slugify(s.heading), label: s.heading }));
  const plan = NEXT[a.slug];
  const service = serviceBySlug(SERVICE[a.slug] ?? '');
  const posts = getPosts();
  const reads = (plan?.posts ?? []).map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p);
  const more = insights.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 3);

  // Most section headings are questions with the answer directly underneath; expose them as an FAQ for answer engines.
  const qa = a.sections
    .filter((s) => s.heading.trim().endsWith('?'))
    .map((s) => ({ q: s.heading, a: s.blocks.filter((b) => b.t === 'p' && 'x' in b).slice(0, 2).map((b) => ('x' in b ? String(b.x) : '')).join(' ') }))
    .filter((f) => f.a);
  return (
    <>
      <JsonLd
        data={[
          articleLd({ path: `/insights/${a.slug}`, headline: a.title, description: a.summary.slice(0, 300), datePublished: a.published, dateModified: a.updated, section: a.category }),
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: a.title, path: `/insights/${a.slug}` }]),
          faqLd(qa),
        ]}
      />
      <ReadingProgress />
      <article>
        <header className="pt-32 md:pt-40">
          <div className="wrap">
            <Crumbs items={[{ href: '/insights', label: 'Insights' }, { label: a.category }]} />
            <div className="mt-10 grid gap-10 lg:grid-cols-12">
              <h1 className="text-h1 font-medium lg:col-span-9">
                <SplitWords text={a.title} />
              </h1>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <span>{a.readTime}</span>
              {a.published && <span>Published {a.published}</span>}
              {a.updated && <span>Updated {a.updated}</span>}
              <span>Talavishiraaj Groups</span>
            </div>
          </div>
        </header>

        <div className="wrap mt-12">
          <div className="overflow-hidden rounded-3xl border border-line">
            <div className="h-[220px] md:h-[320px] [&>div]:h-full [&>div]:aspect-auto">
              <Cover insight={a} />
            </div>
          </div>
        </div>

        <div className="wrap py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-32">
                <Eyebrow className="mb-5">On this page</Eyebrow>
                <Toc items={toc} />
              </div>
            </aside>
            <div className="lg:col-span-7">
              <p className="text-[clamp(1.25rem,1.8vw,1.5rem)] leading-relaxed tracking-tight text-ink">{a.summary}</p>
              {a.inShort.length > 0 && (
                <Reveal className="my-12 rounded-3xl border border-line bg-white p-8">
                  <Eyebrow className="mb-5">In short</Eyebrow>
                  <ol className="space-y-4">
                    {a.inShort.map((s, i) => (
                      <li key={i} className="flex gap-4 text-[16px] leading-relaxed">
                        <span className="text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}
              <div className="prose-tj">
                {a.sections.map((s) => (
                  <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-28">
                    <h2>{s.heading}</h2>
                    <Blocks blocks={s.blocks} />
                  </section>
                ))}
              </div>
              {a.sources && a.sources.length > 0 && (
                <section aria-label="Sources" className="mt-12 border-t border-line pt-6">
                  <h2 className="text-[15px] font-medium">Sources</h2>
                  <ul className="mt-3 space-y-2 text-[15px] text-muted">
                    {a.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 transition-colors hover:text-signal">
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {(reads.length > 0 || plan?.tool) && (
                <nav aria-label="Read next" className="mt-14">
                  <p className="text-[13px] text-muted">Read next</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {plan?.tool && (
                      <li>
                        <Link href={plan.tool.href} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight text-signal">Free tool: {plan.tool.label}</span>
                          <span aria-hidden className="mt-0.5 text-signal">→</span>
                        </Link>
                      </li>
                    )}
                    {reads.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/blog/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                          <span aria-hidden className="mt-0.5 text-ink/40 group-hover:text-signal">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {service ? (
                <div className="mt-16 rounded-3xl border border-line bg-paper2/60 p-8">
                  <p className="mb-3 text-[13px] text-muted">If you want this done</p>
                  <Link href={`/services/${service.slug}`} className="text-xl font-medium tracking-tight hover:text-signal">
                    {service.name} →
                  </Link>
                  <p className="mt-2 text-[15px] text-muted">{service.short}</p>
                </div>
              ) : cap && (
                <div className="mt-16 rounded-3xl border border-line bg-paper2/60 p-8">
                  <Eyebrow className="mb-3">Where this work sits</Eyebrow>
                  <Link href={`/services/${cap.slug}`} className="text-xl font-medium tracking-tight hover:text-signal">
                    {cap.name} →
                  </Link>
                  <p className="mt-2 text-[15px] text-muted">{cap.summary}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="wrap">
            <Eyebrow className="mb-8">More on {a.category}</Eyebrow>
            <div className="grid gap-6 md:grid-cols-3">
              {more.map((m) => (
                <Link key={m.slug} href={`/insights/${m.slug}`} className="group rounded-3xl border border-line bg-white p-7 transition-shadow hover:shadow-xl">
                  <div className="eyebrow text-muted">{m.readTime}</div>
                  <h3 className="mt-4 text-lg font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ReadNudge next={plan?.tool ? { href: plan.tool.href, label: plan.tool.label } : undefined} ask="/contact" />
      <CtaBand title="Weighing a decision like this one?" body="Describe the situation and we will tell you how we would approach it." />
    </>
  );
}
