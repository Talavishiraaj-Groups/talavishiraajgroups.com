import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { Crumbs } from '@/components/PageHero';
import { ReadingProgress, Toc } from '@/components/insights';
import { formatDate, getPost, getPosts } from '@/lib/blog';

const BASE = 'https://www.talavishiraajgroups.com';

export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts('de').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug, 'de');
  if (!p) return {};
  const en = p.translationOf && getPost(p.translationOf);
  return {
    title: `${p.title} | Talavishiraaj Groups`.length > 60 ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: {
      canonical: `/de/blog/${p.slug}`,
      // Only a true local version of an English post is paired with it; a German-only topic stands alone.
      ...(en ? { languages: { en: `/blog/${en.slug}`, de: `/de/blog/${p.slug}`, 'x-default': `/blog/${en.slug}` } } : {}),
    },
    authors: [{ name: p.author }],
    keywords: p.keyword ? [p.keyword, ...p.tags] : p.tags,
    openGraph: { type: 'article', locale: 'de_DE', publishedTime: p.date, modifiedTime: p.updated || p.date, tags: p.tags },
  };
}

const ld = (o: object) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

/** A German post: the same answer-first layout as the English blog, with German labels and no English-only widgets. */
export default async function GermanPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug, 'de');
  if (!p) notFound();
  const url = `${BASE}/de/blog/${p.slug}`;
  const en = p.translationOf ? getPost(p.translationOf) : undefined;
  const more = getPosts('de').filter((x) => x.slug !== p.slug).slice(0, 3);

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    inLanguage: 'de-DE',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: { '@type': 'Person', name: 'Dhiraj T H', jobTitle: 'Founder and Strategy', url: `${BASE}/about`, image: `${BASE}/dhiraj-th-founder.jpg`, worksFor: { '@id': `${BASE}/#org` } },
    publisher: { '@type': 'Organization', '@id': `${BASE}/#org`, name: 'Talavishiraaj Groups', logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    about: p.keyword,
    mainEntityOfPage: url,
    keywords: [p.keyword, ...p.tags].filter(Boolean).join(', '),
    wordCount: p.words,
    citation: p.sources.map((s) => s.url),
    ...(en ? { translationOfWork: { '@type': 'BlogPosting', url: `${BASE}/blog/${en.slug}` } } : {}),
  };
  const faq = p.faq.length
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'de-DE', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog auf Deutsch', item: `${BASE}/de/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ],
  };

  return (
    <div lang="de">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(article)} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faq)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbs)} />
      <ReadingProgress />
      <article>
        <header className="pt-28 md:pt-40">
          <div className="wrap">
            <Crumbs items={[{ href: '/de/blog', label: 'Blog auf Deutsch' }, { label: p.tags[0] || 'Beitrag' }]} />
            <h1 className="mt-8 max-w-5xl text-h1 font-medium md:mt-10">{p.title}</h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
              <Link href="/about" className="inline-flex items-center gap-2 text-ink hover:text-signal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/dhiraj-th-founder.jpg" alt="" width={24} height={24} className="h-6 w-6 rounded-full object-cover" />
                Dhiraj T H, Gründer
              </Link>
              <time dateTime={p.date}>{formatDate(p.date, 'de')}</time>
              {p.updated && <span>Aktualisiert am {formatDate(p.updated, 'de')}</span>}
              <span>{p.readTime}</span>
              {en && (
                <Link href={`/blog/${en.slug}`} hrefLang="en" lang="en" className="text-signal hover:underline">
                  Read in English
                </Link>
              )}
            </div>
            {p.answer && (
              <div className="mt-8 max-w-3xl rounded-3xl border border-line bg-white p-6 md:mt-10 md:p-8">
                <p className="text-[13px] text-signal">Die kurze Antwort</p>
                <p className="mt-3 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed tracking-tight">{p.answer}</p>
              </div>
            )}
          </div>
          <div className="wrap mt-10 md:mt-12">
            <div className="overflow-hidden rounded-[28px] border border-line">
              <BlogCover post={p} />
            </div>
          </div>
        </header>

        <div className="wrap py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-32">
                <p className="mb-5 text-[13px] text-muted">Auf dieser Seite</p>
                <Toc items={p.toc} />
              </div>
            </aside>
            <div className="min-w-0 lg:col-span-7">
              <div className="prose-tj" dangerouslySetInnerHTML={{ __html: p.html }} />

              <div className="my-14 rounded-3xl bg-ink p-8 text-paper md:p-10">
                <p className="text-2xl font-medium tracking-tight">Steht bei Ihnen eine solche Entscheidung an?</p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-paper/65">
                  Beschreiben Sie Ihr Vorhaben. Wir antworten innerhalb eines Werktags mit unserem Vorgehen. Unsere Gespräche führen wir auf Englisch.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/contact" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
                    Anfrage senden <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-full border border-paper/25 px-6 text-[15px] transition-colors hover:border-paper">
                    Gespräch buchen
                  </Link>
                </div>
              </div>

              {more.length > 0 && (
                <nav aria-label="Weiterlesen" className="mb-14">
                  <p className="text-[13px] text-muted">Weiterlesen</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {more.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/de/blog/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {p.faq.length > 0 && (
                <section className="prose-tj" id="fragen">
                  <h2>Häufige Fragen</h2>
                  {p.faq.map((f) => (
                    <div key={f.q} className="border-t border-line py-5">
                      <h3 className="!mt-0">{f.q}</h3>
                      <p className="!mb-0">{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              {p.sources.length > 0 && (
                <section className="mt-12 border-t border-line pt-8">
                  <p className="text-[13px] text-muted">Quellen</p>
                  <ol className="mt-4 space-y-2 text-[14px] leading-relaxed">
                    {p.sources.map((s, i) => (
                      <li key={s.url} className="flex gap-3">
                        <span className="text-muted">{i + 1}.</span>
                        <a href={s.url} target="_blank" rel="noopener nofollow" className="underline decoration-ink/20 underline-offset-4 hover:text-signal">
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
