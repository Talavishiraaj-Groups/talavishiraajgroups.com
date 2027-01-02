/**
 * Posts listed on /resources/vendor-outage-and-breach-response, newest first by each post's own date.
 * After publishing a post about a vendor outage, breach or critical flaw, add one line here:
 * the guide lists it, and the post links back to the guide on its own.
 * `lesson` says what a reader can use from the post, and only what the post itself supports.
 */
export const INCIDENT_GUIDE = { path: '/resources/vendor-outage-and-breach-response', name: 'Vendor outage and breach response guide' };

export type IncidentKind = 'Outage' | 'Breach' | 'Flaw' | 'Privacy';

export const incidents: { slug: string; who: string; kind: IncidentKind; lesson: string }[] = [
  { slug: 'ehr-downtime-senior-care-outages', who: 'WellSky, MatrixCare, PointClickCare', kind: 'Outage', lesson: 'The core system returns first. Account setup, data feeds and integrations can take days longer.' },
  { slug: 'claude-desktop-umber-finch', who: 'Claude Desktop', kind: 'Privacy', lesson: 'Personal plans on work laptops were in scope while company plans were not.' },
  { slug: 'employee-data-breach-notice-deadlines', who: 'Deloitte payroll data', kind: 'Breach', lesson: 'Working out whose data was in the files took longer than any other step.' },
  { slug: 'azure-outage-multi-region', who: 'Microsoft Azure', kind: 'Outage', lesson: 'A second region on the same platform can fail with the first.' },
  { slug: 'nemesiis-cve-2026-142748', who: 'ASP.NET on .NET Framework', kind: 'Flaw', lesson: 'Attacks began within a day of the patch, so waiting for a monthly patch round was too slow.' },
  { slug: 'hashicorp-breach', who: 'HashiCorp', kind: 'Breach', lesson: 'When a supplier cannot vouch for its next release, pin the version you run.' },
  { slug: 'microsoft-365-outage-teardown', who: 'Microsoft 365', kind: 'Outage', lesson: 'A service credit covers a small part of the working hours lost.' },
  { slug: 'bazaarvoice-third-party-data-breach', who: 'Bazaarvoice', kind: 'Breach', lesson: 'The vendor was hacked, but the duty to tell customers usually sits with the retailer.' },
];

export const inIncidentGuide = (slug: string) => incidents.some((i) => i.slug === slug);
