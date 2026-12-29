---
title: "Software project late? Price recovery, re-scope or stop"
description: "Software project late? Re-estimate from accepted work, price each option in dollars, and use the contract levers you already have before you add people."
date: 2026-12-21
author: Dhiraj T H
keyword: software project late
tags: [Decision, Delivery, Project risk]
cover: { motif: flow, palette: ember, layout: data }
answer: "When a software project is late, re-estimate the remaining work from what has been accepted so far, then price three options: cut scope to a must-have release, add time with the same team, or add people. In our worked example, cutting scope launches one month late for 17% more money, while adding time costs 67% more and adding two people 79% more. Stop if the must-have release is not worth 1.7 times its new estimate."
faq:
  - q: "What to do when a project is delayed?"
    a: "First measure how late it really is: count only work you have tested and accepted, and divide the remaining work by that pace. Then price the options (cut scope, add time, add people, change team, stop) against each other in dollars and months. Only then talk dates with the vendor, in writing."
  - q: "What to say when a project is delayed?"
    a: "Give your board or customers one new date tied to a smaller first release, the reason in one sentence, and the next checkpoint where they will see working software. Avoid a new date for the full original scope until the team has hit two re-planned milestones in a row."
  - q: "Should I add more developers to a late software project?"
    a: "Usually not in the last few months. Fred Brooks showed in The Mythical Man-Month that new people need training by the existing team and that coordination grows as n(n-1)/2, so four people have 6 lines of communication and six have 15. In our example, two extra people finish 1.5 months sooner than the same team alone, at $45,000 more, and still later than cutting scope."
  - q: "Can I terminate a software development contract because the project is late?"
    a: "Only on the terms the contract gives you. A master software development agreement filed with the SEC in 2020 lets the customer end a statement of work without cause on five days' notice, or for an uncured material breach, and requires the developer to hand over all work product, complete or not. Read your own termination and handover clauses before you threaten either."
sources:
  - title: "Flyvbjerg and Budzier: Why Your IT Project May Be Riskier than You Think (Harvard Business Review, 2011; arXiv preprint)"
    url: "https://arxiv.org/abs/1304.0265"
  - title: "Budzier and Flyvbjerg: Double Whammy, How ICT Projects are Fooled by Randomness and Screwed by Political Intent (arXiv, 2013)"
    url: "https://arxiv.org/abs/1304.4590"
  - title: "Frederick P. Brooks Jr.: The Mythical Man-Month, chapter 2 (Carnegie Mellon course copy)"
    url: "https://www.cs.cmu.edu/~15712/papers/mythicalmanmonth00fred.pdf"
  - title: "U.S. SEC EDGAR: Master Software Development Agreement, Exhibit 4.19 (filed 2020)"
    url: "https://www.sec.gov/Archives/edgar/data/1527762/000110465920072895/tm206806d1_ex4-19.htm"
  - title: "Ruzora: What to Do When Your Software Project Is Late (16 September 2026)"
    url: "https://www.ruzora.com/blog/what-to-do-when-your-software-project-is-late"
---

When a software project is late, the first number you get is usually the wrong one. The vendor says "two more weeks" and that estimate is built on the same assumptions that just failed. Before you agree to anything, re-estimate from the work you have actually accepted, then put a dollar figure and a date on each option. This post does that for one worked project, and shows the contract levers most buyers forget they have.

```flow
{ "title": "How to decide what to do with a late software project", "nodes": [ { "label": "Count accepted work", "note": "tested by you, not reported" }, { "label": "Re-estimate at real pace" }, { "label": "Price each option", "note": "dollars and months" }, { "label": "Apply the 1.7 test", "note": "is the release still worth it?" }, { "label": "Use the contract", "note": "change, extend or exit" } ], "highlight": 3 }
```

## How late is your software project, really?

Divide the work left by the pace you have actually achieved. That pace comes from features you have tested and accepted, not from the percent complete in a status report, which counts code written rather than code that works.

Fred Brooks made the same point in 1975 in [The Mythical Man-Month](https://www.cs.cmu.edu/~15712/papers/mythicalmanmonth00fred.pdf). His example is a job estimated at 12 person-months, given to three people for four months. When the first milestone lands after two months instead of one, he asks whether only the first part was misestimated or the whole plan was. If the whole plan was low, the remaining work is not 9 person-months but 18. Assume the second case until the team shows you otherwise: it is the more common one.

How common? Bent Flyvbjerg and Alexander Budzier at Oxford studied 1,471 IT projects, 83% of them in the US. The [average project ran 27% over budget and 55% over schedule](https://arxiv.org/abs/1304.4590). The projects that went over budget at all averaged 70% over on cost and 60% on schedule. And one in six was what they call a black swan, at about 200% over on cost and almost 70% over on time ([Harvard Business Review, 2011](https://arxiv.org/abs/1304.0265)). A project that has already slipped is in the group that overruns, so plan with that group's numbers.

If the delay means a re-scope, the [software development cost calculator](/resources/software-development-cost-calculator) gives a fresh range for the smaller release.

## A worked example: four people, six months, month four

Here is the project we will price. The figures are ours, chosen to be typical of a mid-size business application; swap in your own.

| Item | Plan | At the end of month 4 |
| --- | --- | --- |
| Team | 4 people | 4 people |
| Effort | 24 person-months | 16 person-months spent |
| Cost at $15,000 per person-month (our assumption) | $360,000 | $240,000 spent |
| Scope accepted by the buyer | 100% by month 6 | 40% |
| Pace | 4.2% of scope per person-month | 2.5% of scope per person-month |
| Effort left at the real pace | 8 person-months | 24 person-months |

The status report for this project might well say 70% complete. Counting only accepted work, it is 40% done, and at the pace achieved so far the remaining 60% needs another 24 person-months. That is the honest starting point.

The $240,000 already spent is gone whichever option you pick. Leave it out of the decision. The only question is what the remaining money buys.

## What does each option cost?

Cutting scope to a must-have release is cheapest and fastest in our example. Adding time with the same team is predictable but expensive. Adding people costs the most and still finishes after the re-scoped release.

```chart
{ "title": "Total cost of the worked project by option", "unit": "$", "data": [ { "label": "Original plan", "value": 360000 }, { "label": "Cut to must-haves", "value": 420000 }, { "label": "Same team, more time", "value": 600000 }, { "label": "Add two people", "value": 645000 } ], "highlight": 1, "note": "Our calculation: 4 person team at $15,000 per person-month, 40% of scope accepted after 16 person-months" }
```

| Option | How we worked it out | Live at | Total cost |
| --- | --- | --- | --- |
| Cut to must-haves | Half of the remaining scope is needed for launch: 30% of the whole at 2.5% per person-month is 12 person-months, 3 months for 4 people | End of month 7 | $420,000 (+17%) |
| Same team, more time | All 60% left: 24 person-months, 6 months for 4 people | End of month 10 | $600,000 (+67%) |
| Add two people | Month 5: six people paid, but one existing developer spends it training the two new ones, so 3 person-months of progress. Then 21 person-months over 6 people, 3.5 months | Middle of month 9 | $645,000 (+79%) |
| Change vendor | The new team has to learn the whole codebase at once, which is the training cost of adding people, paid by every person | Later than adding people | Not priced: depends on the code you get back |
| Stop | No further spend | Never | $240,000 (already spent) |

Two things stand out. The "same team, more time" option lands at 67% over on both cost and schedule, close to the black swan schedule figure in the Oxford study. And the cut to must-haves leaves the other 30% of scope (another 12 person-months, $180,000 at the same pace) for a second release, which you can then decide on with real users behind you.

## Should you add developers to a late project?

Rarely, and almost never in the last two or three months. Brooks's law says that adding people to a late software project makes it later. His reasons are training, which the existing team has to give, and coordination: if every part must be agreed with every other part, the lines of communication grow as n(n-1)/2. Four people have 6, six people have 15.

Our table is kind to the "add people" option. It counts one month of training by one person and nothing for the extra coordination, and still it costs $225,000 more than cutting scope and goes live a month and a half later. Adding people pays when two conditions hold together: plenty of calendar time remains, and the work splits into pieces that do not depend on each other (a separate mobile app, a separate integration). If neither holds, spend the money on scope decisions instead.

## Recover, re-scope or stop: the 1.7 test

Continue only if the release you now plan is worth at least 1.7 times its new estimate. The 1.7 comes from the Oxford data: projects that went over budget at all averaged 70% over. Your project is already in that group, so treat the vendor's new figure as the start of the range.

In the example, the must-have release needs $180,000 more. Times 1.7, that is about $306,000. When launching those features is worth more than $306,000 to the business over the period you care about (time saved, revenue, a contract you can bid for), carry on with the cut scope. Below that, cut further or stop. Stopping at $240,000 is a loss; stopping at $600,000 after a string of "two more weeks" is a bigger one.

```compare
{ "title": "What to do with the worked project", "options": [ { "name": "Cut to must-haves", "tag": "Most late projects", "best": true, "points": ["Live 1 month late", "+$60,000 on the plan", "Second release decided later"] }, { "name": "Same team, more time", "tag": "Scope truly fixed", "points": ["Live 4 months late", "+$240,000 on the plan", "Only if every feature is required on day one"] }, { "name": "Add people", "tag": "Lots of time left, separable work", "points": ["Live 2.5 months late", "+$285,000 on the plan", "Brooks's law applies"] }, { "name": "Stop", "tag": "Fails the 1.7 test", "points": ["No further spend", "Take the code and documents", "Re-plan or buy instead"] } ], "verdict": "Cut to a must-have release unless the full scope is needed on launch day, and stop if that release fails the 1.7 test" }
```

## What does your contract let you do?

Usually more than buyers use. We read a [master software development agreement filed with the US Securities and Exchange Commission (SEC)](https://www.sec.gov/Archives/edgar/data/1527762/000110465920072895/tm206806d1_ex4-19.htm) in 2020. It is a template with negotiable options in brackets, so treat it as a checklist of clauses to look for in your own contract, not as the standard.

| Clause in that agreement | What it lets the buyer do when the project is late |
| --- | --- |
| Change requests (section 3.4) | Ask in writing to cut scope; the developer must send a change proposal with the effect on fees and dates within 3 days |
| Effect of customer delays (section 4.3) | Limits the developer's extension to the length of the buyer's own delay, and a buyer who does not answer within 3 days is treated as accepting the new dates |
| Project manager (section 2.9) | Requires a named project manager with authority over the developer's work, who must be replaced if they leave |
| Termination (section 14.3) | End a statement of work without cause on 5 days' notice, or for a material breach left uncured 5 days after written notice |
| Effect of termination (section 14.4) | Developer hands over all work product, complete or incomplete, helps move the work to a new provider (at the buyer's cost in one bracketed option) and refunds prepaid fees pro rata |

Section 4.3 cuts both ways. Ruzora's [guide to late projects](https://www.ruzora.com/blog/what-to-do-when-your-software-project-is-late) makes the point that a good share of delays sit on the owner's side: an unanswered question, a missing account, content never sent. With a clause like 4.3 in your contract, every day you are the blocker is a day the vendor can add to the plan, so clear your own list first.

A contract with no handover clause needs fixing before anything else. Ask for the source code, the build instructions and the accounts the system runs on to move into your name now, while the relationship still works. We cover what code ownership looks like in the [freelance developer vs agency guide](/blog/freelance-developer-vs-agency).

### Questions to put to your vendor this week

Send these in writing and ask for written answers. A vendor that answers them plainly is one worth keeping.

1. Which features have passed your tests and ours, and which are only coded?
2. What is your new estimate for the remaining work, and what pace from the last two months is it based on?
3. Which delays come from waiting on us, with dates?
4. If we cut scope to the list we attach, what date and fee do you commit to, and what would make you miss it?
5. Who exactly is working on the project, and how many hours each week?
6. If we stopped today, what would you hand over, and how long would that take?

When the answers do not add up, an outside review is cheaper than another month of the same plan. The UK's major projects data in our post on [why government IT projects fail](/blog/why-government-it-projects-fail) shows how often self-ratings run greener than an independent view.

## Write down the accepted-work number before the next status call

Before your next meeting with the vendor, list every feature you have personally tested and accepted, and the person-months or dollars spent to date. Divide one by the other. That single figure, your real pace, tells you the true size of the remaining work, and it turns the conversation from "how much longer" into "which of these options".

Our [implementation and delivery](/services/implementation-and-delivery) team can run this arithmetic with you, review the contract levers or take over delivery through its [delivery and vendor management service](/services/delivery-and-vendor-management). The [software development cost calculator](/resources/software-development-cost-calculator) will price a re-scoped release.
