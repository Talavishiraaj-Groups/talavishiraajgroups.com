import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/content/service-catalog';
import { servicesIn } from '@/content/service-catalog';
import { capabilityBySlug } from '@/content/capabilities';
import { cases } from '@/content/cases';
import { insightBySlug } from '@/content';
import { getPosts } from '@/lib/blog';
import { Crumbs } from '@/components/PageHero';
import { Accordion } from '@/components/ui';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd, BASE, breadcrumbLd, faqLd } from '@/lib/schema';
import { serviceDepth } from '@/content/depth';
import { inSentence } from '@/lib/text';
import { ListSection, PointsSection } from '@/components/depth';

/** Plural noun phrase for headings where "<name> projects" reads badly. */
const TOPIC: Record<string, string> = {
  'dedicated-engineering-team': 'embedded engineering teams',
  'research-and-feasibility-studies': 'feasibility studies',
  'operations-dashboards': 'dashboard projects',
  'governance-and-risk-frameworks': 'governance frameworks',
  'social-media-marketing': 'B2B social media programs',
  'seo-and-aeo': 'SEO and AEO programs',
  'demand-generation-and-outbound': 'demand generation programs',
  'delivery-and-vendor-management': 'multi vendor projects',
  'market-entry-planning': 'market entry plans',
  'ai-strategy-and-use-case-assessment': 'AI use case assessments',
  'system-rollout-and-migration': 'system rollouts',
};

/** One named service: plain answer first, then scope, signals, proof, reading and an enquiry form set to this service. */
export function ServiceView({ s }: { s: Service }) {
  const area = capabilityBySlug(s.area)!;
  const proof = s.caseStudy ? cases.find((c) => c.slug === s.caseStudy) : undefined;
  const all = getPosts();
  const posts = (s.posts ?? []).map((slug) => all.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p);
  const insights = (s.insights ?? []).map((slug) => insightBySlug(slug)).filter((i): i is NonNullable<typeof i> => !!i);
  const siblings = servicesIn(s.area).filter((x) => x.slug !== s.slug);
  const d = serviceDepth[s.slug];
  const faqs = d ? [...s.faqs, ...d.faqs] : s.faqs;
  const topic = TOPIC[s.slug] ?? `${inSentence(s.name)} projects`;

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.name,
            serviceType: s.name,
            description: s.description,
            url: `${BASE}/services/${s.slug}`,
            provider: { '@type': 'Organization', name: 'Talavishiraaj Groups', url: BASE },
            areaServed: ['United States', 'United Kingdom', 'United Arab Emirates', 'Europe', 'India'],
          },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: area.name, path: `/services/${area.slug}` },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
          faqLd(faqs),
        ]}
      />

      <section className="pt-32 md:pt-36">
        <div className="wrap">
          <Crumbs items={[{ href: '/services', label: 'Services' }, { href: `/services/${area.slug}`, label: area.name }, { label: s.name }]} />
          <div className="mt-10 max-w-4xl">
            <p className="text-sm text-muted">
              Part of <Link href={`/services/${area.slug}`} className="underline underline-offset-4 hover:text-signal">{area.name}</Link>
            </p>
            <h1 className="mt-4 text-h1 font-medium">{s.name}</h1>
            <div className="mt-8 rounded-3xl border border-line bg-white p-6 md:p-8">
              <p className="text-[13px] text-signal">In short</p>
              <p className="mt-3 text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed tracking-tight">{s.answer}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#enquire" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white hover:bg-ink">
                Describe your project
              </a>
              <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-full border border-ink/20 px-6 text-[15px] hover:border-ink">
                Book a call
              </Link>
              {s.tool && (
                <Link href={s.tool.href} className="inline-flex min-h-[48px] items-center rounded-full border border-ink/20 px-6 text-[15px] hover:border-ink">
                  Free tool: {s.tool.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-medium">What is included</h2>
          </div>
          <ul className="lg:col-span-7">
            {s.includes.map((w, i) => (
              <li key={w} className="flex items-baseline gap-6 border-t border-line py-4 last:border-b">
                <span className="w-8 text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg tracking-tight">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper2/70 py-16 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-medium">When you need this</h2>
            <p className="mt-4 text-[15px] text-muted">{area.when}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {s.signals.map((x) => (
              <p key={x} className="rounded-3xl border border-line bg-white p-6 text-[17px] leading-snug tracking-tight">{x}</p>
            ))}
          </div>
        </div>
      </section>

      {d && (
        <>
          <PointsSection title={`What sets the size of ${topic}`} points={d.scope} />
          <PointsSection tinted title={`How we run ${topic}`} points={d.steps} />
          <ListSection title="What you hold when we finish" items={d.deliverables} />
          <PointsSection tinted title={`Where ${topic} go wrong`} points={d.mistakes} />
        </>
      )}

      {proof && (
        <section className="wrap py-16">
          <Link href={`/case-studies/${proof.slug}`} className="group block rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl md:p-10">
            <p className="text-[13px] text-muted">Work we have done</p>
            <div className="mt-4 flex items-start justify-between gap-6">
              <div>
                <h2 className="text-2xl font-medium tracking-tight group-hover:text-signal">{proof.title}</h2>
                <p className="mt-2 text-[15px] text-muted">Result: {proof.result}</p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-3xl font-medium text-signal">{proof.metric.value}</div>
                <div className="max-w-[180px] text-xs text-muted">{proof.metric.label}</div>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-medium">Questions buyers ask</h2>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {(posts.length > 0 || insights.length > 0) && (
        <section className="border-t border-line py-16">
          <div className="wrap max-w-4xl">
            <p className="text-[13px] text-muted">Read before you decide</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {posts.map((m) => (
                <li key={m.slug}>
                  <Link href={`/blog/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                    <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                  </Link>
                </li>
              ))}
              {insights.map((m) => (
                <li key={m.slug}>
                  <Link href={`/insights/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                    <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="enquire" className="scroll-mt-28 bg-paper2/70 py-16 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-medium">Tell us about the work</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Describe what you need. We reply within one business day with how we would approach it, including when the answer is not to build anything.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm service={s.name} />
          </div>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="border-t border-line py-16">
          <div className="wrap">
            <p className="mb-6 text-[13px] text-muted">More in {area.name}</p>
            <div className="flex flex-wrap gap-2">
              {siblings.map((o) => (
                <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-full border border-ink/15 px-4 py-2 text-sm transition-colors hover:border-signal hover:bg-signal hover:text-white">
                  {o.name}
                </Link>
              ))}
              <Link href="/services" className="rounded-full px-4 py-2 text-sm text-signal">All services →</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
