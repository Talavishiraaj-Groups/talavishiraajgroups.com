---
title: "Software maintenance cost: what to budget each year"
description: "Software maintenance cost per year, split into the fixed floor you pay even if nothing changes and the change budget, with a worked $300,000 example."
date: 2026-12-16
author: Dhiraj T H
keyword: software maintenance cost
tags: [Cost, Software, Modernization]
cover: { motif: bars, palette: ember, layout: data }
answer: "Plan software maintenance cost at about 15% to 20% of the original build each year: $45,000 to $60,000 for a $300,000 system. That rule of thumb has no study behind it, so build the budget in two parts instead: a fixed floor for security patches, forced platform upgrades and bug fixes, and a separate change budget for improvements. Our worked example comes to about $58,000 a year."
faq:
  - q: "What is the typical yearly maintenance fee for software?"
    a: "For custom software, most guides quote 15% to 20% of the original build cost a year, though EltexSoft traced that figure and found no study behind it. For licensed enterprise software, support is a set share of the license price: Oracle's price list charges 22%, and Computer Economics wrote in 2005 that 15% to 18% had been typical and vendors were quoting 20% or more."
  - q: "What is included in software maintenance?"
    a: "Four kinds of work: corrective (fixing bugs), adaptive (keeping up with new operating systems, frameworks and rules), preventive (cleaning up code before it causes trouble) and perfective (improvements users ask for). Ask any vendor which of the four its price covers, because many quotes leave out improvements and bill them separately."
  - q: "How much does it cost to maintain an app per year?"
    a: "Monthly quotes from agencies run from about $5,000 for a stable internal system to $30,000 to $50,000 for a busy customer facing product, according to ScienceSoft's published samples. Mobile apps carry an extra fixed cost: Google Play requires app updates to target a recent Android version, so someone has to retest and update the app each time that requirement moves."
  - q: "Is it cheaper to maintain software in-house or outsource it?"
    a: "It depends on the size of the system. One in-house developer at the US median wage costs about $194,000 a year once benefits are added (our estimate from BLS figures). That equals 20% of a build close to $1 million, so for smaller systems a part-time retainer usually costs less than a dedicated hire."
sources:
  - title: "U.S. GAO: Agencies Need to Plan for Modernizing Critical Decades-Old Legacy Systems (GAO-25-107795, July 2025)"
    url: "https://www.gao.gov/products/gao-25-107795"
  - title: "U.S. Bureau of Labor Statistics: Software Developers, Occupational Outlook Handbook"
    url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm"
  - title: "U.S. Bureau of Labor Statistics: Employer Costs for Employee Compensation, June 2026"
    url: "https://www.bls.gov/news.release/ecec.nr0.htm"
  - title: "Microsoft: .NET and .NET Core support policy"
    url: "https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core"
  - title: "Android Developers: Meet Google Play's target API level requirement"
    url: "https://developer.android.com/google/play/requirements/target-sdk"
  - title: "EltexSoft: What Does Software Maintenance Cost per Year? (November 2026)"
    url: "https://eltexsoft.com/blog/software-maintenance-cost/"
---

Software maintenance cost is the bill that arrives every year after launch, and it is the one most budgets get wrong. The usual answer is 15% to 20% of the build each year, so $45,000 to $60,000 for a $300,000 system. That figure is a habit, not a measurement. Here is where it comes from, what it leaves out, and how to build a maintenance budget you can defend to a finance lead.

```stats
[
  { "value": "15% to 20%", "label": "Yearly maintenance as a share of build cost, the rule most guides quote" },
  { "value": "About 80%", "label": "Share of US federal IT spending that goes to operating and maintaining existing systems (GAO)" },
  { "value": "$93/hour", "label": "Loaded cost of a US software developer at the median wage (our estimate from BLS data)" }
]
```

## What is the typical yearly maintenance cost for software?

For custom software, plan on 15% to 20% of the original build a year, and treat it as a starting guess. EltexSoft went looking for the study behind the rule in [November 2026](https://eltexsoft.com/blog/software-maintenance-cost/) and found none; the agency figures it did find ranged from 6% to 40% of the build.

The bigger the estate, the more of the budget it eats. The US Government Accountability Office [reported in July 2025](https://www.gao.gov/products/gao-25-107795) that federal agencies spend more than $100 billion a year on IT and typically report about 80% of it on operating and maintaining existing systems. Companies are not federal agencies, but the pattern is familiar: every system you add keeps costing money until you retire it.

Licensed software works differently. You pay the vendor a fixed share of the license price each year:

| Type of software | How maintenance is priced | Typical figure | Source |
| --- | --- | --- | --- |
| Custom software you own | Your team's or a vendor's hours | 15% to 20% of build a year (rule of thumb) | EltexSoft review, 2026 |
| Oracle licensed products | Share of license price | 22% a year | Oracle price list, as counted by EltexSoft |
| Enterprise licenses in general | Share of license price | 15% to 18%, with vendors quoting 20%+ | [Computer Economics via Avasant](https://avasant.com/report/high-software-maintenance-fees-and-what-to-do-about-them/), 2005 |
| Agency maintenance contracts | Monthly fee | $5,000 to $50,000+ a month | [ScienceSoft samples](https://www.scnsoft.com/software-development/maintenance-and-support/costs) |

To see maintenance next to the build cost over three years, the [software development cost calculator](/resources/software-development-cost-calculator) shows both in one total.

## What is included in software maintenance?

Four kinds of work, and quotes rarely cover all four. Corrective work fixes bugs. Adaptive work keeps the system running as the world around it changes: new operating systems, framework versions, browser changes, tax rules. Preventive work tidies code before it fails. Perfective work adds the improvements users ask for.

The split matters because only some of it is optional. You can decide not to add features this year. You cannot decide to skip a security patch or a platform deadline, so we budget those two parts separately.

## The fixed floor: what you pay even if nothing changes

The floor is the cost of keeping the system safe and allowed to run. It comes mostly from deadlines other companies set for you.

| Platform | What changed | Date |
| --- | --- | --- |
| Microsoft .NET 8 and .NET 9 | Free support and patches ended | [10 November 2026](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) |
| Node.js 20 | Reached end of life | [Last update 24 March 2026](https://nodejs.org/en/about/previous-releases) |
| Google Play (Android) | New apps and updates must target Android 16 (API level 36) | [31 August 2026](https://developer.android.com/google/play/requirements/target-sdk) |
| Microsoft .NET 10 | Support ends | 14 November 2028 |

A .NET long term support release gets three years of patches. A Node.js long term support line gets about 30 months. So a system built today on either one needs a planned upgrade every two to three years, whether or not anyone wants new features. If your system runs on .NET 8, it stopped getting free security fixes on 10 November 2026.

Android apps face their own deadline. Google Play only accepts updates that target a recent Android version, and existing apps that fall too far behind stop showing up for new users on newer phones. Each time that bar moves, someone has to update, retest and resubmit the app.

## A worked maintenance budget for a $300,000 system

Our example: a custom web application with a small Android app, built for $300,000, run by a US company. We price the hours at a loaded in-house rate so the numbers trace to public data. The rate is our estimate. The BLS puts the [median software developer wage](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) at $135,980 (May 2025). Wages are 70% of total employer compensation for private industry workers in the [BLS June 2026 release](https://www.bls.gov/news.release/ecec.nr0.htm). That gives about $194,260 a year, or $93.39 an hour over 2,080 hours. The hours below are our planning assumptions, not measurements.

```chart
{ "title": "Yearly maintenance for a $300,000 system", "unit": "$", "data": [ { "label": "Security patches and dependency updates (96 hrs)", "value": 8965 }, { "label": "Platform upgrades: framework and Android target (120 hrs)", "value": 11207 }, { "label": "Bug fixes (120 hrs)", "value": 11207 }, { "label": "Monitoring and incident response (48 hrs)", "value": 4483 }, { "label": "Improvements users ask for (240 hrs)", "value": 22414 } ], "highlight": 4, "note": "Our calculation: hours times $93.39, the loaded median US developer rate from BLS data. Cloud hosting and licenses are extra." }
```

The fixed floor (the first four lines) is 384 hours, about $35,860 a year, or 12% of the build. Add 240 hours of improvements and the total is 624 hours, about $58,280, or 19% of the build. The rule of thumb lands in roughly the right place for this system, but now you know which part you can cut and which part you cannot.

Two things move the floor up. Systems with many integrations need more adaptive work, because every connected service changes on its own schedule. Old code needs more of everything; our [technical debt cost guide](/blog/technical-debt-cost) covers how much time teams lose to it.

## In-house, retainer or pay as you go?

For most systems under about $1 million, a retainer is the cheaper choice. One developer at the loaded median rate costs about $194,000 a year, which is 20% of a build close to $1 million. Below that size, a full-time hire costs more than the whole maintenance budget should be.

```compare
{ "title": "Who maintains a system built for under $1 million", "options": [ { "name": "In-house hire", "tag": "Large or core systems", "points": ["About $194,000 a year loaded", "Knows the code best", "Single point of failure if they leave"] }, { "name": "Monthly retainer", "best": true, "tag": "Most mid-size systems", "points": ["Fixed floor hours each month", "Separate, capped change budget", "Needs good handover documents"] }, { "name": "Pay as you go", "tag": "Stable, low risk tools", "points": ["Cheapest in a quiet year", "Patches slip", "Deadline upgrades become emergencies"] } ], "verdict": "A retainer that covers the fixed floor, plus a change budget you approve each quarter" }
```

The rate differs by market. A UK or UAE team should run the same split with local salaries; our [contractor vs employee cost calculator](/tools/contractor-vs-employee-cost-calculator) does the arithmetic. For a first build estimate, use the [software development cost calculator](/resources/software-development-cost-calculator), then add the yearly floor before you approve the project.

![Our contractor vs employee calculator comparing a developer on $135,980 with a contractor billing 52 hours a month at an example rate of $120](/blog-images/maintenance-contractor-vs-employee-example.png "Worked example in our calculator | The 624 hours from the worked budget, spread over a year. The $120 contractor rate is an example, and the employee figure adds $6,000 of overhead to the loaded salary.")

## Questions to ask a maintenance vendor

A good vendor answers these without hesitation:

```steps
["Which of the four kinds of work does the monthly fee cover, and how are improvements billed?", "How many hours a month are set aside for security patches and dependency updates?", "Which framework and platform versions does our system run on, and when does each lose support?", "What is your response time for a production incident, and what hours does it cover?", "If we leave, what documentation, access and source code do we get?"]
```

The third question is the one most owners never ask. If the vendor cannot name your framework's end of support date, they are not planning for it, and you will pay for the upgrade as an emergency.

## Split next year's budget in two

List what your system runs on and the date each part loses support. Those dates give you the fixed floor, and no one gets to negotiate them. Everything else goes into a second, capped line for changes, which a finance lead can trim without creating a security problem.

Review the floor every January. For custom systems that just need steady care, our [technology and engineering service](/services/technology-and-engineering) covers ongoing support. If the floor keeps rising while the system does the same job, price a replacement next to it; [legacy system modernization](/services/legacy-system-modernization) explains the staged options. Build ranges are in [what it costs](/what-it-costs).
