import type { Metadata } from 'next';
import { JsonLd, breadcrumbLd, collectionLd } from '@/lib/schema';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { PageHero } from '@/components/PageHero';
import { SubscribeBox } from '@/components/SubscribeBox';
import { Reveal } from '@/components/motion';
import { CtaBand } from '@/components/ui';
import { formatDate, getPosts } from '@/lib/blog';
import { coverSpec } from '@/lib/cover';
import { withLegacySeo } from '@/lib/seo';
import { blogIndexLanguages } from '@/components/LocalBlog';

export const metadata: Metadata = withLegacySeo('/blog', {
  title: 'Blog',
  description: 'Plain reading on what is changing in AI and what it means for teams deciding what to build, buy or automate.',
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' }, languages: blogIndexLanguages() },
});

export default function BlogPage() {
  const posts = getPosts();
  const [feat, ...rest] = posts;
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags))).slice(0, 10);
  return (
    <>
      <JsonLd data={[collectionLd({ path: '/blog', name: 'Talavishiraaj Groups blog', description: 'Sourced posts on costs, comparisons and changes in software, AI and engineering.', items: posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })) }), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])]} />
      <PageHero
        eyebrow="Blog"
        title="What is changing in technology and AI, and what to do about it"
        italic={['do', 'about', 'it']}
        lead="Short, sourced reading on what matters to people running a business: costs and comparisons for software, AI and engineering work, and the news across our industries, with what we would do next."
      />

      <section className="wrap pb-24">
        {!feat && <p className="text-lg text-muted">The first posts are on their way.</p>}

        {feat && (
          <Link href={`/blog/${feat.slug}`} className="group grid overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-500 hover:shadow-2xl lg:grid-cols-12">
            {/* The space around the cover takes the cover's own background colour, so no white strip shows when the text side is taller, and nothing is cropped. */}
            <div className="flex items-center overflow-hidden lg:col-span-7" style={{ background: coverSpec(feat).palette.bg }}>
              <BlogCover post={feat} className="w-full transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-8 md:p-10 lg:col-span-5">
              <div>
                <div className="flex flex-wrap gap-x-4 text-[13px] text-muted">
                  <span className="text-signal">Latest</span>
                  <span>{formatDate(feat.date)}</span>
                  <span>{feat.readTime}</span>
                </div>
                <h2 className="mt-5 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.1] tracking-tight transition-colors group-hover:text-signal">{feat.title}</h2>
                <p className="mt-5 text-[16px] leading-relaxed text-ink/70">{feat.description}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-[15px] font-medium">
                Read it <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        )}

        {/* The topic tags here were not links, so they were a dead end; this strip gives budget-minded readers a next step instead. */}
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {[
            { h: '/resources/software-development-cost-calculator', t: 'Software development cost calculator', d: 'Your 2026 build range, maintenance and three year total.' },
            { h: '/resources/ai-integration-cost-calculator', t: 'AI integration cost calculator', d: 'What an AI project costs for a company your size.' },
            { h: '/resources/roi-payback-calculator', t: 'ROI and payback calculator', d: 'How many months until a project pays for itself.' },
          ].map((c) => (
            <Link key={c.h} href={c.h} className="group rounded-2xl border border-line bg-white p-5 transition-colors hover:border-signal/40">
              <span className="text-[12px] text-signal">Free calculator</span>
              <span className="mt-1 block font-medium tracking-tight group-hover:text-signal">{c.t}</span>
              <span className="mt-1 block text-[13px] text-muted">{c.d}</span>
            </Link>
          ))}
        </div>
        {tags.length === 0 && null}

        {rest.length > 0 && (
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={Math.min(i % 3, 2) * 0.06}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-2xl border border-line">
                    <BlogCover post={p} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-5 flex gap-4 text-[13px] text-muted">
                    <span>{formatDate(p.date)}</span>
                    <span>{p.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight transition-colors group-hover:text-signal">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
        <div className="mt-20">
          <SubscribeBox where="/blog" />
        </div>
        {/* Local-language blogs appear here once they have posts. */}
        {(['de', 'es'] as const).some((l) => getPosts(l).length > 0) && (
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted">
            {getPosts('de').length > 0 && (
              <Link href="/de/blog" hrefLang="de" lang="de" className="text-signal">
                Beiträge auf Deutsch
              </Link>
            )}
            {getPosts('es').length > 0 && (
              <Link href="/es/blog" hrefLang="es" lang="es" className="text-signal">
                Artículos en español
              </Link>
            )}
          </p>
        )}
      </section>
      <CtaBand title="Working out what AI should do in your business?" body="Describe the situation. We will tell you what we would build, what we would buy and what we would leave alone." />
    </>
  );
}
