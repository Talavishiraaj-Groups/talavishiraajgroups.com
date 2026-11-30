import type { Metadata } from 'next';
import { LocalBlogPost, localPostMetadata, localStaticParams } from '@/components/LocalBlog';

export const dynamicParams = false;
export function generateStaticParams() {
  return localStaticParams('de');
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return localPostMetadata('de', (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <LocalBlogPost lang="de" slug={(await params).slug} />;
}
