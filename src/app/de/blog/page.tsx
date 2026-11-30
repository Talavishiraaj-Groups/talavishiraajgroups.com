import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from '@/components/BlogCover';
import { PageHero } from '@/components/PageHero';
import { formatDate, getPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog auf Deutsch',
  description: 'Fundierte Beiträge für Unternehmen in Deutschland, Österreich und der Schweiz: Kosten, Haftung und Entscheidungen rund um Software, KI und Technik.',
  alternates: { canonical: '/de/blog', languages: { en: '/blog', de: '/de/blog', 'x-default': '/blog' } },
};

/** German posts (content/blog-de): local versions of our best English posts, plus timely German and EU topics. */
export default function GermanBlogPage() {
  const posts = getPosts('de');
  return (
    <div lang="de">
      <PageHero
        eyebrow="Blog auf Deutsch"
        title="Software, KI und Technik: was es kostet und worauf es ankommt"
        lead="Beiträge für Unternehmen in Deutschland, Österreich und der Schweiz, mit Quellen belegt. Unsere Gespräche führen wir auf Englisch."
      />
      <section className="wrap pb-24">
        {posts.length === 0 && <p className="text-lg text-muted">Die ersten Beiträge folgen in Kürze.</p>}
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/de/blog/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-line">
                  <BlogCover post={p} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex gap-4 text-[13px] text-muted">
                  <span>{formatDate(p.date, 'de')}</span>
                  <span>{p.readTime}</span>
                </div>
                <h2 className="mt-2 text-xl font-medium leading-snug tracking-tight transition-colors group-hover:text-signal">{p.title}</h2>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-[15px] text-muted">
          Mehr auf Englisch:{' '}
          <Link href="/blog" hrefLang="en" className="inline-flex items-center gap-1 text-signal">
            alle Beiträge <ArrowUpRight className="h-4 w-4" />
          </Link>
        </p>
      </section>
    </div>
  );
}
