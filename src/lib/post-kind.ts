import type { Post } from '@/lib/blog';

/**
 * What the reader came for decides how a post is laid out, so the blog does not read as one template:
 * cost = a price and a calculator first; news = the story, narrow and fast; data = figures, wide, with sources up front;
 * guide = a decision or how-to with contents alongside.
 */
export type PostKind = 'cost' | 'news' | 'data' | 'guide';

const NEWS = /^(security|outage|regulation|post-quantum|ai models)$/i;

export function kindOf(p: Pick<Post, 'slug' | 'tags'>): PostKind {
  if (p.tags.some((t) => /^(statistics|benchmark)$/i.test(t))) return 'data';
  if (p.slug.startsWith('how-to')) return 'guide';
  if (/cost/.test(p.slug) || p.tags[0] === 'Cost') return 'cost';
  if (p.tags.some((t) => NEWS.test(t))) return 'news';
  return 'guide';
}
