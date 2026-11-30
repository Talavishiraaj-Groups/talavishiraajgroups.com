import { LocalBlogIndex, localIndexMetadata } from '@/components/LocalBlog';

export const metadata = localIndexMetadata('de');

export default function Page() {
  return <LocalBlogIndex lang="de" />;
}
