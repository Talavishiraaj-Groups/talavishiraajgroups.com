---
title: "Fixed price vs time and materials: when each one is cheaper"
description: "Fixed price vs time and materials for a US software build: one 1,000 hour job priced both ways, the break-even hour, and the 3 tests federal contract rules use."
date: 2027-01-01
author: Dhiraj T H
keyword: fixed price vs time and materials
tags: [Decision, Contracts, Pricing]
cover: { motif: bars, palette: ink, layout: data }
answer: "A fixed price costs less than time and materials only when the work overruns its estimate by more than the contingency the vendor added to the quote. With a 25% contingency on a 1,000 hour estimate, time and materials stays cheaper up to 1,250 hours. US federal rules allow time and materials only when the work cannot be estimated, and only under a ceiling the vendor exceeds at its own risk."
faq:
  - q: "What is the difference between fixed price and T&M?"
    a: "Under a fixed price the buyer pays one agreed sum for an agreed scope, and the vendor absorbs any extra hours needed to deliver it. Under time and materials (T&M) the buyer pays for every hour worked at agreed rates, plus materials at cost, so the buyer absorbs the extra hours. New features cost extra under both, through a change order."
  - q: "What is the difference between T&M and FFP?"
    a: "FFP means firm fixed price, the term used in US federal contracting. The Federal Acquisition Regulation prefers it whenever risk is small or can be predicted. It allows a T&M contract only after the contracting officer writes down that no other contract type fits, and only with a ceiling price that the contractor passes at its own risk."
  - q: "Is time and materials cheaper than fixed price for software?"
    a: "Often, when the scope is still moving. A fixed quote carries a contingency for the unknowns, and the buyer pays it even when nothing goes wrong. The TechFAR Hub, the US government's guide for agile software buying, warns that forcing a fixed price onto uncertain work pushes vendors to build in contingencies that raise the price."
  - q: "Does a capped time and materials contract protect my budget?"
    a: "Only if the cap is a true ceiling: hours above it are unpaid unless both sides sign a change. Many private contracts call a figure a cap when it is only the point at which the vendor must warn the buyer. Read the clause for who pays the hour after the cap is reached."
sources:
  - title: "Acquisition.gov: FAR 16.601, Time-and-materials contracts"
    url: "https://www.acquisition.gov/far/16.601"
  - title: "Acquisition.gov: FAR 16.202-2, Firm-fixed-price contracts, application"
    url: "https://www.acquisition.gov/far/16.202-2"
  - title: "Acquisition.gov: FAR 16.103, Negotiating contract type"
    url: "https://www.acquisition.gov/far/16.103"
  - title: "TechFAR Hub (US Digital Service): Contract types for agile development contracts"
    url: "https://techfarhub.usds.gov/solicitation/contract-design/"
  - title: "GAO-22-104806: Federal contracting, opportunities exist to reduce use of time-and-materials contracts (June 2022)"
    url: "https://www.gao.gov/products/gao-22-104806"
  - title: "DECODE: Offshore software development rates, 2026 guide (updated 22 October 2026)"
    url: "https://decode.agency/article/offshore-software-development-rates/"
---

Fixed price vs time and materials comes down to one number most buyers never ask for: the contingency inside the fixed quote. If the job overruns by less than that margin, time and materials was the cheaper deal. If it overruns by more, the fixed price wins. Below we price one 1,000 hour build both ways and borrow three tests from the US government's own contract rules.

```stats
[ { "value": "1,250 hours", "label": "where a fixed quote with a 25% contingency starts to beat time and materials on a 1,000 hour estimate (our calculation)" }, { "value": "$139 billion", "label": "spent by US federal agencies on time and materials and labor hour contracts in fiscal years 2017 to 2021, per GAO" }, { "value": "11% vs 1%", "label": "share of contract spending on those hourly contracts at civilian agencies against the Department of Defense" } ]
```

Most pages ranking for this question list pros and cons for each model, and several are written by agencies selling one of them. We took a different route. The US federal government, which the Government Accountability Office (GAO) says spends billions a year on services, has written down in the Federal Acquisition Regulation (FAR) when each model is allowed. Its tests work just as well for a 40 person company.

## Which is cheaper, fixed price or time and materials?

Time and materials is cheaper whenever the real hours land below the estimate plus the vendor's contingency. A fixed price is cheaper only when the overrun is bigger than that contingency. The break-even point is simple arithmetic: estimated hours multiplied by one plus the contingency.

A vendor quoting a fixed price is selling two things: the work, and insurance against its own estimate being wrong. That insurance is the contingency. It rarely appears as its own line on a quote, but it is there, because a firm that absorbed every overrun without one would not stay in business.

So the question to settle before choosing a model is how wrong the estimate is likely to be. The chart shows where the break-even sits for a 1,000 hour estimate at five contingency levels.

```chart
{ "title": "Hours at which a fixed quote becomes the cheaper deal (1,000 hour estimate)", "unit": "", "data": [ { "label": "10% contingency", "value": 1100 }, { "label": "20% contingency", "value": 1200 }, { "label": "25% contingency", "value": 1250 }, { "label": "30% contingency", "value": 1300 }, { "label": "40% contingency", "value": 1400 } ], "highlight": 2, "note": "Our calculation: break-even hours = estimate x (1 + contingency). Contingency levels are example inputs, not published vendor figures." }
```

One point changes the reading. Extra hours on the same scope are the vendor's problem under a fixed price. New features are not. Under either model, a feature nobody listed at signing comes back as a change order, so a fixed price protects the buyer from estimating error only, never from a growing wish list.

## The 3 tests US federal buyers must pass

Federal contracting officers cannot pick a contract type on taste. FAR Part 16, in the version effective 13 March 2026, sets conditions for each type, and those conditions double as a checklist for any company.

### Test 1: can the price be fair from day one?

[FAR 16.202-2](https://www.acquisition.gov/far/16.202-2) says a firm fixed price suits work described by "reasonably definite" specifications, where a fair price can be set at the outset. Its examples include real price competition, past purchases of the same thing, or uncertainties that can be named and costed. If three vendors can quote the same written scope and the quotes land close together, the work passes this test.

### Test 2: is an estimate genuinely impossible?

[FAR 16.601(c)](https://www.acquisition.gov/far/16.601) allows time and materials only when, at signing, nobody can say with reasonable confidence how big the job is or how long it will run. The same paragraph says plainly why: an hourly contract gives the contractor no profit reason to control cost or work efficiently, so the buyer has to watch the work closely. A company choosing T&M is choosing to supervise.

### Test 3: is there a ceiling, and who pays above it?

FAR 16.601(d) adds two conditions before any T&M contract is signed. The contracting officer writes a finding that no other type fits, and the contract carries a ceiling price. Above that ceiling, the contractor works at its own risk.

![FAR 16.601(d), which allows a time and materials contract only with a written finding and a ceiling price the contractor exceeds at its own risk](/blog-images/far-16-601-ceiling-price.png "From the regulation: FAR 16.601(d) | The second condition, highlighted, is the clause to look for in any capped contract. US federal text from acquisition.gov, public domain. Highlight ours.")

Raising that ceiling later is not a formality either. Under paragraph (e), the contracting officer must first analyze pricing, decide whether the increase is in the government's interest and record that decision in the file.

The rules also push buyers out of hourly billing once they know enough. FAR 16.103(c) tells officers to avoid long use of T&M after experience gives a basis for firmer pricing. [GAO's June 2022 review](https://www.gao.gov/products/gao-22-104806) found that civilian agencies put about 11% of contract spending into hourly contracts against 1% at the Department of Defense. It pointed to officials who found repetitive tasks, or tasks with stable hours, and moved those onto fixed prices.

## One 1,000 hour build, priced three ways

Here is the same job under three contracts. The inputs are ours: a 1,000 hour estimate, a $125 hourly rate and a 25% contingency. The rate sits at the middle of the $100 to $150 an hour that DECODE, a development agency, publishes for US software engineers in its [October 2026 rate guide](https://decode.agency/article/offshore-software-development-rates/). Scope does not change in any row; only the hours needed to deliver it do.

| Hours actually needed | Time and materials, no cap | Fixed price ($156,250) | T&M with a true $150,000 ceiling |
| --- | --- | --- | --- |
| 900 (estimate was high) | $112,500 | $156,250 | $112,500 |
| 1,100 (10% over) | $137,500 | $156,250 | $137,500 |
| 1,300 (30% over) | $162,500 | $156,250 | $150,000, vendor absorbs $12,500 |
| 1,600 (60% over) | $200,000 | $156,250 | $150,000, vendor absorbs $50,000 |

Read across the rows. In the first two, the fixed price costs $18,750 to $43,750 more than paying by the hour. Of these four rows, it pays off only at 30% over, and then by $6,250.

The capped column looks best in every row, and that is the trap. A vendor asked for a true ceiling at $150,000 is likely to price that risk, through a higher rate or a higher ceiling, because the ceiling is the same contingency moved to a different line. Under a fixed price, a vendor facing a 60% overrun has every reason to cut testing or argue that tasks count as new scope. In our reading, a low fixed price on a vague brief is the riskiest of the three for the buyer.

For a quick range on a build before any quote arrives, our [software development cost calculator](/resources/software-development-cost-calculator) turns team size and duration into a budget.

## Is a capped time and materials contract really capped?

Not always. In a private contract the word cap can mean a number at which the vendor must simply warn the buyer and ask for more budget. That is a notice threshold, and the buyer still owes every hour above it.

FAR 16.601(d) sets the stronger version: the contractor passes the ceiling at its own risk. Before signing a capped deal, find the clause and ask three questions of it:

- What happens to an hour worked after the ceiling is reached: unpaid, or billed once the buyer agrees?
- Who can raise the ceiling, and does the contract require a written reason and a new estimate first?
- Does the vendor have to report hours used against the ceiling, and how often?

If the answers are "billed anyway", "the project manager by email" and "at the end", the cap is decoration.

## When does a mixed contract beat both?

For most first builds, a split contract does. The [TechFAR Hub](https://techfarhub.usds.gov/solicitation/contract-design/), run by the US Digital Service to guide agile software buying, describes this path: a fixed price for work that can be priced now, hourly terms for the part still uncertain, and a move to fixed pricing once the team's pace is known. FAR 16.104(e) makes a similar point, asking officers to price at least part of a contract on a fixed basis when the whole cannot be.

```flow
{ "title": "A split contract for a first software build", "nodes": [ { "label": "Fixed price discovery", "note": "scope, risks, first estimate" }, { "label": "Sprints under a true ceiling", "note": "hourly or per sprint" }, { "label": "Pace measured", "note": "hours per feature known" }, { "label": "Fixed price per release", "note": "for stable, repeated work" } ], "highlight": 1, "note": "Our summary of the TechFAR Hub's hybrid structure and FAR 16.103(c)" }
```

TechFAR's own sample shows a 100 day baselining phase, after which both sides agree the team's capacity and buy sprints up to a not-to-exceed sum. It also notes that fixed price agile contracts can run in short option periods of three to six months, so the buyer never commits to more than one period's worth of guessing.

```compare
{ "title": "Fixed price, time and materials, or split", "options": [ { "name": "Fixed price", "tag": "Written, stable scope", "points": ["Vendor carries estimating error", "Buyer pays the contingency even when nothing goes wrong", "Every new idea becomes a change order"] }, { "name": "Time and materials", "tag": "Research and unknowns", "points": ["Buyer pays only for hours worked", "Buyer carries every overrun", "Needs close supervision of hours"] }, { "name": "Split contract", "best": true, "tag": "Most first builds", "points": ["Fixed price discovery", "Sprints under a true ceiling", "Fixed price per release once pace is known"] } ], "verdict": "Split for most first builds: pay by the hour only while the work is genuinely unknown, and under a ceiling the vendor exceeds at its own risk." }
```

## What should a buyer ask a vendor before signing?

Five questions separate a fair quote of either kind from a risky one:

1. How many hours does this fixed price assume, and at what rate? The difference from the price is the contingency.
2. Which parts of the estimate are the least certain, and how wide is the range for each?
3. What counts as a change order, and who decides when a task is new scope?
4. For hourly work, is the ceiling one the vendor exceeds at its own risk?
5. When will enough be known to move the rest of the work onto a fixed price?

A vendor who answers the first question openly is telling you how it priced the risk. Our [statement of work guide](/blog/statement-of-work-software-development) shows where those answers belong in the contract, and [freelance developer vs agency](/blog/freelance-developer-vs-agency) covers who to ask in the first place.

Dates matter here as well. If the build is already late under either model, [our guide to pricing recovery, re-scope or stop](/blog/software-project-late) picks up where this one ends.

## Write your own break-even before the first quote arrives

Take your best guess at the hours, then write down how far off it could be: a small margin if three vendors could quote the same document, a large one if nobody has built anything like it before. Multiply the hours by one plus that margin. That is the point at which a fixed price starts to earn its premium, and any fixed quote whose implied contingency sits well above your margin is charging for risk you do not have.

When the margin is large, put a fixed price on discovery first and let it shrink. To have a quote's hours, rate and contingency separated out, or a split contract drafted around your ceiling, our [implementation and delivery team](/services/implementation-and-delivery) does this through [vendor and delivery management](/services/delivery-and-vendor-management). We reply within one business day.
