import type { Metadata } from 'next';
import { LocalBlogPost, localPostMetadata, localStaticParams } from '@/components/LocalBlog';

export const dynamicParams = false;
export function generateStaticParams() {
  return localStaticParams('es');
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return localPostMetadata('es', (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <LocalBlogPost lang="es" slug={(await params).slug} />;
}
