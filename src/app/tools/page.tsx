import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { JsonLd, breadcrumbLd } from '@/lib/schema';
import { withLegacySeo } from '@/lib/seo';
import { PointsSection } from '@/components/depth';

export const metadata: Metadata = withLegacySeo('/tools', {
  title: 'Free business calculators',
  description: 'Free calculators for founders and operators: break-even, ROI and payback, software and AI project costs. No sign-up, and your numbers stay in your browser.',
});

/** The free tools, newest first. Business calculators live under /tools; project cost calculators under /resources. */
const tools = [
  { href: '/tools/hourly-to-salary-calculator', name: 'Hourly to salary calculator', d: 'Hourly rate to yearly, monthly and two-week pay with overtime, or a salary back to an hourly rate.', kind: 'Business' },
  { href: '/tools/contractor-vs-employee-cost-calculator', name: 'Contractor vs employee cost calculator', d: 'What a hire costs all in against a contractor rate, and the rate at which they cost the same.', kind: 'Business' },
  { href: '/tools/saas-metrics-calculator', name: 'SaaS metrics calculator', d: 'Lifetime value, LTV to CAC and the months it takes to earn back what a customer cost to win.', kind: 'Business' },
  { href: '/tools/break-even-calculator', name: 'Break-even calculator', d: 'Units and sales you need each month to cover costs, and to hit a profit target.', kind: 'Business' },
  { href: '/resources/roi-payback-calculator', name: 'ROI and payback calculator', d: 'How many months a project takes to pay for itself, and its 1 and 3 year return.', kind: 'Business' },
  { href: '/resources/software-development-cost-calculator', name: 'Software development cost calculator', d: '2026 build ranges by complexity, yearly maintenance and the three year total.', kind: 'Project cost' },
  { href: '/resources/ai-integration-cost-calculator', name: 'AI integration cost calculator', d: 'What a first AI integration costs for a company your size, over three years.', kind: 'Project cost' },
];

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }])]} />
      <PageHero
        eyebrow="Tools"
        title="Free business calculators"
        lead="Quick, honest answers to the numbers founders and operators work out every week. No sign-up, nothing stored: your numbers stay in your browser. New tools are added every week."
      />
      <section className="wrap pb-24">
        <ul className="grid gap-4 md:grid-cols-2">
          {tools.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="group flex h-full items-start justify-between gap-6 rounded-3xl border border-line bg-white p-7 transition-colors hover:border-signal/40">
                <div>
                  <span className="text-[12px] text-signal">{t.kind}</span>
                  <span className="mt-1 block text-xl font-medium tracking-tight group-hover:text-signal">{t.name}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-muted">{t.d}</span>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink/30 group-hover:text-signal" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <PointsSection
        tinted
        title="Which calculator answers which question"
        points={[
          { title: 'Is this business, product or price viable?', text: 'Start with the break-even calculator. It shows how many sales a month cover your costs, so you can compare that number with what you sell today or expect to sell.' },
          { title: 'Is a subscription business growing profitably?', text: 'The SaaS metrics calculator compares what a customer is worth over their lifetime with what it cost to win them, and shows how many months it takes to earn that cost back.' },
          { title: 'Will a project pay for itself?', text: 'The ROI and payback calculator takes the cost of a software, automation or AI project and the time or money it saves, and returns the payback months and the return after one and three years.' },
          { title: 'What should a project cost before anyone quotes?', text: 'The software development and AI integration cost calculators give ranges from published sources, so you have a reference point before talking to suppliers.' },
        ]}
      />
    </>
  );
}
