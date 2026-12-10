import type { Metadata } from 'next';
import { JsonLd, breadcrumbLd, collectionLd } from '@/lib/schema';

import { PageHero } from '@/components/PageHero';
import { SectorMatrix } from '@/components/sectors';
import { CtaBand } from '@/components/ui';
import { capabilities } from '@/content/capabilities';
import { sectors } from '@/content';
import { withLegacySeo } from '@/lib/seo';
import { PointsSection } from '@/components/depth';

export const metadata: Metadata = withLegacySeo('/sectors', {
  title: 'Sectors',
  description: 'Nineteen sectors where the same shapes of problem recur: systems that disagree, data nobody trusts, and decisions waiting on a technical answer.',
});

export default function SectorsPage() {
  return (
    <>
      <JsonLd data={[collectionLd({ path: '/sectors', name: 'Sectors we build for', description: 'Software, data and AI engineering by industry.', items: sectors.map((x) => ({ name: x.name, path: `/sectors/${x.slug}` })) }), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Sectors', path: '/sectors' }])]} />
      <PageHero
        eyebrow="Sectors"
        title="The problem shapes the approach, not the industry"
        italic={['problem']}
        lead="What decides whether we are useful is the shape of the problem, not the industry it sits in: regulation, tolerance for downtime, how much of the data is trustworthy, and who has to sign off on the answer. These are the sectors where we see those shapes most often."
      />
      <section className="wrap pb-24">
        <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {capabilities.map((c) => (
            <span key={c.slug} className="flex items-center gap-2 text-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.tint }} />
              <span className="text-xs">{c.n}</span> {c.name}
            </span>
          ))}
        </div>
        <SectorMatrix sectors={sectors} />
      </section>
      <PointsSection
        tinted
        title="Four questions that matter more than the industry name"
        points={[
          { title: 'How regulated is the work?', text: 'Healthcare, financial services, insurance and utilities need evidence of how decisions are made and data is handled. That changes design, testing and documentation from the first week.' },
          { title: 'How much downtime can the business take?', text: 'A system that can stop for a weekend is migrated differently from a charging network, a plant or a care service that must keep running.' },
          { title: 'How much of the data can be trusted?', text: 'Where systems disagree or records are incomplete, the first job is agreeing which numbers are right. Building on top of untrusted data only spreads the problem.' },
          { title: 'Who signs off on the answer?', text: 'When an output is wrong, someone has to own the decision. Naming that person early is often what lets a project move from pilot to real use.' },
        ]}
      />
      <CtaBand title="Do not see your sector?" body="The list is not a boundary. Describe the situation and we will tell you what the work would involve, what it would cost, and whether it is worth doing at all." />
    </>
  );
}
