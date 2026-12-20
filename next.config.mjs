/** @type {import('next').NextConfig} */

// Vercel already holds the previous site's variables under their Vite names.
// Mapping them here means nothing has to be re-entered in the dashboard:
// VITE_CAL_LINK and VITE_CLARITY_ID are public values, inlined at build time.
const env = {
  NEXT_PUBLIC_CAL_LINK: process.env.NEXT_PUBLIC_CAL_LINK || process.env.VITE_CAL_LINK || '',
  NEXT_PUBLIC_CLARITY_ID: process.env.NEXT_PUBLIC_CLARITY_ID || process.env.VITE_CLARITY_ID || '',
};

const nextConfig = {
  reactStrictMode: true,
  env,
  async redirects() {
    return [
      // Routes this redesign briefly used. The live URLs are the canonical ones.
      { source: '/prism', destination: '/products', permanent: true },
      { source: '/legal/:slug', destination: '/:slug', permanent: true },
      // Carried over from the previous vercel.json
      { source: '/technology', destination: '/services#technology-and-engineering', permanent: true },
      { source: '/systems', destination: '/products', permanent: true },
      { source: '/cookie-notice', destination: '/cookies', permanent: true },
    ];
  },
  async headers() {
    // Share images and the feed are files, not pages: keep them out of Google's page index
    // so Search Console stops listing them as "Crawled - currently not indexed".
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }];
    // A baseline security policy. It leaves scripts and frames open, so booking, analytics and ads keep working.
    const csp = [{ key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" }];
    return [
      { source: '/:path*', headers: csp },
      // Blog share images stay indexable: the posts name them as their article image, which Google asks to be able to index.
      { source: '/:section((?!blog|de|es)[^/]+)/:rest*/opengraph-image', headers: noindex },
      { source: '/:path*/twitter-image', headers: noindex },
      { source: '/opengraph-image', headers: noindex },
      { source: '/blog/rss.xml', headers: noindex },
    ];
  },
  async rewrites() {
    // Plain Markdown version of every blog post for AI assistants and agents: /blog/<slug>.md
    return [{ source: '/blog/:slug.md', destination: '/blog-md/:slug' }];
  },
};
export default nextConfig;
