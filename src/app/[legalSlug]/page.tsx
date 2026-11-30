import type { Metadata } from 'next';
import { ChangeCookieChoices } from '@/components/consent';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import clsx from 'clsx';
import { legal, legalNav } from '@/content';
import { Blocks } from '@/components/Blocks';
import { Eyebrow } from '@/components/ui';
import { PolicyArt } from '@/components/illustrations';
import { withLegacySeo } from '@/lib/seo';
import { JsonLd, articleLd, breadcrumbLd } from '@/lib/schema';
import descriptions from '@/content/seo-descriptions.json';

export const dynamicParams = false;

export function generateStaticParams() {
  return legalNav.map((l) => ({ legalSlug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ legalSlug: string }> }): Promise<Metadata> {
  const slug = (await params).legalSlug;
  const d = legal[slug];
  return d ? withLegacySeo(`/${slug}`, { title: d.title }) : {};
}

export default async function LegalPage({ params }: { params: Promise<{ legalSlug: string }> }) {
  const { legalSlug: slug } = await params;
  const d = legal[slug];
  if (!d) notFound();
  const updated = d.blocks.find((b) => b.t === 'p' && b.x.startsWith('Last Updated'));
  const blocks = d.blocks.filter((b) => b !== updated);
  const firstText = blocks.find((b) => b.t === 'p' && 'x' in b);
  const description = (descriptions as Record<string, string>)[`/${slug}`] ?? (firstText && 'x' in firstText ? firstText.x.slice(0, 300) : d.title);
  const updatedOn = updated && 'x' in updated ? updated.x.replace(/^Last Updated:?\s*/i, '') : undefined;
  return (
    <section className="pb-24 pt-32 md:pt-40">
      <JsonLd
        data={[
          articleLd({ path: `/${slug}`, headline: d.title, description, datePublished: updatedOn, dateModified: updatedOn, section: 'Legal and governance' }),
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: d.title, path: `/${slug}` }]),
        ]}
      />
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-5">Legal & governance</Eyebrow>
            <nav className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {legalNav.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`} className={clsx('rounded-lg px-3 py-2 text-[14px] transition-colors', l.slug === slug ? 'bg-white text-ink ring-1 ring-line' : 'text-muted hover:text-ink')}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 hidden lg:block">
              <PolicyArt slug={slug} />
            </div>
          </div>
        </aside>
        <article className="lg:col-span-8">
          <h1 className="text-h1 font-medium">{d.title}</h1>
          {updated && 'x' in updated && <div className="mt-4 text-xs text-muted">{updated.x}</div>}
          <div className="prose-tj mt-10 rounded-3xl border border-line bg-white p-6 md:p-12 [&>h2:first-child]:mt-0">
            <Blocks blocks={blocks} />
            {(slug === 'cookies' || slug === 'privacy-policy') && (
              <p className="mt-8">
                <ChangeCookieChoices />
              </p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
