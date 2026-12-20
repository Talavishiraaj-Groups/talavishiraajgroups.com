/** The one author of every post. Facts here are the ones published on /about; add nothing that is not confirmed by Dhiraj. */
const BASE = 'https://www.talavishiraajgroups.com';
export const AUTHOR = {
  name: 'Dhiraj T H',
  role: 'Founder and Strategy, Talavishiraaj Groups',
  path: '/authors/dhiraj-t-h',
  photo: '/dhiraj-th-founder.jpg',
  bio: 'Sets the research direction and technical positioning at Talavishiraaj Groups, and is responsible for the standard every engagement is delivered against.',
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
  worksFor: { '@id': `${BASE}/#org` },
};
