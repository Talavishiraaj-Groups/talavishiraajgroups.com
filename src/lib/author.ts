/** The one author of every post. Facts here are the ones published on /about; and on Dhiraj's own LinkedIn profile; add nothing else unless Dhiraj confirms it. Dhiraj asked on 20 December 2026 to leave out education and the names of institutes. */
const BASE = 'https://www.talavishiraajgroups.com';
export const AUTHOR = {
  name: 'Dhiraj T H',
  role: 'Founder and Strategy, Talavishiraaj Groups',
  path: '/authors/dhiraj-t-h',
  photo: '/dhiraj-th-founder.jpg',
  linkedin: 'https://www.linkedin.com/in/dhiraj-th',
  bio: 'Has worked in mechanical design, industrial automation, research instruments and software, and ran operations at a freelancing platform. Founded Talavishiraaj Groups in 2025 and is responsible for the standard every engagement is delivered against.',
};
/** From Dhiraj's public LinkedIn profile, read 20 December 2026. Newest first. */
export const CAREER = [
  { when: '2025 to now', role: 'Founder', org: 'Talavishiraaj Groups', what: 'Leads technology, research and delivery.' },
  { when: '2025 to 2026', role: 'Chief Operating Officer', org: 'GIGZS', what: 'Ran operations for a freelancing platform and led a 12 person product and delivery team.' },
  { when: '2024 to 2025', role: 'Software Engineer', org: 'WattWorker', what: 'Built platform features in Python, React and Node.js for a company working on battery swapping for electric trucks.' },
  { when: '2023 to 2024', role: 'R&D Mechanical Design Engineer', org: 'research instruments', what: 'Supported the design and documentation of precision instruments for scientific research.' },
  { when: '2023', role: 'Automation Engineer', org: 'Bosch Rexroth India', what: 'Wrote control scripts for industrial robots.' },
  { when: '2022', role: 'Mechanical Design Engineer', org: 'OrbitX India Aerospace', what: 'Designed parts for a small satellite.' },
];
/** One Person, one @id, so search engines tie every post to the same author page. */
export const authorLd = {
  '@type': 'Person',
  '@id': `${BASE}${AUTHOR.path}#person`,
  name: AUTHOR.name,
  jobTitle: 'Founder and Strategy',
  description: AUTHOR.bio,
  url: `${BASE}${AUTHOR.path}`,
  image: `${BASE}${AUTHOR.photo}`,
  sameAs: [AUTHOR.linkedin],
  worksFor: { '@id': `${BASE}/#org` },
};
