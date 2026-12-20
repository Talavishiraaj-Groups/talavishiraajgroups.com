/** The one author of every post. Facts here are the ones published on /about; and on Dhiraj's own LinkedIn profile; add nothing else unless Dhiraj confirms it. Dhiraj asked on 20 December 2026 to leave out education, institutes and the list of past jobs; the LinkedIn link covers them. */
const BASE = 'https://www.talavishiraajgroups.com';
export const AUTHOR = {
  name: 'Dhiraj T H',
  role: 'Founder and Strategy, Talavishiraaj Groups',
  path: '/authors/dhiraj-t-h',
  photo: '/dhiraj-th-founder.jpg',
  linkedin: 'https://www.linkedin.com/in/dhiraj-th',
  bio: 'Has worked across mechanical design, industrial automation and software. Founded Talavishiraaj Groups in 2025 and is responsible for the standard every engagement is delivered against.',
};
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
