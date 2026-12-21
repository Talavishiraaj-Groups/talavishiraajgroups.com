import type { Metadata } from 'next';
import legacy from '@/content/generated/seo-legacy.json';
import descriptions from '@/content/seo-descriptions.json';

/**
 * One place that sets every page's search and social metadata.
 *
 * Titles: from the previous site's live pages, tuned to what buyers type
 * ("Logistics Software Development Company"), so each URL keeps the title it
 * already ranks with. Pages the old site did not have keep their own.
 *
 * Descriptions: content/seo-descriptions.json, 120 to 155 characters each.
 *
 * Open Graph and Twitter: Next.js replaces (does not merge) a parent's openGraph
 * when a page sets its own, so every page gets the complete set here: type,
 * site name, locale, URL, title, description and image.
 */
const BASE = 'https://www.talavishiraajgroups.com';
const SITE = 'Talavishiraaj Groups';
const DEFAULT_IMAGE = { url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: SITE };

/**
 * Guides whose old title was the bare name of something we also sell or a sector we serve, so two of our
 * pages competed for one search. The service or sector page keeps the name; the guide is titled with the
 * question it answers. Changed 20 December 2026: each had 0 to 8 impressions in the three months before.
 */
const RETITLED: Record<string, string> = {
  '/insights/document-processing-automation': 'Is Document Automation Worth It, or Is a Form Better?',
  '/insights/erp-integration': 'Why ERP Integration Projects Overrun',
  '/insights/legacy-system-modernization': 'When to Replace a Legacy System, and When Not To',
  '/insights/supply-chain-visibility': 'Why Supply Chain Dashboards Disagree With Reality',
  '/insights/healthcare-interoperability': 'Why FHIR Alone Does Not Connect Healthcare Systems',
  '/insights/iot-device-management': 'What Breaks When an IoT Fleet Reaches 10,000 Devices',
};

const titles = legacy as Record<string, { title: string | null; description: string | null }>;
const desc = descriptions as Record<string, string>;

const plainTitle = (t: Metadata['title']) => (typeof t === 'string' ? t : t && typeof t === 'object' && 'absolute' in t ? String(t.absolute) : undefined);

export function withLegacySeo(path: string, meta: Metadata): Metadata {
  const old = RETITLED[path] ? { title: RETITLED[path], description: null } : titles[path];
  const description = desc[path] ?? old?.description ?? (typeof meta.description === 'string' ? meta.description : undefined);
  const titleText = old?.title ?? plainTitle(meta.title);
  // Page-relative titles get the site template; build the full text for social cards.
  const socialTitle = old?.title ?? (typeof meta.title === 'string' ? `${meta.title} | ${SITE}` : titleText) ?? SITE;
  const og = (meta.openGraph ?? {}) as Record<string, unknown>;
  const hasOwnImage = 'images' in og;
  return {
    ...meta,
    ...(old?.title ? { title: { absolute: old.title } } : {}),
    // Google shows about 60 characters: drop the brand suffix when it would push a page's own title past that.
    ...(!old?.title && typeof meta.title === 'string' && meta.title.length + SITE.length + 3 > 60 ? { title: { absolute: meta.title } } : {}),
    description,
    alternates: { canonical: path, ...(meta.alternates ?? {}) },
    openGraph: {
      type: 'website',
      siteName: SITE,
      locale: 'en_US',
      url: `${BASE}${path}`,
      ...(hasOwnImage ? {} : { images: [DEFAULT_IMAGE] }),
      ...og,
      title: socialTitle,
      description,
    } as Metadata['openGraph'],
    twitter: {
      card: 'summary_large_image',
      ...(hasOwnImage ? {} : { images: [DEFAULT_IMAGE.url] }),
      ...(meta.twitter ?? {}),
      title: socialTitle,
      description,
    } as Metadata['twitter'],
  };
}
