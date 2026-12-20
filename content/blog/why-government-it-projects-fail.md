---
title: "Why government IT projects fail: 189 UK projects rated"
description: "Why government IT projects fail, from our analysis of the UK's 189 major projects: self-ratings run greener, money goes unspent and ICT runs 10.7 years."
date: 2026-12-20
author: Dhiraj T H
keyword: why government it projects fail
tags: [Benchmark, Delivery, Project risk]
cover: { motif: grid, palette: mint, layout: number }
answer: "Government IT projects fail mostly on schedule, not budget. In the UK's 189 major projects at 31 March 2026, 54% of those with spending data forecast spending at least 5% below plan for the year, usually because work slipped. Projects rated by their own leaders were Green 25% of the time; projects rated independently were Green 7% of the time and Red 30%."
faq:
  - q: "Why do most IT projects fail?"
    a: "In the UK major projects data, the common causes named by departments are optimistic plans, delays that push work and money into later years, and scope that has to be reset. The Ministry of Defence says one of its IT programmes is 12 months behind because of overly optimistic planning assumptions and funding and resource constraints."
  - q: "What is the failure rate of government IT projects?"
    a: "There is no single official failure rate. The UK publishes a delivery confidence rating instead. At 31 March 2026, of 189 projects, 34 (18%) were rated Red, meaning successful delivery appears unachievable without major change, 109 (58%) Amber and 29 (15%) Green, with 17 exempt. A Red rating is a warning, not a verdict: NISTA says it does not mean the project will fail."
  - q: "What does a Red, Amber or Green delivery confidence assessment mean?"
    a: "Green means delivery on time, budget and quality appears highly likely. Amber means delivery appears feasible but significant issues already need management attention. Red means delivery appears unachievable unless the project is rescoped or its viability reassessed. The definitions are in Annex A of the government's annual report."
  - q: "Who rates UK major projects, the project or NISTA?"
    a: "Both, depending on timing. The project's senior responsible owner reports a rating every quarter. Where NISTA has given active support or run an independent assurance review in the previous six months, NISTA's own rating is published instead. In the 2025 to 2026 data, 81 ratings came from NISTA and 91 from project leaders."
  - q: "How long do government IT projects take?"
    a: "In the UK portfolio, ICT projects take 10.7 years on average and transformation and service delivery projects 7.3 years, according to NISTA's 2025 to 2026 report. One of the longest ICT entries, the Emergency Services Mobile Communications Programme, started in June 2011 and forecasts completion in November 2030."
sources:
  - title: "NISTA: Major Projects Annual Report 2025-26 (GOV.UK)"
    url: "https://www.gov.uk/government/publications/nista-major-projects-annual-report-2025-26/nista-major-projects-annual-report-2025-26"
  - title: "NISTA: Major Projects Annual Report 2025-26 data (CSV, 189 projects)"
    url: "https://assets.publishing.service.gov.uk/media/6a4fb28da6586e258d371bfd/NISTA_Major_Projects_Annual_Report_2025-2026_Data.csv"
  - title: "GOV.UK: Government major projects demonstrate strong foundations for delivery"
    url: "https://www.gov.uk/government/news/government-major-projects-demonstrate-strong-foundations-for-delivery"
  - title: "NISTA: Annual Report 2024-25, Annex A on delivery confidence ratings"
    url: "https://www.gov.uk/government/publications/nista-annual-report-2024-2025/nista-annual-report-2024-25"
  - title: "US GAO: High-Risk Series, Improving the Management of IT Acquisitions and Operations"
    url: "https://www.gao.gov/highrisk/improving-management-it-acquisitions-and-operations"
---

Why do government IT projects fail? The UK publishes the closest thing to an answer: a rating, a budget line and a written explanation for each of its 189 largest projects. We downloaded the [National Infrastructure and Service Transformation Authority (NISTA) dataset](https://assets.publishing.service.gov.uk/media/6a4fb28da6586e258d371bfd/NISTA_Major_Projects_Annual_Report_2025-2026_Data.csv) for the year to 31 March 2026 and ran our own numbers on it. Three patterns stand out, and every one of them applies to a company running a large software, ERP or data program.

The short version: these projects rarely blow their annual budget. They spend less than planned, because work slips. And the people running a project rate it far more kindly than the independent reviewers do.

```stats
[ { "value": "25% vs 7%", "label": "Share rated Green when project leaders rate themselves, against NISTA's independent ratings" }, { "value": "54%", "label": "Projects with spending data forecasting at least 5% under their plan for the year" }, { "value": "10.7 years", "label": "Average length of a UK government information and communications technology (ICT) project, per NISTA" } ]
```

## What the UK data covers

The Government Major Projects Portfolio is the list of projects that need Treasury approval because they exceed a department's spending authority or are novel, complex or contentious. At 31 March 2026 it held 189 projects from 20 departments, with a whole life cost of £924.2 billion, according to the [NISTA annual report published on 13 July 2026](https://www.gov.uk/government/publications/nista-major-projects-annual-report-2025-26/nista-major-projects-annual-report-2025-26).

The projects fall into four groups. Two of them, information and communications technology (ICT) and transformation, look most like private sector technology work:

| Category | Projects | Average length (NISTA) | Rated Red | Rated Green |
| --- | --- | --- | --- | --- |
| Information and communications technology (ICT) | 22 | 10.7 years | 3 | 5 |
| Government transformation and service delivery | 61 | 7.3 years | 9 | 11 |
| Infrastructure and construction | 68 | 14.8 years | 10 | 12 |
| Military capability | 38 | 20.3 years | 12 | 1 |

Counts of Red and Green are ours, from the published data, using whichever rating was published for each project. Projects exempt from publication on security or commercial grounds are left out of those two columns.

Each project carries a delivery confidence assessment. Green means delivery on time, budget and quality "appears highly likely". Amber means it "appears feasible but significant issues already exist". Red means it "appears to be unachievable" without rescoping or a fresh look at viability. Those are the definitions in Annex A of [NISTA's 2024 to 2025 report](https://www.gov.uk/government/publications/nista-annual-report-2024-2025/nista-annual-report-2024-25).

Across the whole portfolio, 29 projects were Green (15%), 109 Amber (58%), 34 Red (18%) and 17 exempt (9%). NISTA stresses that a Red rating is a snapshot and does not mean the project will fail.

## Who rates the project matters more than you would think

This is the finding we did not expect. The data file has two rating columns. Each quarter the senior responsible owner, the official accountable for the project, reports a rating. But where NISTA has supported the project or run an independent assurance review in the last six months, the report publishes NISTA's rating instead. So 81 projects carry an independent rating and 91 carry their own leader's.

The two groups look very different:

```chart
{ "title": "Share of projects rated Red, by who gave the rating", "unit": "%", "data": [ { "label": "Independent (NISTA), 81 projects", "value": 30 }, { "label": "Self-rated (project leader), 91 projects", "value": 11 } ], "highlight": 0, "note": "Our calculation from the NISTA 2025-26 data file. Green: 7% independent, 25% self-rated. Amber is about 63% in both groups." }
```

Self-rated projects were Green 23 times out of 91 (25%) and Red 10 times (11%). Independently rated projects were Green 6 times out of 81 (7%) and Red 24 times (30%).

Be fair about what this shows. It does not prove that project leaders inflate their scores. NISTA reviews are not random: a project in trouble is more likely to get NISTA support, and so more likely to carry NISTA's rating. Some of the gap is selection. But the pattern holds inside every category. Among transformation projects, 1 of 30 self-rated projects was Red against 8 of 27 rated by NISTA. Among infrastructure projects, 10 of 35 self-rated were Green against 2 of 26 rated by NISTA.

![NISTA report paragraph explaining which major projects are rated by NISTA and which by their own leaders](/blog-images/nista-delivery-confidence-ratings.png "From the report: NISTA | Who gives each rating, from section 9 of the NISTA annual report 2025-26. Highlight ours. Contains public sector information licensed under the Open Government Licence v3.0.")

The lesson for a company is simple. The person who owns a project is the worst-placed person to grade it, however honest they are. They see the plan they wrote, the team they hired and the fixes already under way. An outsider sees the gap between the plan and the evidence.

## Underspending is the warning sign

Most people expect failing projects to overspend. In this data the opposite is far more common. Each project reports its budget for the year (the baseline) and its forecast spend. The published variance column hides the direction, so we worked it out from the two figures for the 144 projects that report both.

```chart
{ "title": "Projects that spent at least 5% under plan for the year", "unit": "%", "data": [ { "label": "Military capability (23)", "value": 78 }, { "label": "ICT (17)", "value": 59 }, { "label": "Transformation and service delivery (50)", "value": 48 }, { "label": "Infrastructure and construction (54)", "value": 48 } ], "highlight": 1, "note": "Our calculation from the NISTA 2025-26 data file: forecast against baseline for the year. Only 17 of 144 projects (12%) were more than 5% over." }
```

Across all 144, 78 projects (54%) forecast spending at least 5% below their plan for the year, 49 (34%) were within 5% either way, and 17 (12%) were more than 5% over. Together the forecasts came in 8% below the combined plan for the year. For ICT the median project was 11.7% under.

Why does that matter? Because on a funded project, money not spent usually means work not done. When we searched the written explanations of the 78 underspending projects, 42 used words such as "delay", "slip" or "re-profile". The Ministry of Justice networks project put it plainly: "The underspend is due to reduced in-year activities, requiring costs to be re-profiled into future years."

Not every underspend is a delay. The Home Office's Law Enforcement Data Service says its reported gap compares a baseline that includes optimism bias with actual spend, and that its real variance was 4.6%. So read the explanation before you panic. But as a first screen, a project that is spending well below plan is usually a project that is running late.

## Why government IT projects fail, in their own words

The written explanations in the data file are more useful than the ratings. Four cases from the ICT category show the patterns that matter to any buyer.

### Optimistic plans

The Ministry of Defence's New Style of IT (Deployed) programme is rated Red. Its own explanation says it is 12 months behind schedule for its maritime and land users, and that "the delays stem from overly optimistic planning assumptions, ongoing resource and funding constraints". Its end date moved from 31 March 2029 to 30 April 2030, and it "is currently being reset with a reduced scope to ensure it can deliver within budget". Whole life cost: £1.6 billion in 2024 to 2025 prices.

### Rescoping when the old system cannot wait

The Police National Database programme changed course. The Home Office says it decided to bring the service in house because of "the ageing platform, increasing instability, and its inability to meet modern security standards". Whole life cost fell from £387.64 million to £289.42 million, and the end date moved from 31 March 2026 to 27 October 2027. The rating improved to Amber after the reset. Cutting scope to protect continuity shows up as both a smaller budget and a later date.

### Contingency that turns Amber into Green

The Ministry of Justice networks project moved to Green "primarily due to increased time contingency within plans". It also pushed its end date from 16 August 2028 to 15 December 2028 "based on insights from lessons learned". A plan with honest slack gets a better rating than a tight plan that everyone knows is fiction.

### Programs that outlive their technology

The Emergency Services Mobile Communications Programme started on 1 June 2011. Its middle forecast for completion is 30 November 2030, nearly two decades later, and its whole life cost in the data file is £18.1 billion in 2024 to 2025 prices. It is rated Amber after a NISTA review in November 2025. Any technology chosen at the start of a program that long will be replaced at least once before the end.

## The steps that separate delivered projects from stuck ones

Not everything in the report is bad news. NISTA says 26 projects left the portfolio in the year having delivered their objectives, up from 14 the year before, and 70% of those were transformation and service delivery projects. Eighteen projects moved from Amber to Green and one went from Red to Green.

Put the data and the explanations together and you get a short list of habits that track with better ratings:

```steps
["Get an independent rating before each big spending decision as well as when things go wrong", "Track spend against plan every month and treat a gap of more than 5% under plan as a schedule question", "Build time contingency into the plan and say openly how much there is", "Cut scope early when the old system is at risk, rather than holding the original date", "Split anything longer than two or three years into releases that each deliver something usable"]
```

The first step matters most. NISTA itself now runs an Early Warning System that uses the portfolio data to flag projects at risk of turning Red, "particularly for those that are not actively being monitored by NISTA". In other words, the projects without a recent independent review are the ones the centre can see least.

## Does the same pattern hold in the United States?

The US has no single published dataset quite like this one, but its auditors reach a similar conclusion. The Government Accountability Office keeps "Improving the Management of IT Acquisitions and Operations" on its [High-Risk List](https://www.gao.gov/highrisk/improving-management-it-acquisitions-and-operations), the list of federal operations most exposed to waste and mismanagement. Its 2023 update recorded no change in that area since 2021.

For a US company the practical point is the same as for a UK department. Large programs drift, the drift shows up first as missed work and unspent budget, and the team running the program is the last to rate it Red. The private sector version shows up in ERP rollouts and data migrations; our pieces on [ERP implementation mistakes](/blog/erp-implementation-mistakes) and [data migration risks](/blog/data-migration-risks) walk through public examples.

## What this means for your next big IT program

If you are about to sign off a software, ERP or modernization program above a few hundred thousand dollars, use the UK data as a checklist.

Ask who will rate progress. If the answer is only the vendor and your own project lead, add an outside review at the business case and again before the largest contract is signed. Ask how much contingency is in the plan, in weeks, and where it sits. Ask for a monthly plan against actual spend report, and agree in advance what an underspend triggers.

Ask what the first usable release is and when it arrives; a three-year program with nothing live until year three carries the same risk as the long UK programs above.

If you want to sanity check the budget itself before any of that, our [software development cost calculator](/resources/software-development-cost-calculator) gives a range by project type, and our [build vs buy guide](/build-vs-buy) covers whether you should build at all.

## Get a rating from someone outside the project

The clearest lesson in this data is about who holds the pen. If the only status you see is written by the team delivering the work, arrange one review by people with nothing riding on the answer. Give them the business case, the plan and the spend to date, and let them report to whoever controls the money.

Do it before the next large commitment, while stopping is still cheap. For a decision not yet made, [Prism](/products) is our version of that review. For a project already moving, our [implementation and delivery](/services/implementation-and-delivery) team sets up the plan against actual tracking described above.
