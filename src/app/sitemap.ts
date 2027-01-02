import type { MetadataRoute } from 'next';
import { insights, legalNav, sectors } from '@/content';
import { capabilities } from '@/content/capabilities';
import { services } from '@/content/service-catalog';
import { cases } from '@/content/cases';
import { roles } from '@/content/careers';
import { LOCAL_LANGS, getPosts } from '@/lib/blog';
import pageDates from '@/content/generated/page-dates.json';

const BASE = 'https://www.talavishiraajgroups.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const top = ['', '/about', '/services', '/products', '/build-vs-buy', '/what-it-costs', '/in-house-vs-agency', '/case-studies', '/insights', '/sectors', '/resources', '/resources/ai-production-readiness-checklist', '/resources/vendor-outage-and-breach-response', '/resources/ai-integration-cost-calculator', '/resources/software-development-cost-calculator', '/resources/roi-payback-calculator', '/tools', '/tools/break-even-calculator', '/tools/saas-metrics-calculator', '/tools/contractor-vs-employee-cost-calculator', '/tools/hourly-to-salary-calculator', '/authors/dhiraj-t-h', '/partnerships', '/careers', '/contact'];
  const urls = [
    ...top,
    ...capabilities.map((c) => `/services/${c.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...sectors.map((s) => `/sectors/${s.slug}`),
    ...cases.map((c) => `/case-studies/${c.slug}`),
    ...insights.map((i) => `/insights/${i.slug}`),
    ...roles.map((r) => `/careers/${r.slug}`),
    ...legalNav.map((l) => `/${l.slug}`),
  ];
  const posts = getPosts();
  const blog: MetadataRoute.Sitemap = [
    { url: BASE + '/blog', lastModified: posts[0] ? new Date(posts[0].date) : undefined, changeFrequency: 'daily', priority: 0.8 },
    ...posts.map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: new Date(p.updated || p.date), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
  // Local-language posts (German, Spanish), paired with their English version when they are a local version of one.
  for (const lang of LOCAL_LANGS) {
    const local = getPosts(lang);
    if (!local.length) continue;
    blog.push({ url: `${BASE}/${lang}/blog`, lastModified: new Date(local[0].date), changeFrequency: 'weekly', priority: 0.6, alternates: { languages: { en: BASE + '/blog', [lang]: `${BASE}/${lang}/blog` } } });
    for (const p of local)
      blog.push({
        url: `${BASE}/${lang}/blog/${p.slug}`,
        lastModified: new Date(p.updated || p.date),
        changeFrequency: 'monthly',
        priority: 0.6,
        ...(p.translationOf ? { alternates: { languages: { en: `${BASE}/blog/${p.translationOf}`, [lang]: `${BASE}/${lang}/blog/${p.slug}` } } } : {}),
      });
  }
  // Each page carries the day it was first published (scripts/page-dates.mjs); it never moves. A page without a date sends none.
  const dates = pageDates as Record<string, string>;
  const pages: MetadataRoute.Sitemap = urls.map((u) => ({
    url: BASE + u,
    ...(dates[u || '/'] ? { lastModified: new Date(dates[u || '/']) } : {}),
    changeFrequency: u === '' || u === '/insights' ? 'weekly' : 'monthly',
    priority: u === '' ? 1 : u.split('/').length === 2 ? 0.8 : 0.6,
  }));
  return [...pages, ...blog];
}
