---
title: "Technical debt: what it costs and how to measure it"
description: "What technical debt costs a business, from Stripe, McKinsey and peer reviewed research, how to put a dollar figure on yours, and a plan to pay it down."
date: 2026-12-07
catchup: true
author: Dhiraj T H
keyword: technical debt
tags: [Software, Modernization, Engineering]
cover: { motif: layers, palette: ink }
answer: "Technical debt is the extra work your team does today because of shortcuts and old code from yesterday. Developers in Stripe's survey said 13.5 hours of a 41.1 hour week went on it, and a peer reviewed study measured 23% of development time wasted. Measure it in hours lost, fix the debt that slows your most changed systems, and budget for it every quarter."
faq:
  - q: "What is technical debt in simple terms?"
    a: "It is the cost of choosing a quick fix over a sound one in software. Like money borrowed, it charges interest: every later change to that code takes longer, breaks more often or needs more testing, until someone pays it back by rewriting or cleaning up the code."
  - q: "How much time do developers spend on technical debt?"
    a: "In Stripe's 2018 survey of more than 1,000 developers, the average estimate was 13.5 hours a week on technical debt out of a 41.1 hour week. A study by Besker, Martini and Bosch that tracked developers twice a week found an average of 23% of development time wasted because of it."
  - q: "How do you measure technical debt?"
    a: "The most useful business measure is time: hours your team loses to slow builds, rework, workarounds and extra testing in the systems you change most. Code analysis tools add a second view, and McKinsey has proposed a Tech Debt Score to compare companies, but hours lost is what a budget holder understands."
  - q: "Should you aim for zero technical debt?"
    a: "No. McKinsey's guidance is that zero debt would mean spending everything on cleanup and nothing on new features. Some debt is a sensible trade when speed matters. The goal is to know how much you carry, where it hurts, and to pay down the debt that costs you most."
  - q: "Does replacing a legacy system remove technical debt?"
    a: "Not by itself. McKinsey reported in 2022 that almost half of firms that completed modernization programs did not manage to reduce their technical debt. A new system built under the same deadlines and habits builds up its own debt quickly."
sources:
  - title: "Stripe: The Developer Coefficient (September 2018)"
    url: "https://stripe.com/files/reports/the-developer-coefficient.pdf"
  - title: "McKinsey: Tech debt, reclaiming tech equity (October 2020)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-debt-reclaiming-tech-equity"
  - title: "McKinsey: Demystifying digital dark matter, a new standard to tame technical debt (June 2022)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/demystifying-digital-dark-matter-a-new-standard-to-tame-technical-debt"
  - title: "McKinsey: Breaking technical debt's vicious cycle to modernize your business (April 2023)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/breaking-technical-debts-vicious-cycle-to-modernize-your-business"
  - title: "Besker, Martini and Bosch: Software developer productivity loss due to technical debt (Journal of Systems and Software, 2019)"
    url: "https://research.chalmers.se/publication/511450/file/511450_Fulltext.pdf"
  - title: "CISQ: The Cost of Poor Software Quality in the US, a 2022 Report"
    url: "https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/"
---

Technical debt is the extra work your software team does today because of shortcuts taken earlier. A rushed feature, a copied block of code, a database nobody wants to touch: each one makes the next change slower. Like a loan, it charges interest until someone pays it back.

For a business owner, the question is not whether you have technical debt. Every company with software does. The questions are how much it costs, where it hurts, and how much to spend fixing it. Here is what the research says, and a way to put a number on yours.

## How much does technical debt cost?

Four sources give a fair picture. They measure different things, so they do not add up to one figure. For the full list, see our [technical debt statistics](/blog/technical-debt-statistics), each linked to its study.

| Source | What they measured | Finding |
| --- | --- | --- |
| [Stripe, 2018](https://stripe.com/files/reports/the-developer-coefficient.pdf) | Survey of 1,000+ developers and 1,000+ executives in five countries | 13.5 hours of a 41.1 hour week on technical debt, plus 3.8 hours on bad code |
| Besker, Martini and Bosch, 2019 | 43 developers reporting twice a week for seven weeks | 23.1% of development time wasted (median 17.1%); a replication found 28.5% |
| McKinsey, 2020 | 50 chief information officers (CIOs) at financial and tech firms with over $1 billion revenue | 10% to 20% of the budget for new products diverted to debt; debt worth 20% to 40% of the technology estate |
| CISQ, 2022 | Estimate for the whole US economy | Accumulated technical debt of about $1.52 trillion |

The Stripe figure is a self estimate, so it may run high. The peer reviewed study by Besker and colleagues is smaller but tracked real weeks of work, and it still found close to a quarter of time lost. Most of that lost time went into extra testing. The same study found developers were often forced to add new debt while working around the old.

McKinsey's numbers matter most to budget holders. In its [2020 survey](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-debt-reclaiming-tech-equity), 60% of CIOs said their debt had grown over the previous three years. Its 2023 follow up said companies pay an extra 10% to 20% on top of the cost of any project to deal with existing debt.

```stats
[
  { "value": "13.5 hrs", "label": "Weekly time on technical debt in a 41.1 hour week (Stripe)" },
  { "value": "23%", "label": "Development time wasted, measured over seven weeks (Besker et al.)" },
  { "value": "10-20%", "label": "Extra paid on top of each project to handle existing debt (McKinsey)" }
]
```

The case for paying debt down is a payback case. The [ROI and payback calculator](/resources/roi-payback-calculator) turns hours saved and the cost of the work into payback months.

## How to put a dollar figure on your technical debt

You do not need a consultant for a first estimate. You need your team's honest time split and one cost per person.

Here is a worked example. It is our own arithmetic with made up inputs, so swap in yours. Take a team of 8 developers with a fully loaded cost of $150,000 each a year, or $1.2 million in total. If they lose 23% of their time to debt, as in the Besker study, that is about $276,000 a year. At Stripe's rate (13.5 of 41.1 hours, about 33%), it is close to $394,000.

That number is the interest. It does not include the slower launches, the outages or the developers who leave because the code is painful to work in. McKinsey lists all of these as common symptoms.

To get your own split, ask each developer to tag two weeks of work as new features, bug fixes, or time lost to workarounds, rework and fragile code. Two weeks is enough to see the pattern. Ask without blame, or people will under report.

## Where technical debt comes from

Most debt is a fair trade at the time it is taken. A startup that ships a rough version to win its first customers made a sensible choice. Debt turns harmful when nobody records it and nobody pays it back.

The usual sources:

- Deadlines that skip tests and documentation "for now"
- Old frameworks and libraries that stopped getting updates
- Systems joined by quick scripts instead of proper integrations
- Knowledge held by one person who has since left
- Data spread across copies that no longer agree

The last two are often the most expensive, because they turn every change into detective work. If your debt sits in an old core system, our guide to [legacy system modernization](/insights/legacy-system-modernization) covers when to refactor, replace or wrap it.

## A plan to pay down technical debt

McKinsey's advice is not to aim for zero. Zero debt means spending everything on cleanup and nothing on new work. The goal is to know what you carry and to pay down the debt that costs most.

```steps
["Measure: two weeks of time tagging shows how many hours debt costs", "Map: list the systems your team changes most often", "Rank: fix debt where high change meets high pain first", "Budget: set aside a fixed share of each quarter for paydown", "Track: repeat the time tagging every quarter and report the trend"]
```

Focus on the code you change. Ugly code that nobody touches costs almost nothing. Messy code in the billing system you change every week costs you every week.

Give it a standing budget. Teams that wait for a "cleanup quarter" rarely get one. A fixed share of every sprint is easier to protect. McKinsey quotes a cloud provider's CIO who said better debt management took engineer time spent on the debt "tax" from 75% to 25%.

Be careful with big rewrites. McKinsey reported in 2022 that almost half of firms that finished modernization programs failed to reduce their technical debt. A rewrite under the same deadlines builds new debt fast. If you do replace a system, plan the move with the same care as the build; [the risks of data migration](/blog/data-migration-risks) are where many of these projects go wrong.

## Signs your technical debt is now a business problem

Watch for these: simple changes taking weeks, the same bugs coming back, releases that need a weekend and a prayer, new hires taking months to be useful, and a growing list of things the team is afraid to touch. Any two of these mean the interest is already high.

If you are planning a rebuild and want a sense of scale, our [software development cost calculator](/resources/software-development-cost-calculator) gives market ranges. For help deciding between a refactor and a replacement, see [legacy system modernization](/services/legacy-system-modernization).
