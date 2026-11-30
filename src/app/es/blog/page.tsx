import { LocalBlogIndex, localIndexMetadata } from '@/components/LocalBlog';

export const metadata = localIndexMetadata('es');

export default function Page() {
  return <LocalBlogIndex lang="es" />;
}
