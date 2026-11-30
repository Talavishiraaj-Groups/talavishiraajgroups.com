import { ImageResponse } from 'next/og';
import { getPost, getPosts } from '@/lib/blog';
import { ogSize, postShareImage } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Talavishiraaj Groups blog';

export function generateStaticParams() {
  return getPosts('es').map((p) => ({ slug: p.slug }));
}

/** Share image for a local-language post (design in src/lib/og.tsx). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug, 'es');
  if (!p) return new ImageResponse(<div style={{ width: '100%', height: '100%', background: '#F4F3EE' }} />, ogSize);
  return postShareImage(p);
}
