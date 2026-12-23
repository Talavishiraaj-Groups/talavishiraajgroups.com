import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BlogCover } from './BlogCover';
import { formatDate, getPosts } from '@/lib/blog';

/** Newest blog posts with their covers. Server rendered; updates with every new post. */
export function LatestPosts({ title = 'From the blog', count = 3 }: { title?: string; count?: number }) {
  const posts = getPosts().slice(0, count);
  if (!posts.length) return null;
  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-h2 font-medium">{title}</h2>
          <Link href="/blog" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium transition-colors hover:text-signal">
            All posts <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className={`mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 ${posts.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-line">
                  <BlogCover post={p} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-4 text-[13px] text-muted">{formatDate(p.date)}</p>
                <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight transition-colors group-hover:text-signal">{p.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * A fixed set of guides linked from the homepage, so older posts that searchers and reviewers
 * look for stay one click from the front page after they drop out of the newest three.
 * Picked from Search Console impressions (content/blog/_search-console.md) plus the cost guides;
 * review at each monthly audit.
 */
const START_HERE = [
  'ai-agent-liability',
  'ai-chatbot-cost-for-business',
  'gpt-6-2-astra-vs-sol',
  'prebuilt-ai-agents-vs-custom',
  'healthcare-software-development-cost',
  'anthropic-encryption-post-quantum',
];

export function StartHerePosts() {
  const all = getPosts();
  const posts = START_HERE.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (!posts.length) return null;
  return (
    <section className="border-t border-line py-16 md:py-20">
      <div className="wrap">
        <h2 className="text-2xl font-medium tracking-tight md:text-3xl">Guides to start with</h2>
        <p className="mt-3 max-w-2xl text-muted">Where to begin on the blog: what AI agents and chatbots cost, who is liable when an agent gets it wrong, and how to choose between models and vendors.</p>
        <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex min-h-[44px] items-start gap-2 text-[16px] leading-snug transition-colors hover:text-signal">
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-signal" />
                <span>{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
