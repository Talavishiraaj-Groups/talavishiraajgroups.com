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
import { serviceNotes } from '@/content/service-notes';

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

  // Every area is bought for a different reason, so each opens on a different part of the same material.
  const actions = (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
                <a href="#enquire" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white hover:bg-ink">
                  Describe your project
                </a>
                <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-full border border-ink/20 px-6 text-[15px] hover:border-ink">
                  Book a call
                </Link>
              </div>
      {s.tool && (
        <Link href={s.tool.href} className="mt-5 inline-flex items-center gap-2 text-[15px] text-signal hover:text-ink">
          Free tool: {s.tool.label} <ArrowUpRight className="h-4 w-4" />
        </Link>
      )}
    </>
  );
  const crumbs = <Crumbs items={[{ href: '/services', label: 'Services' }, { href: `/services/${area.slug}`, label: area.name }, { label: s.name }]} />;
  const lead = <p className="mt-6 text-[clamp(1.1rem,1.7vw,1.35rem)] leading-relaxed tracking-tight text-ink/80">{s.answer}</p>;
  /** Title and answer beside a card. */
  const heroWithCard = (label: string, items: string[]) => (
    <section className="pb-8 pt-32 md:pt-36">
      <div className="wrap">
        {crumbs}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h1 className="text-h1 font-medium">{s.name}</h1>
            {lead}
            {actions}
          </div>
          <aside className="rounded-3xl border border-line bg-white p-7 lg:col-span-5">
            <p className="text-[13px] text-signal">{label}</p>
            <ul className="mt-4 space-y-4">
              {items.map((x) => (
                <li key={x} className="flex gap-3 text-[16px] leading-snug tracking-tight">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
  /** Title left, answer right, under a rule. */
  const heroSplit = (
    <section className="pb-8 pt-32 md:pt-36">
      <div className="wrap">
        {crumbs}
        <div className="mt-10 grid gap-x-10 border-t border-ink/15 pt-8 lg:grid-cols-12">
          <h1 className="text-h1 font-medium lg:col-span-5">{s.name}</h1>
          <div className="lg:col-span-7 lg:-mt-5">
            {lead}
            {actions}
          </div>
        </div>
      </div>
    </section>
  );
  const situations = (title: string) => (
    <section className="wrap py-12 md:py-16">
      <h2 className="text-h2 font-medium">{title}</h2>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
        {s.signals.map((x) => (
          <li key={x} className="bg-white p-7 text-[17px] leading-snug tracking-tight">{x}</li>
        ))}
      </ul>
    </section>
  );
  const included = (
    <section className="wrap py-12 md:py-16">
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
  );
  const steps = d && (
    <section className="bg-paper2/70 py-16 md:py-20">
            <div className="wrap">
              <h2 className="text-h2 max-w-3xl font-medium">How we run {topic}</h2>
              <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {d.steps.map((p, i) => (
                  <li key={p.title} className="relative rounded-3xl border border-line bg-white p-6">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-signal text-sm font-medium text-white">{i + 1}</span>
                    <h3 className="mt-5 text-lg font-medium tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
  );
  const handover = d && (
    <section className="wrap py-16 md:py-20">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-h2 font-medium">What you hold when we finish</h2>
                <ul className="mt-8">
                  {d.deliverables.map((x) => (
                    <li key={x} className="flex gap-4 border-t border-line py-4 text-[17px] leading-snug tracking-tight last:border-b">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-h2 font-medium">What sets the size of {topic}</h2>
                <div className="mt-8 space-y-6">
                  {d.scope.map((p) => (
                    <div key={p.title}>
                      <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{p.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
  );
  const mistakes = d && (
    <section className="wrap py-12 md:py-16">
            <div className="rounded-3xl bg-ink p-8 text-paper md:p-12">
              <h2 className="text-h2 font-medium">Where {topic} go wrong</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-3">
                {d.mistakes.map((p) => (
                  <div key={p.title} className="border-t border-paper/20 pt-5">
                    <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-paper/70">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
  const evidence = proof && (
    <section className="wrap py-10">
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
  );
  const questions = (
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
  );
  const reading = (posts.length > 0 || insights.length > 0) && (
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
  );

  const layouts: Record<string, React.ReactNode> = {
    // Is this me, what do I get, how does it run.
    'technology-and-engineering': <>{heroWithCard('This is for you if', s.signals)}{included}{steps}{handover}{mistakes}{evidence}{questions}{reading}</>,
    // Buyers are wary here: what goes wrong and the proof come before the method.
    'artificial-intelligence-and-automation': <>{heroWithCard('What is included', s.includes)}{mistakes}{evidence}{situations('When it makes sense')}{steps}{questions}{handover}{reading}</>,
    // A physical or research process: the stages are the story.
    'product-engineering-and-rd': <>{heroSplit}{steps}{situations('When people call us about this')}{handover}{included}{mistakes}{questions}{reading}</>,
    // Starts from the symptom, then what is left behind.
    'business-and-operating-systems': <>{heroSplit}{situations('What it looks like from inside')}{evidence}{handover}{mistakes}{steps}{included}{questions}{reading}</>,
    // Evidence first, then the questions people ask about marketing.
    'growth-and-market-enablement': <>{heroWithCard('This is for you if', s.signals)}{evidence}{questions}{included}{mistakes}{steps}{handover}{reading}</>,
    // Usually a project already under way: failure points and scope before anything else.
    'implementation-and-delivery': <>{heroWithCard('You may need this when', s.signals)}{mistakes}{handover}{steps}{included}{questions}{reading}</>,
  };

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

      {layouts[s.area]}

      <section id="enquire" className="scroll-mt-28 bg-paper2/70 py-16 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-medium">Tell us about the work</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {serviceNotes[s.slug]?.ask} You get a reply within one business day.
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
