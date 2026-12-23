import { authorLd } from '@/lib/author';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { Crumbs, PageHero } from '@/components/PageHero';
import { ReadingProgress, Toc } from '@/components/insights';
import { formatDate, getPost, getPosts, type LocalLang } from '@/lib/blog';

const BASE = 'https://www.talavishiraajgroups.com';

/** Every label a local-language blog needs. Add a language here, in LOCAL_LANGS (src/lib/blog.ts), and as a route folder under src/app/<lang>/blog. */
const T: Record<LocalLang, {
  locale: string;
  og: string;
  blog: string;
  indexTitle: string;
  indexDescription: string;
  heroTitle: string;
  heroLead: string;
  aboutTitle: string;
  about: string[];
  soon: string;
  moreEnglish: string;
  allPosts: string;
  founder: string;
  updated: string;
  readEnglish: string;
  shortAnswer: string;
  onPage: string;
  ctaTitle: string;
  ctaBody: string;
  ctaContact: string;
  ctaBook: string;
  readNext: string;
  faq: string;
  sources: string;
  post: string;
}> = {
  de: {
    locale: 'de-DE',
    og: 'de_DE',
    blog: 'Blog auf Deutsch',
    indexTitle: 'Blog auf Deutsch',
    indexDescription: 'Fundierte Beiträge für Unternehmen in Deutschland, Österreich und der Schweiz: Kosten, Haftung und Entscheidungen rund um Software, KI und Technik.',
    heroTitle: 'Software, KI und Technik: was es kostet und worauf es ankommt',
    heroLead: 'Beiträge für Unternehmen in Deutschland, Österreich und der Schweiz, mit Quellen belegt. Unsere Gespräche führen wir auf Englisch.',
    aboutTitle: 'Was Sie hier finden',
    about: [
      'Hier beantworten wir Fragen, die sich Unternehmen in Deutschland, Österreich und der Schweiz vor einem Software-, KI- oder Technikprojekt stellen: was es kostet, welche Pflichten gelten und wer haftet, wenn etwas schiefgeht.',
      'Jeder Beitrag stützt sich auf Primärquellen wie Gesetzestexte, EU-Verordnungen und Veröffentlichungen von Behörden. Die Quellen stehen am Ende jedes Beitrags, damit Sie jede Aussage selbst prüfen können. Wo wir Zahlen nennen, sagen wir, woher sie stammen und für welches Jahr sie gelten.',
      'Die Beiträge sind allgemeine Informationen und keine Rechtsberatung. Für eine verbindliche Auskunft zu Ihrem Fall wenden Sie sich an eine Anwältin oder einen Anwalt.',
    ],
    soon: 'Die ersten Beiträge folgen in Kürze.',
    moreEnglish: 'Mehr auf Englisch:',
    allPosts: 'alle Beiträge',
    founder: 'Dhiraj T H, Gründer',
    updated: 'Aktualisiert am',
    readEnglish: 'Read in English',
    shortAnswer: 'Die kurze Antwort',
    onPage: 'Auf dieser Seite',
    ctaTitle: 'Steht bei Ihnen eine solche Entscheidung an?',
    ctaBody: 'Beschreiben Sie Ihr Vorhaben. Wir antworten innerhalb eines Werktags mit unserem Vorgehen. Unsere Gespräche führen wir auf Englisch.',
    ctaContact: 'Anfrage senden',
    ctaBook: 'Gespräch buchen',
    readNext: 'Weiterlesen',
    faq: 'Häufige Fragen',
    sources: 'Quellen',
    post: 'Beitrag',
  },
  es: {
    locale: 'es-ES',
    og: 'es_ES',
    blog: 'Blog en español',
    indexTitle: 'Blog en español',
    indexDescription: 'Artículos con fuentes para empresas en España y Latinoamérica: costes, riesgos y decisiones sobre software, inteligencia artificial e ingeniería.',
    heroTitle: 'Software, IA e ingeniería: cuánto cuesta y qué tener en cuenta',
    heroLead: 'Artículos para empresas en España y Latinoamérica, siempre con fuentes. Nuestras reuniones son en inglés.',
    aboutTitle: 'Qué encontrará aquí',
    about: [
      'Aquí respondemos a las preguntas que se hacen las empresas de España y Latinoamérica antes de un proyecto de software, inteligencia artificial o ingeniería: cuánto cuesta, qué obligaciones se aplican y qué riesgos conviene prever.',
      'Cada artículo se basa en fuentes primarias, como el BOE, la normativa europea y las publicaciones de los organismos oficiales. Las fuentes aparecen al final de cada artículo para que pueda comprobar cada dato. Cuando damos una cifra, indicamos de dónde sale y a qué año corresponde.',
      'Los artículos son información general y no constituyen asesoramiento legal ni fiscal. Para su caso concreto, consulte a un profesional.',
    ],
    soon: 'Los primeros artículos llegarán pronto.',
    moreEnglish: 'Más en inglés:',
    allPosts: 'todos los artículos',
    founder: 'Dhiraj T H, fundador',
    updated: 'Actualizado el',
    readEnglish: 'Read in English',
    shortAnswer: 'La respuesta corta',
    onPage: 'En esta página',
    ctaTitle: '¿Tiene una decisión así sobre la mesa?',
    ctaBody: 'Cuéntenos su proyecto. Le respondemos en un día laborable con cómo lo abordaríamos. Nuestras reuniones son en inglés.',
    ctaContact: 'Enviar consulta',
    ctaBook: 'Reservar una llamada',
    readNext: 'Seguir leyendo',
    faq: 'Preguntas frecuentes',
    sources: 'Fuentes',
    post: 'Artículo',
  },
};

const ld = (o: object) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

/** hreflang for the blog index: English plus every local blog that has posts. */
export const blogIndexLanguages = () => ({
  en: '/blog',
  ...Object.fromEntries((['de', 'es'] as LocalLang[]).filter((l) => getPosts(l).length).map((l) => [l, `/${l}/blog`])),
  'x-default': '/blog',
});

export function localIndexMetadata(lang: LocalLang): Metadata {
  const t = T[lang];
  return { title: t.indexTitle, description: t.indexDescription, alternates: { canonical: `/${lang}/blog`, languages: blogIndexLanguages() } };
}

export function LocalBlogIndex({ lang }: { lang: LocalLang }) {
  const t = T[lang];
  const posts = getPosts(lang);
  if (!posts.length) notFound();
  return (
    <div lang={lang}>
      <PageHero eyebrow={t.blog} title={t.heroTitle} lead={t.heroLead} />
      <section className="wrap pb-24">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/${lang}/blog/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-line">
                  <BlogCover post={p} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex gap-4 text-[13px] text-muted">
                  <span>{formatDate(p.date, lang)}</span>
                  <span>{p.readTime}</span>
                </div>
                <h2 className="mt-2 text-xl font-medium leading-snug tracking-tight transition-colors group-hover:text-signal">{p.title}</h2>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-20 max-w-3xl border-t border-line pt-10">
          <h2 className="text-2xl font-medium tracking-tight">{t.aboutTitle}</h2>
          <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink/75">
            {t.about.map((a) => (
              <p key={a.slice(0, 40)}>{a}</p>
            ))}
          </div>
        </div>
        <p className="mt-16 text-[15px] text-muted">
          {t.moreEnglish}{' '}
          <Link href="/blog" hrefLang="en" className="inline-flex items-center gap-1 text-signal">
            {t.allPosts} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </p>
      </section>
    </div>
  );
}

export const localStaticParams = (lang: LocalLang) => getPosts(lang).map((p) => ({ slug: p.slug }));

export function localPostMetadata(lang: LocalLang, slug: string): Metadata {
  const p = getPost(slug, lang);
  if (!p) return {};
  const en = p.translationOf ? getPost(p.translationOf) : undefined;
  return {
    title: `${p.title} | Talavishiraaj Groups`.length > 60 ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: {
      canonical: `/${lang}/blog/${p.slug}`,
      // Only a true local version of an English post is paired with it; a local-only topic stands alone.
      ...(en ? { languages: { en: `/blog/${en.slug}`, [lang]: `/${lang}/blog/${p.slug}`, 'x-default': `/blog/${en.slug}` } } : {}),
    },
    authors: [{ name: p.author }],
    keywords: p.keyword ? [p.keyword, ...p.tags] : p.tags,
    openGraph: { type: 'article', locale: T[lang].og, publishedTime: p.date, modifiedTime: p.updated || p.date, tags: p.tags },
  };
}

/** A local-language post: the same answer-first layout as the English blog, with local labels and no English-only widgets. */
export function LocalBlogPost({ lang, slug }: { lang: LocalLang; slug: string }) {
  const t = T[lang];
  const p = getPost(slug, lang);
  if (!p) notFound();
  const url = `${BASE}/${lang}/blog/${p.slug}`;
  const en = p.translationOf ? getPost(p.translationOf) : undefined;
  const more = getPosts(lang).filter((x) => x.slug !== p.slug).slice(0, 3);

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    inLanguage: t.locale,
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: authorLd,
    publisher: { '@type': 'Organization', '@id': `${BASE}/#org`, name: 'Talavishiraaj Groups', logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    about: p.keyword,
    mainEntityOfPage: url,
    keywords: [p.keyword, ...p.tags].filter(Boolean).join(', '),
    wordCount: p.words,
    citation: p.sources.map((s) => s.url),
    ...(en ? { translationOfWork: { '@type': 'BlogPosting', url: `${BASE}/blog/${en.slug}` } } : {}),
  };
  const faq = p.faq.length
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: t.locale, mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: t.blog, item: `${BASE}/${lang}/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ],
  };

  return (
    <div lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(article)} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faq)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbs)} />
      <ReadingProgress />
      <article>
        <header className="pt-28 md:pt-40">
          <div className="wrap">
            <Crumbs items={[{ href: `/${lang}/blog`, label: t.blog }, { label: p.tags[0] || t.post }]} />
            <h1 className="mt-8 max-w-5xl text-h1 font-medium md:mt-10">{p.title}</h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
              <Link href={authorLd.url.replace(BASE, '')} rel="author" className="inline-flex items-center gap-2 text-ink hover:text-signal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/dhiraj-th-founder.jpg" alt="" width={24} height={24} className="h-6 w-6 rounded-full object-cover" />
                {t.founder}
              </Link>
              <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
              {p.updated && p.updated !== p.date && (
                <span>
                  {t.updated} {formatDate(p.updated, lang)}
                </span>
              )}
              <span>{p.readTime}</span>
              {en && (
                <Link href={`/blog/${en.slug}`} hrefLang="en" lang="en" className="text-signal hover:underline">
                  {t.readEnglish}
                </Link>
              )}
            </div>
            {p.answer && (
              <div className="mt-8 max-w-3xl rounded-3xl border border-line bg-white p-6 md:mt-10 md:p-8">
                <p className="text-[13px] text-signal">{t.shortAnswer}</p>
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
                <p className="mb-5 text-[13px] text-muted">{t.onPage}</p>
                <Toc items={p.toc} />
              </div>
            </aside>
            <div className="min-w-0 lg:col-span-7">
              <div className="prose-tj" dangerouslySetInnerHTML={{ __html: p.html }} />

              <div className="my-14 rounded-3xl bg-ink p-8 text-paper md:p-10">
                <p className="text-2xl font-medium tracking-tight">{t.ctaTitle}</p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-paper/65">{t.ctaBody}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/contact" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
                    {t.ctaContact} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-full border border-paper/25 px-6 text-[15px] transition-colors hover:border-paper">
                    {t.ctaBook}
                  </Link>
                </div>
              </div>

              {more.length > 0 && (
                <nav aria-label={t.readNext} className="mb-14">
                  <p className="text-[13px] text-muted">{t.readNext}</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {more.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/${lang}/blog/${m.slug}`} className="group flex items-start justify-between gap-4 py-4">
                          <span className="text-[17px] font-medium leading-snug tracking-tight group-hover:text-signal">{m.title}</span>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-signal" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {p.faq.length > 0 && (
                <section className="prose-tj" id="faq">
                  <h2>{t.faq}</h2>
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
                  <p className="text-[13px] text-muted">{t.sources}</p>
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
