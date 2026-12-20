import type { Metadata } from 'next';
import Link from 'next/link';
import { Crumbs } from '@/components/PageHero';
import { AUTHOR, CAREER, authorLd } from '@/lib/author';
import { formatDate, getPosts } from '@/lib/blog';
import { JsonLd, breadcrumbLd } from '@/lib/schema';
import { withLegacySeo } from '@/lib/seo';

const DESCRIPTION = 'Dhiraj T H is the founder of Talavishiraaj Groups and the author of its blog on software costs, AI and engineering. See every post and how each one is made.';

export const metadata: Metadata = withLegacySeo(AUTHOR.path, { title: 'Dhiraj T H, founder and author', description: DESCRIPTION });

const method = [
  { t: 'Sources first', d: 'Facts and figures come from pages that were opened and read: regulators, government statistics, vendor price lists and status reports. They are linked where they are used and listed at the end of the post.' },
  { t: 'Our own arithmetic, labeled', d: 'Cost models and worked examples are calculated for the post. Assumptions are written next to the result, so you can swap in your own numbers.' },
  { t: 'One written standard', d: 'Every post follows the same written guide on sources, plain language and length, and is checked against it before it goes out. Each one has to add something its sources do not have, such as our own calculation or comparison.' },
  { t: 'Corrections', d: 'When a fact changes, the post is updated at the same address and carries the date of the update. If you find a mistake, tell us and we will check it against the source.' },
];

export default function AuthorPage() {
  const posts = [...getPosts(), ...getPosts('de'), ...getPosts('es')].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <JsonLd
        data={[
          { '@context': 'https://schema.org', '@type': 'ProfilePage', url: authorLd.url, name: `${AUTHOR.name}, author`, mainEntity: authorLd },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: AUTHOR.name, path: AUTHOR.path }]),
        ]}
      />
      <section className="pt-28 md:pt-40">
        <div className="wrap">
          <Crumbs items={[{ href: '/blog', label: 'Blog' }, { label: AUTHOR.name }]} />
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={AUTHOR.photo} alt={`Portrait of ${AUTHOR.name}`} width={160} height={160} className="h-40 w-40 shrink-0 rounded-3xl object-cover" />
            <div>
              <h1 className="text-h1 font-medium">{AUTHOR.name}</h1>
              <p className="mt-3 text-[15px] text-muted">{AUTHOR.role}</p>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/75">{AUTHOR.bio}</p>
              <p className="mt-4 text-[15px]">
                <Link href="/about" className="text-signal underline-offset-4 hover:underline">About the company</Link>
                {' · '}
                <a href={AUTHOR.linkedin} target="_blank" rel="me noopener" className="text-signal underline-offset-4 hover:underline">LinkedIn</a>
                {' · '}
                <Link href="/contact" className="text-signal underline-offset-4 hover:underline">Send a question</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pt-20">
        <h2 className="text-h2 font-medium">Background</h2>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {CAREER.map((c) => (
            <li key={c.org} className="grid gap-1 py-5 md:grid-cols-[160px_1fr] md:gap-6">
              <span className="text-[14px] text-muted">{c.when}</span>
              <div>
                <p className="text-[17px] font-medium tracking-tight">{c.role}, {c.org}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{c.what}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[15px] text-muted">The full profile is on <a href={AUTHOR.linkedin} target="_blank" rel="me noopener" className="text-signal underline-offset-4 hover:underline">LinkedIn</a>.</p>
      </section>

      <section className="wrap py-20">
        <h2 className="text-h2 font-medium">How the posts are made</h2>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {method.map((m) => (
            <div key={m.t} className="bg-paper p-7">
              <dt className="text-lg font-medium tracking-tight">{m.t}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">{m.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-24">
        <h2 className="text-h2 font-medium">All posts</h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={p.lang === 'en' ? `/blog/${p.slug}` : `/${p.lang}/blog/${p.slug}`} hrefLang={p.lang} lang={p.lang} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{p.title}</span>
                <time dateTime={p.date} className="shrink-0 text-[13px] text-muted">{formatDate(p.date)}</time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
