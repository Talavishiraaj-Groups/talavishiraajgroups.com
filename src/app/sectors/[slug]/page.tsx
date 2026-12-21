import type { Metadata } from 'next';
import { sectorLinks } from '@/content/sector-links';
import { serviceBySlug } from '@/content/service-catalog';
import { getPost } from '@/lib/blog';
import { aOrAn, inSentence } from '@/lib/text';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { insightBySlug, sectors, sectorBySlug } from '@/content';
import { capabilityByName } from '@/content/capabilities';
import { cases } from '@/content/cases';
import { Crumbs } from '@/components/PageHero';
import { Reveal, SplitWords } from '@/components/motion';
import { Accordion, CtaBand, Eyebrow } from '@/components/ui';
import { CapVisual } from '@/components/visuals';
import { withLegacySeo } from '@/lib/seo';
import { BASE, JsonLd, breadcrumbLd, faqLd } from '@/lib/schema';
import { sectorDepth } from '@/content/depth';
import { sectorNotes } from '@/content/sector-notes';
import { ListSection, PointsSection, ProseSection } from '@/components/depth';

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = sectorBySlug((await params).slug);
  return s ? withLegacySeo(`/sectors/${s.slug}`, { title: s.title, description: s.problem }) : {};
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = sectorBySlug((await params).slug);
  if (!s) notFound();
  const caps = s.capabilities.map((n) => capabilityByName(n)!).filter(Boolean);
  const reading = s.reading.map((r) => insightBySlug(r)!).filter(Boolean);
  const related = cases.filter((c) => c.recurs.includes(s.name));
  const lead = caps[0];
  const links = sectorLinks[s.slug];
  const named = (links?.services ?? []).map((x) => serviceBySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);
  const posts = (links?.posts ?? []).map((x) => getPost(x)).filter((x): x is NonNullable<typeof x> => !!x);
  const d = sectorDepth[s.slug];
  const faqs = d ? [...s.faqs, ...d.faqs] : s.faqs;

  const note = sectorNotes[s.slug];
  const shape = note.shape;
  // A handful of related sectors, in a ring, so every sector page is still linked from several others.
  const family = sectors.filter((o) => sectorNotes[o.slug]?.shape === shape).map((o) => o.slug);
  const at = family.indexOf(s.slug);
  const neighbours = [1, 2, 3, 4].map((n) => family[(at + n) % family.length]).filter((x) => x !== s.slug);

  const split = (
    <section className="pt-32 md:pt-40">
        <div className="wrap">
          <Crumbs items={[{ href: '/sectors', label: 'Sectors' }, { label: s.name }]} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-h1 font-medium">
                <SplitWords text={s.title} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-8 text-[17px] leading-relaxed text-ink/70">{s.intro}</p>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-8">
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: lead?.tint }} />
                <div className="eyebrow text-muted">The recurring problem</div>
                <p className="mt-6 font-serif text-[clamp(1.5rem,2.4vw,2rem)] italic leading-snug">“{s.problem}”</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
  );
  const wide = (
    <section className="pt-32 md:pt-40">
      <div className="wrap">
        <Crumbs items={[{ href: '/sectors', label: 'Sectors' }, { label: s.name }]} />
        <h1 className="mt-10 max-w-5xl text-h1 font-medium">
          <SplitWords text={s.title} />
        </h1>
        <div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-12">
          <p className="text-[clamp(1.2rem,1.9vw,1.6rem)] font-medium leading-snug tracking-tight lg:col-span-6">{s.problem}</p>
          <p className="text-[17px] leading-relaxed text-ink/70 lg:col-span-6">{s.intro}</p>
        </div>
      </div>
    </section>
  );
  const plain = (
    <section className="pt-32 md:pt-40">
      <div className="wrap">
        <Crumbs items={[{ href: '/sectors', label: 'Sectors' }, { label: s.name }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-h1 font-medium">
              <SplitWords text={s.title} />
            </h1>
            <p className="mt-6 border-l-2 border-signal pl-5 text-[clamp(1.1rem,1.7vw,1.35rem)] leading-relaxed tracking-tight">{s.problem}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/70">{s.intro}</p>
          </div>
          <aside className="self-start rounded-3xl border border-line bg-white p-7 lg:col-span-5">
            <p className="text-[13px] text-signal">Does any of this sound like you?</p>
            <ul className="mt-4 divide-y divide-line">
              {s.signals.map((x) => (
                <li key={x} className="py-4 text-[17px] leading-snug tracking-tight first:pt-0 last:pb-0">{x}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
  const signals = (
    <section className="wrap py-16 md:py-20">
      <h2 className="text-h2 font-medium">{shape === 'field' ? 'Signs the data is not reaching people' : 'Signs the systems are the problem'}</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {s.signals.map((sig) => (
          <li key={sig} className="rounded-3xl border border-line bg-white p-7 text-lg leading-snug tracking-tight">{sig}</li>
        ))}
      </ul>
    </section>
  );
  const landscape = d && <ProseSection title={`How ${inSentence(s.name)} businesses run on software`} text={d.landscape} />;
  const uses = d && <PointsSection tinted title={`Where software pays off in ${inSentence(s.name)}`} points={d.uses} />;
  const rules = d && <ProseSection title={`Rules that shape ${inSentence(s.name)} projects`} text={`${d.rules}\n\nUse this for planning. It is not legal advice, so confirm it with your own advisers.`} />;
  const settle = d && <ListSection tinted={shape === 'rules'} title={`What to settle before ${aOrAn(inSentence(s.name))} ${inSentence(s.name)} project`} items={d.questions} />;
  const disciplines = (
    <section className="border-y border-line bg-paper2/60 py-20 md:py-24">
        <div className="wrap">
          <h2 className="text-h2 max-w-2xl font-medium">What we would bring to it</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {caps.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl">
                  <div className="relative aspect-[16/10] border-b border-line" style={{ background: `radial-gradient(60% 60% at 50% 55%, ${c.tint}1f, transparent)` }}>
                    <CapVisual kind={c.visual} tint={c.tint} />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <Link href={`/services/${c.slug}`} className="font-medium tracking-tight after:absolute after:inset-0 group-hover:text-signal">{c.name}</Link>
                      <ArrowUpRight className="h-4 w-4 text-ink/30 group-hover:text-signal" />
                    </div>
                    {named.some((n) => n.area === c.slug) && (
                      <ul className="relative z-10 mt-5 flex flex-wrap gap-2">
                        {named.filter((n) => n.area === c.slug).map((n) => (
                          <li key={n.slug}>
                            <Link href={`/services/${n.slug}`} className="inline-flex min-h-[44px] items-center rounded-full border border-ink/10 bg-paper/60 px-4 py-1 text-[13px] md:min-h-0 md:px-3 text-ink/70 transition-colors hover:border-signal hover:text-signal">
                              {n.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
  );
  const further = (reading.length > 0 || related.length > 0 || posts.length > 0) && (
    <section className="wrap py-20">
          <div className="grid gap-10 md:grid-cols-2">
            {related.length > 0 && (
              <div>
                <Eyebrow className="mb-6">Where the pattern showed up</Eyebrow>
                <div className="space-y-3">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/case-studies/${r.slug}`} className="group block rounded-2xl border border-line bg-white p-5 hover:border-signal/40">
                      <div className="eyebrow text-muted">{r.category}</div>
                      <div className="mt-2 font-medium tracking-tight group-hover:text-signal">{r.title}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {(reading.length > 0 || posts.length > 0) && (
              <div>
                <Eyebrow className="mb-6">Worth reading first</Eyebrow>
                <div className="space-y-3">
                  {posts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="group block rounded-2xl border border-line bg-white p-5 hover:border-signal/40">
                      <div className="eyebrow text-muted">Blog</div>
                      <div className="mt-2 font-medium tracking-tight group-hover:text-signal">{p.title}</div>
                    </Link>
                  ))}
                  {reading.map((r) => (
                    <Link key={r.slug} href={`/insights/${r.slug}`} className="group block rounded-2xl border border-line bg-white p-5 hover:border-signal/40">
                      <div className="eyebrow text-muted">{r.readTime}</div>
                      <div className="mt-2 font-medium tracking-tight group-hover:text-signal">{r.title}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
  );
  const about = (
    <section className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-h2 font-medium">About {inSentence(s.name)}</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
  );

  // Regulated buyers start from what they may do, site and equipment businesses from where it pays, digital ones from the questions.
  const layouts = {
    rules: <>{plain}{rules}{settle}{landscape}{uses}{further}{about}{disciplines}</>,
    field: <>{split}<div className="h-16" />{uses}{signals}{disciplines}{landscape}{settle}{rules}{further}{about}</>,
    digital: <>{wide}{signals}{settle}{uses}{about}{landscape}{disciplines}{rules}{further}</>,
  };

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.title,
            serviceType: `Software, data and AI engineering for ${inSentence(s.name)}`,
            description: s.problem,
            url: `${BASE}/sectors/${s.slug}`,
            audience: { '@type': 'BusinessAudience', audienceType: s.name },
            provider: { '@type': 'Organization', name: 'Talavishiraaj Groups', url: BASE },
            areaServed: ['United States', 'United Kingdom', 'United Arab Emirates', 'Europe', 'India'],
          },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Sectors', path: '/sectors' }, { name: s.name, path: `/sectors/${s.slug}` }]),
          faqLd(faqs),
        ]}
      />

      {layouts[shape]}

      <section className="wrap py-12">
        <Eyebrow className="mb-6">Close to this one</Eyebrow>
        <div className="flex flex-wrap gap-2">
          {sectors
            .filter((o) => neighbours.includes(o.slug))
            .map((o) => (
              <Link key={o.slug} href={`/sectors/${o.slug}`} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm hover:border-signal hover:text-signal">
                {o.name}
              </Link>
            ))}
          <Link href="/sectors" className="px-4 py-2 text-sm text-signal hover:text-ink">All sectors</Link>
        </div>
      </section>

      <CtaBand
        title={`Working on something in ${inSentence(s.name)}?`}
        body={note.ask}
        note={<><Link href="/what-it-costs" className="underline underline-offset-4">What this kind of work costs</Link>, from published market figures.</>}
      />
    </>
  );
}
