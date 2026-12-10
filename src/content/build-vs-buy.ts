/** The seven build vs buy questions: the interactive tool and the written version on /build-vs-buy both read this. */
export type Score = { build?: number; buy?: number; partner?: number; risk?: number };
export const Q: { q: string; help: string; opts: { l: string; s: Score }[] }[] = [
  { q: 'Is this thing how you win, or is it plumbing?', help: 'The single most decisive question in any build vs buy call. Build what customers choose you for. Buy the commodity parts that simply have to work.', opts: [
    { l: 'Customers would notice if we did it better than anyone', s: { build: 2 } },
    { l: 'Part of it is ours, the rest is standard', s: { partner: 2 } },
    { l: 'Nobody buys from us because of this', s: { buy: 2 } },
  ] },
  { q: 'How close does the best thing you can buy already get?', help: 'If an off the shelf product covers most of it, building the whole thing to gain the rest is rarely worth it. Weigh the gaps against lock in, and against what it would take to leave later.', opts: [
    { l: 'Nothing on the market really does this', s: { build: 2 } },
    { l: 'Something covers most of it, with gaps', s: { partner: 2 } },
    { l: 'Something covers nearly all of it', s: { buy: 2 } },
  ] },
  { q: 'How many parts of the business does this decision depend on?', help: 'This separates a question for one specialist from a question that needs someone looking across the seams. It is also where integration work hides, the most common source of overrun.', opts: [
    { l: 'Really just one team', s: {} },
    { l: 'Two, and they do not fully agree', s: { risk: 1 } },
    { l: 'Product, money, operations and tech all have a stake', s: { risk: 2 } },
  ] },
  { q: 'When do you need this working?', help: 'Time to market is where build and buy diverge most sharply. Published timelines put a focused in house build at months, and an off the shelf rollout at weeks.', opts: [
    { l: 'There is a deadline and missing it costs us', s: { buy: 1, partner: 1 } },
    { l: 'This quarter would be good, next is survivable', s: {} },
    { l: 'No external clock on it', s: { build: 1 } },
  ] },
  { q: 'If this turns out wrong in a year, how hard is it to undo?', help: 'Reversible decisions should be made quickly. Hard to reverse decisions deserve the homework.', opts: [
    { l: 'Awkward, but we could change course', s: {} },
    { l: 'Expensive and slow to unwind', s: { risk: 1 } },
    { l: 'We would be living with it for years', s: { risk: 2 } },
  ] },
  { q: 'Who maintains it in year two, and do they know that yet?', help: 'Ongoing maintenance runs roughly 15 to 25 percent of the original build cost every year, the largest missing piece in most total cost estimates.', opts: [
    { l: 'A named team, with the time already allowed for', s: { build: 1 } },
    { l: 'The people who build it, on top of everything else', s: { risk: 1, buy: 1 } },
    { l: 'We have not worked that out', s: { risk: 2, buy: 1 } },
  ] },
  { q: 'Who has told you it is a good idea?', help: 'Not a trick question. It matters whether the people encouraging it earn money from the answer.', opts: [
    { l: 'Someone with nothing to gain either way', s: {} },
    { l: 'Our own engineers, who would build it', s: { risk: 1 } },
    { l: 'An agency or vendor who would be paid to do it', s: { risk: 2 } },
  ] },
];

export const leanText = {
  build: { t: 'Build', d: 'Your answers describe something close to how you win, with nothing on the market that does it well and a team that can own it. That is the profile where building earns its cost.' },
  buy: { t: 'Buy', d: 'Your answers describe a utility: something that has to work rather than something customers choose you for. Paying to own a problem somebody else has already solved is the most common error in this category.' },
  partner: { t: 'Partner', d: 'Your answers sit in the middle: part of this is genuinely yours and part is standard. Buy a platform with a real interface and build only the part that differentiates you.' },
};

