import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { ReadinessArt } from '@/components/illustrations';
import { CtaBand } from '@/components/ui';
import { checklist } from '@/content';
import { withLegacySeo } from '@/lib/seo';

export const metadata: Metadata = withLegacySeo('/resources', {
  title: 'Resources',
  description: 'Reference material our teams actually work from. Published in full, free to copy and adapt. No email required.',
});

export default function ResourcesPage() {
  const total = checklist.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <PageHero
        aside={<div className="fade-up" style={{ animationDelay: '0.5s' }}><ReadinessArt /></div>}
        eyebrow="Resources"
        title="Reference material our teams actually work from"
        italic={['actually']}
        lead="Published in full, free to copy and adapt, and written to be useful whether or not you ever work with us. No email required."
      />
      <section className="wrap pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          <Link href="/resources/ai-production-readiness-checklist" className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl md:grid-cols-2 lg:col-span-2">
            <div className="relative min-h-[260px] border-b border-line bg-paper p-8 md:border-b-0 md:border-r">
                            <div className="relative grid grid-cols-8 gap-2">
                {Array.from({ length: total }).map((_, i) => (
                  <span key={i} className="aspect-square rounded-md border border-line bg-white transition-colors duration-500 group-hover:bg-signal group-hover:border-signal" style={{ transitionDelay: `${i * 15}ms` }} />
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between p-8">
              <div className="eyebrow text-muted">Artificial Intelligence & Automation · {total} checks</div>
              <div>
                <h2 className="mt-8 text-3xl font-medium tracking-tight group-hover:text-signal">AI production readiness checklist</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  Use this before an AI system goes in front of users. It covers the work that separates a prototype from something a team can depend on. Nothing is specific to a vendor, a model or a framework.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-signal">
                  Open the checklist <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
          <div className="grid gap-6">
            {[
              { h: '/resources/vendor-outage-and-breach-response', t: 'Vendor outage and breach response', d: 'First steps, notice deadlines and recent cases.' },
              { h: '/tools', t: 'Free business calculators', d: 'Break-even, ROI and payback, and more every week.' },
              { h: '/resources/software-development-cost-calculator', t: 'Software development cost calculator', d: 'Build ranges by complexity, maintenance and three year total.' },
              { h: '/resources/roi-payback-calculator', t: 'ROI and payback calculator', d: 'Payback months and 1 and 3 year ROI from your own numbers.' },
              { h: '/resources/ai-integration-cost-calculator', t: 'AI integration cost calculator', d: 'Three questions: build range, integration share, three year total.' },
              { h: '/tools/break-even-calculator', t: 'Break-even calculator', d: 'Units and revenue needed to cover fixed costs.' },
              { h: '/tools/saas-metrics-calculator', t: 'SaaS metrics calculator', d: 'Lifetime value, LTV to CAC and CAC payback.' },
              { h: '/tools/hourly-to-salary-calculator', t: 'Hourly to salary calculator', d: 'Hourly rate to yearly pay and back.' },
              { h: '/tools/contractor-vs-employee-cost-calculator', t: 'Contractor vs employee cost calculator', d: 'All-in hire cost against a contractor rate.' },
              { h: '/build-vs-buy', t: 'Build vs buy framework', d: 'Seven questions, about two minutes.' },
              { h: '/what-it-costs', t: 'What it costs', d: 'Published market figures, every source named.' },
              { h: '/in-house-vs-agency', t: 'In house vs agency', d: 'Four routes across seven criteria.' },
            ].map((r) => (
              <Link key={r.h} href={r.h} className="group flex items-center justify-between rounded-3xl border border-line bg-white p-6 hover:border-signal/40">
                <div>
                  <div className="font-medium tracking-tight group-hover:text-signal">{r.t}</div>
                  <div className="mt-1 text-sm text-muted">{r.d}</div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-ink/30 group-hover:text-signal" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-line py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-h2 font-medium">Which one to use first</h2>
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink/80 lg:col-span-8">
            <p>Most technology decisions go wrong in the order they are made, not in the detail. Teams ask what it costs before they have settled whether to build at all, or pick a vendor before they know who will own the result. These resources follow the order that avoids that.</p>
            <p>Start with direction. The <Link href="/build-vs-buy" className="text-signal">build vs buy framework</Link> asks whether the thing is how you win or plumbing, how close a bought product already gets, and how hard the choice is to undo. If the answer is to build or partner, the next question is who does the work: <Link href="/in-house-vs-agency" className="text-signal">in house, agency or independent</Link> compares the routes across seven criteria.</p>
            <p>Then budget. <Link href="/what-it-costs" className="text-signal">What it costs</Link> collects published market figures with every source named, and the <Link href="/resources/software-development-cost-calculator" className="text-signal">software development cost calculator</Link> and <Link href="/resources/ai-integration-cost-calculator" className="text-signal">AI integration cost calculator</Link> turn three answers into a planning range with maintenance and a three year total. Treat both as ranges to test a quote against, not as quotes.</p>
            <p>Then the case for spending it. The <Link href="/resources/roi-payback-calculator" className="text-signal">ROI and payback calculator</Link> works from your own savings and costs; the <Link href="/tools/break-even-calculator" className="text-signal">break-even calculator</Link> and <Link href="/tools/saas-metrics-calculator" className="text-signal">SaaS metrics calculator</Link> answer the same question for a product you sell. Last, before anything AI goes in front of users, run the <Link href="/resources/ai-production-readiness-checklist" className="text-signal">AI production readiness checklist</Link>: it is the list of what separates a working demo from a system a team can depend on.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Talk to us about it" body="Book a call if you would rather talk it through, or send a few lines and we will reply. Either is fine, and neither commits you to anything." />
    </>
  );
}
