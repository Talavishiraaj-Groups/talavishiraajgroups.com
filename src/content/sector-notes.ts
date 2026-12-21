/**
 * How each sector page opens, and the closing line that used to be identical on all of them.
 * rules: buyers who start from what they are allowed to do. field: equipment and sites. digital: products, portfolios and platforms.
 */
export type SectorShape = 'rules' | 'field' | 'digital';

export const sectorNotes: Record<string, { shape: SectorShape; ask: string }> = {
  'supply-chain-logistics': { shape: 'field', ask: 'Tell us which systems hold your movements and who reconciles them each morning. We will say where we would start, and whether a better export would do.' },
  manufacturing: { shape: 'field', ask: 'Tell us what your lines already record and which decision is still made without it. That is usually enough to say what the first step is.' },
  healthcare: { shape: 'rules', ask: 'Tell us which systems need to exchange data and who signs off on it. Please keep patient information out of the message.' },
  'financial-services': { shape: 'rules', ask: 'Tell us about the decision, who reviews it, and what they need to see. Please keep customer data out of the message.' },
  'iot-connected-devices': { shape: 'field', ask: 'Tell us where the device stands today, from board to cloud, and which part is waiting on another team.' },
  saas: { shape: 'digital', ask: 'Tell us what still depends on someone remembering: onboarding, support or the monthly numbers. We will tell you which one we would fix first.' },
  agritech: { shape: 'field', ask: 'Tell us what your sensors collect and the decision in the field it should change. If no decision comes to mind, that is the place to start.' },
  ecommerce: { shape: 'digital', ask: 'Tell us where stock, catalog and orders live, and which mismatch your customers notice first.' },
  'agetech-care': { shape: 'rules', ask: 'Tell us who receives the alerts, how many they get, and what they do with them. Please keep details of residents out of the message.' },
  'research-development': { shape: 'digital', ask: 'Write down the technical question and the investment decision waiting on it. We will tell you whether a study, a test rig or a prototype would answer it.' },
  'biotechnology-life-sciences': { shape: 'rules', ask: 'Tell us what the analysis does, who can run it today, and who needs to be able to run it next.' },
  'electric-vehicles-charging': { shape: 'field', ask: 'Tell us how many chargers are live, how you hear about a fault now, and which systems disagree about a session.' },
  'water-utilities': { shape: 'rules', ask: 'Tell us which assets have telemetry, how long the history goes back, and what you must report and when.' },
  'chemical-process-industries': { shape: 'rules', ask: 'Tell us the question that takes a week to answer, and the systems somebody opens to answer it.' },
  insurance: { shape: 'rules', ask: 'Tell us which assessment waits for the same few people, and how a decision has to be explained afterwards. Please keep policyholder data out of the message.' },
  'real-estate-proptech': { shape: 'digital', ask: 'Tell us which portfolio question takes the longest, and the property, tenancy and building systems behind it.' },
  'education-edtech': { shape: 'digital', ask: 'Tell us where enrollment, teaching and assessment data sit, and what you would do if you saw a problem mid-term. Please keep learner data out of the message.' },
  'construction-infrastructure': { shape: 'field', ask: 'Tell us how progress gets from the site to the report, and how many days that takes.' },
  telecommunications: { shape: 'digital', ask: 'Tell us which questions come in hourly and get answered nightly, and the tools your team correlates by hand.' },
};
