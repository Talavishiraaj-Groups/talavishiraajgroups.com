import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Accordion, CtaBand } from '@/components/ui';
import { INCIDENT_GUIDE, incidents } from '@/content/incidents';
import { formatDate, getPost } from '@/lib/blog';
import { JsonLd, articleLd, breadcrumbLd, collectionLd, faqLd } from '@/lib/schema';
import { withLegacySeo } from '@/lib/seo';

const PATH = INCIDENT_GUIDE.path;
const TITLE = 'Vendor outage or data breach: what to do first';
const DESCRIPTION = 'What to do when a software vendor goes down or is breached: first steps, notice deadlines in the US, UK and EU, contract terms, and recent cases explained.';

export const metadata: Metadata = withLegacySeo(PATH, { title: TITLE, description: DESCRIPTION });

const outage = [
  'Write down the time it started and what stopped working, from your own screens and monitoring. A credit claim needs that record later.',
  'Name one person who decides and one who talks to staff and customers.',
  'Switch the work that cannot wait to its manual process: orders, payments, care, dispatch.',
  'Reach people through a channel that does not depend on the vendor that is down.',
  'Keep every manual record in one place, with the time each entry was really made.',
  'When service returns, check that orders, messages and integrations sent during the outage arrived. A screen that says "sent" is not proof.',
];

const breach = [
  'Ask the vendor in writing which of your records were affected, which data fields, and the dates of access.',
  'Write down when you were told. Some notice deadlines run from that moment.',
  'Match the affected people to the places they live, then to the notice rules below.',
  'Pause or cut the data you send the vendor until it has explained the cause.',
  'Change any password, key or token the vendor held for you, if it could have been exposed.',
  'Warn the people affected about messages that quote their real order or account details.',
  'Log each decision and its time, including a decision not to notify.',
];

const clocks = [
  { rule: 'GDPR and UK GDPR', href: 'https://www.legislation.gov.uk/eur/2016/679/article/33', who: 'The data protection regulator', when: '72 hours after you become aware, where feasible' },
  { rule: 'HIPAA, vendor to healthcare provider', href: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.410', who: 'The provider whose data it holds', when: 'Without unreasonable delay, 60 days from discovery at most' },
  { rule: 'Texas', href: 'https://statutes.capitol.texas.gov/Docs/BC/htm/BC.521.htm', who: 'Attorney general, if 250 or more residents are affected', when: '30 days after you determine the breach occurred' },
  { rule: 'Texas', href: 'https://statutes.capitol.texas.gov/Docs/BC/htm/BC.521.htm', who: 'The people affected', when: '60 days after you determine the breach occurred' },
  { rule: 'Vermont', href: 'https://legislature.vermont.gov/statutes/section/09/062/02435', who: 'The people affected', when: '45 days after discovery' },
  { rule: 'Massachusetts', href: 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93H/Section3', who: 'State offices and residents', when: 'As soon as practicable' },
  { rule: 'Microsoft 365 service credit', href: 'https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services', who: 'Microsoft, as a claim', when: 'By the end of the month after the incident' },
];

const terms = [
  { t: 'Notice in hours', d: 'A fixed number of hours, such as 24 or 48, from when the vendor suspects an attack on systems that hold your data.' },
  { t: 'A copy you can read offline', d: 'A regular export of the records you cannot work without, stored where the vendor cannot take it down.' },
  { t: 'A restore order', d: 'Every service and integration listed, with a target time for each, so you know what comes back last.' },
  { t: 'Affected records on request', d: 'A file showing exactly which of your records were touched, within days.' },
  { t: 'Retention and deletion', d: 'How long the vendor keeps your data, and proof of deletion when you leave.' },
  { t: 'Exit help', d: 'Your data in a usable format, and enough time to move it.' },
];

const faqs = [
  { q: 'Who has to notify customers when a vendor is breached?', a: 'Usually the company that collected the data, because the customers are yours and the vendor works for you. Your contract can make the vendor help or pay, but it rarely moves the legal duty. Check the rule for each place your customers live.' },
  { q: 'Will a service credit cover the cost of an outage?', a: 'Rarely. Credits are normally a share of one month\'s fee for the affected service, and only if you claim them. In our model of the November 2026 Microsoft 365 outage, a 200 person company that lost a quarter of its working time lost about nine times the most it could claim back.' },
  { q: 'Does a second cloud region protect you from an outage?', a: 'From a fault in one region, yes. It may not help when the same software fails in several regions at once, as in the December 2026 Azure outage. For the few systems where an hour offline costs real money, test a fallback that does not rely on the same platform.' },
  { q: 'Should you leave a vendor after a breach?', a: 'Not in the first week. Ask for the cause, what changed, and which of your records were touched. Leave if the answers are vague, late or keep changing, and plan the move so the exit does not cause a second outage.' },
];

const link = 'text-signal underline-offset-4 hover:underline';

function Steps({ id, title, intro, steps }: { id: string; title: string; intro: string; steps: string[] }) {
  return (
    <section id={id} className="wrap scroll-mt-28 py-14 md:py-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2 font-medium">{title}</h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink/70">{intro}</p>
        </div>
        <ol className="space-y-4 text-[17px] leading-relaxed text-ink/80 lg:col-span-7">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal/10 text-[14px] font-medium text-signal">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function VendorIncidentPage() {
  const cases = incidents
    .map((i) => ({ ...i, post: getPost(i.slug) }))
    .filter((i): i is typeof i & { post: NonNullable<typeof i.post> } => !!i.post)
    .sort((a, b) => b.post.date.localeCompare(a.post.date));
  return (
    <>
      <JsonLd
        data={[
          articleLd({ path: PATH, headline: TITLE, description: DESCRIPTION, datePublished: '2027-01-02' }),
          collectionLd({ path: PATH, name: INCIDENT_GUIDE.name, description: DESCRIPTION, items: cases.map((c) => ({ name: c.post.title, path: `/blog/${c.slug}` })) }),
          faqLd(faqs),
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: INCIDENT_GUIDE.name, path: PATH }]),
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title={TITLE}
        italic={['first']}
        lead={
          <>
            <p>In an outage, record the start time, move urgent work to a manual process, and check what was lost once service returns. In a breach, get the list of affected records in writing and start from the shortest notice deadline, which can be 72 hours.</p>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[16px]">
              <a href="#outage" className={link}>The vendor is down</a>
              <a href="#breach" className={link}>The vendor was breached</a>
              <a href="#cases" className={link}>Recent cases</a>
            </p>
          </>
        }
      />
      <div className="border-t border-line">
        <Steps id="outage" title="The vendor is down" intro="Keep the work that matters moving, and keep a record while people still remember." steps={outage} />
      </div>
      <div className="border-t border-line bg-white">
        <Steps id="breach" title="The vendor was breached" intro="Your own systems may be untouched. You still need to know whose data was taken and who has to be told." steps={breach} />
      </div>

      <section id="deadlines" className="wrap scroll-mt-28 py-14 md:py-20">
        <h2 className="text-h2 max-w-3xl font-medium">Deadlines that may already be running</h2>
        <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-ink/70">
          These are the rules we have read for our own posts, not a full list. Every US state has its own, so confirm yours with a lawyer. Our post on <Link href="/blog/employee-data-breach-notice-deadlines" className={link}>which notice deadline starts first</Link> works through an example.
        </p>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px] leading-relaxed">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-5 font-medium">Rule</th>
                <th scope="col" className="p-5 font-medium">Who must be told</th>
                <th scope="col" className="p-5 font-medium">Deadline</th>
              </tr>
            </thead>
            <tbody>
              {clocks.map((c) => (
                <tr key={c.rule + c.who} className="border-b border-line align-top last:border-0">
                  <th scope="row" className="p-5 font-medium"><a href={c.href} className={link} target="_blank" rel="noopener">{c.rule}</a></th>
                  <td className="p-5 text-ink/75">{c.who}</td>
                  <td className="p-5 text-ink/75">{c.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cases" className="scroll-mt-28 border-y border-line bg-white py-14 md:py-20">
        <div className="wrap">
          <h2 className="text-h2 max-w-3xl font-medium">Recent cases, and what each one teaches</h2>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/blog/${c.slug}`} className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-12">
                  <span className="text-[14px] text-muted md:col-span-3">
                    <span className="block text-ink">{c.kind}</span>
                    {formatDate(c.post.date)}
                  </span>
                  <span className="md:col-span-8">
                    <span className="block text-[14px] text-muted">{c.who}</span>
                    <span className="mt-1 block text-xl font-medium leading-snug tracking-tight group-hover:text-signal">{c.post.title}</span>
                    <span className="mt-2 block text-[16px] leading-relaxed text-ink/70">{c.lesson}</span>
                  </span>
                  <ArrowUpRight className="hidden h-5 w-5 justify-self-end text-ink/30 group-hover:text-signal md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-14 md:py-20">
        <h2 className="text-h2 max-w-3xl font-medium">What to put in the contract before the next one</h2>
        <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-ink/70">
          Ask before you sign or renew, while the vendor still wants the deal. Our guide to <Link href="/blog/saas-contract-terms" className={link}>SaaS contract terms</Link> covers price caps and data exit, and the post on <Link href="/blog/cisa-kev-patch-deadlines" className={link}>patch deadlines</Link> shows how fast known flaws now need fixing.
        </p>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {terms.map((t) => (
            <div key={t.t} className="border-t border-line pt-5">
              <dt className="text-lg font-medium tracking-tight">{t.t}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-ink/70">{t.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap border-t border-line py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="text-h2 font-medium lg:col-span-4">Questions people ask</h2>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-muted">General information, not legal advice. Notice rules depend on where the affected people live and what data was involved.</p>
      </section>
      <CtaBand title="Which vendor would stop your business?" body="Tell us what you depend on. We will map what breaks when it goes down and which fallback is worth paying for." />
    </>
  );
}
