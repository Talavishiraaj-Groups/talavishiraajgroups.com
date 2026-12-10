/**
 * Extra depth for service, sector and case study pages (added 10 Dec 2026 after AdSense flagged the
 * site for low value content: those pages were 300 to 450 words built on one template).
 *
 * Rules for everything in this folder: buyer guidance and method only. No prices, timelines, client
 * names, results or statistics that are not already published and sourced elsewhere on the site.
 * US English, no en or em dashes.
 */
export type Point = { title: string; text: string };
export type Faq = { q: string; a: string };

export type ServiceDepth = {
  /** What decides the size and shape of the work. */
  scope: Point[];
  /** How an engagement runs, in order. */
  steps: Point[];
  /** What the client holds at the end. */
  deliverables: string[];
  /** Mistakes buyers commonly make with this kind of work. */
  mistakes: Point[];
  /** Added to the service FAQs. */
  faqs: Faq[];
};

export type SectorDepth = {
  /** The systems and data a typical business in this sector runs on. */
  landscape: string;
  /** Where software, data and automation tend to pay off. */
  uses: Point[];
  /** Rules and constraints to plan for, stated without figures. */
  rules: string;
  /** Questions to answer before starting. */
  questions: string[];
  /** Added to the sector FAQs. */
  faqs: Faq[];
};

export type CaseDepth = {
  /** What carries over to other companies with the same problem. */
  lessons: Point[];
  /** How to tell whether you have the same problem. */
  check: string[];
};
