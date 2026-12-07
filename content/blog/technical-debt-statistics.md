---
title: "Technical debt statistics 2026: the numbers, checked"
description: "Technical debt statistics from Stripe, McKinsey, Deloitte, Protiviti, CAST, CISQ and peer reviewed research, each linked to its source, with what it measures."
date: 2026-12-07
catchup: true
author: Dhiraj T H
keyword: technical debt statistics
tags: [Statistics, Software, Modernization]
cover: { motif: bars, palette: ink, layout: number }
answer: "Technical debt takes 21% to 40% of IT spending (Deloitte, 2026) and about 30% of IT budgets (Protiviti). Developers in Stripe's survey put it at 13.5 hours of a 41.1 hour week, and a peer reviewed study measured 23% of development time wasted. CAST estimates the world would need 61 billion workdays to pay it off."
faq:
  - q: "What percentage of IT budgets goes to technical debt?"
    a: "Deloitte's 2026 Global Technology Leadership Study estimates 21% to 40% of IT spending. Protiviti's Global Technology Executive Survey found an average of 30% of IT budgets and 20% of resources. McKinsey's 2023 research said technical debt is about 40% of IT balance sheets."
  - q: "How much time do developers spend on technical debt?"
    a: "Stripe's 2018 survey of more than 1,000 developers gave an average of 13.5 hours a week out of 41.1. A study by Besker, Martini and Bosch, where developers reported twice a week for seven weeks, measured 23.1% of development time wasted, with a median of 17.1%."
  - q: "How much does technical debt cost the US economy?"
    a: "CISQ's 2022 report estimates the accumulated technical debt in US software at about $1.52 trillion. The better known $2.41 trillion figure from the same report is the total cost of poor software quality, most of it operational failures and cybercrime, not technical debt."
  - q: "Is 42% of developer time spent on technical debt?"
    a: "Not quite. The 42% figure adds Stripe's 13.5 hours of technical debt to 3.8 hours of bad code, then divides by the 41.1 hour week. Technical debt alone is about 33% of the week in that survey, and it is a self estimate, not a measurement."
  - q: "Which countries have the most technical debt?"
    a: "CAST's 2025 analysis of 10 billion lines of code put the United States first, at 2.07 workdays to repair each 1,000 lines, followed by Italy at 1.99 and France at 1.98. The UK was ninth at 1.60."
sources:
  - title: "Deloitte Insights: The hidden drag, quantified, technical debt's penalty on value and growth (March 2026)"
    url: "https://www.deloitte.com/us/en/insights/topics/technology-management/technical-debt-impact.html"
  - title: "Protiviti: Technical debt remains a major burden (Global Technology Executive Survey)"
    url: "https://www.protiviti.com/us-en/global-technology-executive-survey-tech-debt-major-burden"
  - title: "CAST: Companies worldwide burdened with 61 billion workdays of tech debt (September 2025)"
    url: "https://www.castsoftware.com/news/companies-worldwide-burdened-with-61-billion-workdays-of-tech-debt"
  - title: "Stripe: The Developer Coefficient (September 2018)"
    url: "https://stripe.com/files/reports/the-developer-coefficient.pdf"
  - title: "McKinsey: Tech debt, reclaiming tech equity (October 2020)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-debt-reclaiming-tech-equity"
  - title: "McKinsey: Demystifying digital dark matter (June 2022)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/demystifying-digital-dark-matter-a-new-standard-to-tame-technical-debt"
  - title: "McKinsey: Breaking technical debt's vicious cycle (April 2023)"
    url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/breaking-technical-debts-vicious-cycle-to-modernize-your-business"
  - title: "Besker, Martini and Bosch: Software developer productivity loss due to technical debt (Journal of Systems and Software, 2019)"
    url: "https://research.chalmers.se/publication/511450/file/511450_Fulltext.pdf"
  - title: "CISQ: The Cost of Poor Software Quality in the US, a 2022 Report"
    url: "https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/"
---

These are the technical debt statistics worth quoting in 2026, each linked to the study it comes from, with a line on what was actually measured. Many statistics pages repeat numbers third hand and lose the detail. We went back to the original reports, and where a number is often misquoted, we say so.

Technical debt here means the extra work a team does today because of shortcuts, old code and old systems from the past. For what it means for your own budget and how to measure it, read our guide to [what technical debt costs](/blog/technical-debt-cost).

```stats
[
  { "value": "21-40%", "label": "Share of IT spending taken by technical debt (Deloitte, 2026)" },
  { "value": "13.5 hrs", "label": "Weekly developer time on technical debt, of 41.1 hours (Stripe)" },
  { "value": "23%", "label": "Development time wasted, measured over seven weeks (Besker et al.)" },
  { "value": "61 billion", "label": "Workdays needed to pay off the world's technical debt (CAST, 2025)" }
]
```

## Technical debt statistics at a glance

| Statistic | Source | Year | What it measures |
| --- | --- | --- | --- |
| 21% to 40% of IT spending | Deloitte Global Technology Leadership Study | 2026 | Leaders' estimate across organizations |
| 30% of IT budgets, 20% of resources | Protiviti Global Technology Executive Survey | Survey average | Spend on managing technical debt |
| Nearly 70% say it has high impact on innovation | Protiviti | Survey average | Executive view |
| About 40% of IT balance sheets | McKinsey | 2023 | McKinsey research estimate |
| 10% to 20% extra on top of every project | McKinsey | 2023 | Added cost to work around existing debt |
| 20% to 40% of the technology estate's value | McKinsey survey of 50 CIOs | 2020 | Debt as a share of the value of all technology before depreciation |
| 13.5 of 41.1 weekly hours | Stripe and Harris Poll | 2018 | Developers' self estimate |
| 23.1% of development time wasted | Besker, Martini and Bosch | 2019 | Measured twice a week for seven weeks |
| 45% of code fragile | CAST | 2025 | Analysis of 10 billion lines of code |
| About $1.52 trillion | CISQ | 2022 | Accumulated US technical debt |

## How much of the IT budget goes to technical debt?

Three large studies land in a similar range, which makes this the best supported number on the page.

- [Deloitte's 2026 research](https://www.deloitte.com/us/en/insights/topics/technology-management/technical-debt-impact.html) estimates technical debt at 21% to 40% of an organization's IT spending, from its Global Technology Leadership Study. Its model also found infrastructure modernization alone could cut technical debt by 18% over five years.
- [Protiviti's survey](https://www.protiviti.com/us-en/global-technology-executive-survey-tech-debt-major-burden) found organizations spend an average of 30% of IT budgets and 20% of resources on managing technical debt. Nearly 70% said it has a high impact on their ability to innovate.
- McKinsey's 2023 research put technical debt at about 40% of IT balance sheets. It also found companies pay an extra 10% to 20% on top of any project's cost to deal with existing debt.

McKinsey's earlier survey (July 2020, 50 chief information officers at financial and technology firms with over $1 billion in revenue) found 10% to 20% of the budget meant for new products was diverted to debt. McKinsey's 2022 write up of the same survey added that 30% of those leaders believed more than 20% was diverted. In the 2020 survey, 60% said their debt had grown over the past three years.

## How much developer time does technical debt take?

- In [Stripe's Developer Coefficient](https://stripe.com/files/reports/the-developer-coefficient.pdf) (September 2018, more than 1,000 developers and more than 1,000 executives in the US, UK, France, Germany and Singapore), developers estimated 13.5 hours a week on technical debt and 3.8 hours on bad code, in a 41.1 hour week. Stripe put the yearly opportunity cost of bad code at nearly $85 billion worldwide.
- In a [peer reviewed study](https://research.chalmers.se/publication/511450/file/511450_Fulltext.pdf) by Terese Besker, Antonio Martini and Jan Bosch, 43 developers reported their wasted time twice a week for seven weeks. On average, 23.1% of development time was wasted because of technical debt (median 17.1%). A replication with 47 developers found 28.5%. The most common extra activity was additional testing.
- McKinsey quotes a cloud provider's chief information officer who said better debt management cut engineer time spent on the debt "tax" from 75% to 25%. That is one company's account, not a survey.

## How big is technical debt worldwide?

- [CAST's 2025 report](https://www.castsoftware.com/news/companies-worldwide-burdened-with-61-billion-workdays-of-tech-debt) (CAST is a software analysis company) analyzed 10 billion lines of code from 47,000 applications at 3,000 companies in 17 countries. It estimates 61 billion workdays would be needed to pay off the world's technical debt. It found 45% of code fragile, 32% bloated and 31% too rigid.
- CAST ranked the United States highest, at 2.07 workdays to repair 1,000 lines of code, then Italy (1.99) and France (1.98). India was fourth (1.84) and the UK ninth (1.60).
- [CISQ's 2022 report](https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/) estimates accumulated US technical debt at about $1.52 trillion.

## Technical debt statistics that are often misquoted

| What you will see | What the source says |
| --- | --- |
| "Developers spend 42% of their week on technical debt" | Stripe's 42% adds 13.5 hours of technical debt and 3.8 hours of bad code. Technical debt alone is about 33%, and it is a self estimate |
| "Technical debt costs the US $2.41 trillion a year" | $2.41 trillion is CISQ's total cost of poor software quality, mostly failures and cybercrime. Technical debt is the separate $1.52 trillion |
| "Technical debt is 40% of IT budgets" | McKinsey wrote about 40% of IT balance sheets. Deloitte's range is 21% to 40% of IT spending and Protiviti's average is 30% |
| "Modernization removes technical debt" | McKinsey reported in 2022 that almost half of firms that completed modernization programs did not reduce their debt |

## What these numbers mean for a business

The surveys agree on scale: somewhere between a fifth and two fifths of technology spending goes to old decisions. The measured study found close to a quarter of developer time lost. For a team of eight, that is close to two people's work every year.

The useful response is to measure your own share and pay down the debt in the systems you change most. Our guide to [legacy system modernization](/insights/legacy-system-modernization) covers when to refactor, replace or wrap an old system, and the [legacy system modernization service](/services/legacy-system-modernization) page covers the work itself.

We update this page when a major study is published. If you know of a primary source we have missed, tell us through the [contact page](/contact).
