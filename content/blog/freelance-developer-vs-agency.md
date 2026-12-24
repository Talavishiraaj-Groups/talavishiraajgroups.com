---
title: "Freelance developer vs agency: real costs and when each wins"
description: "Freelance developer vs agency for business software: 2026 hourly rates, a 1,000 hour cost example, who owns the code, and how to pick the right one."
date: 2026-12-04
author: Dhiraj T H
keyword: freelance developer vs agency
tags: [Decision, Cost, Software]
cover: { motif: orbit, palette: ink, layout: number }
answer: "A freelance developer costs $60 to $180 an hour in the US by seniority, against $150 to $250 for a US agency, on Arc's October 2026 rates. Hire a freelancer for a clearly scoped piece of work when someone on your side can review the code. Hire an agency when you need design, testing and project management as well as code, or when the system has to outlive one person."
faq:
  - q: "What is the difference between a freelancer and an agency?"
    a: "A freelancer is one person who writes the code and also handles their own billing and client contact. An agency is a company with several developers plus project managers, designers and testers, so it can staff a whole build and cover for people who leave. You pay more per hour for an agency because those extra roles are in the rate."
  - q: "Is it cheaper to hire a freelance developer or an agency?"
    a: "Per hour, a freelancer is usually cheaper: Arc puts US mid-level freelancers at $60 to $100 an hour and US agencies at $150 to $250. On a 1,000 hour build that is roughly $60,000 to $100,000 against $150,000 to $250,000 on our arithmetic. The gap narrows once you add your own time spent managing, testing and replacing a freelancer who leaves."
  - q: "What are the downsides of hiring a freelance developer?"
    a: "The main ones are that all the knowledge sits with one person, that nobody else checks the work unless you arrange it, and that you become the project manager. A freelancer who falls ill or takes a bigger contract can stop your project for weeks. These risks shrink when the work is small, well specified and reviewed by someone technical on your side."
  - q: "Who owns the code a freelancer writes for me?"
    a: "In the US, not automatically you. The Copyright Office explains that work by an independent contractor counts as work made for hire only if it fits one of nine listed categories and both sides sign a written agreement saying so. Business software rarely fits those categories cleanly, so put a signed assignment of copyright in the contract and have a lawyer check it."
sources:
  - title: "Arc: Freelance Developer vs Dev Agency, 2026 Cost and Hiring Guide (16 October 2026)"
    url: "https://arc.dev/employer-blog/freelance-web-developers-vs-dev-agency/"
  - title: "Clutch: Software Development Company Pricing Guide 2026 (updated 21 September 2026)"
    url: "https://clutch.co/developers/pricing"
  - title: "U.S. Bureau of Labor Statistics: Software Developers, Occupational Outlook Handbook"
    url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm"
  - title: "U.S. Bureau of Labor Statistics: Employer Costs for Employee Compensation, June 2026"
    url: "https://www.bls.gov/news.release/ecec.nr0.htm"
  - title: "U.S. Copyright Office: Circular 30, Works Made for Hire"
    url: "https://www.copyright.gov/circs/circ30.pdf"
  - title: "Upwork Help: What is the Client Marketplace Fee?"
    url: "https://support.upwork.com/hc/en-us/articles/4660220468499-What-is-the-Client-Marketplace-Fee"
---

Freelance developer vs agency is usually a choice between a lower hourly rate and less risk. A US freelancer charges $60 to $180 an hour by seniority and a US agency $150 to $250, on [Arc's October 2026 rates](https://arc.dev/employer-blog/freelance-web-developers-vs-dev-agency/). Which one is cheaper for your project depends less on the rate than on who will manage, test and own the work.

```stats
[
  { "value": "$60 to $180/hr", "label": "US freelance developer rates, mid-level to senior (Arc, October 2026)" },
  { "value": "$150 to $250/hr", "label": "US boutique and mid-size agency rates (Arc, October 2026)" },
  { "value": "$24 to $49/hr", "label": "Rate most software firms listed on Clutch charge (Clutch, September 2026)" },
  { "value": "5%", "label": "Upwork's usual client fee on top of a freelancer's rate on the Basic plan" }
]
```

Most pages on this question are about building a website. This one is about business software: an internal tool, a customer portal, an integration between systems your operations depend on. That changes the answer, because the code has to be kept running for years after the person who wrote it has moved on.

## What is the difference between a freelancer and an agency?

A freelancer is one developer. An agency is a company that sells a team: developers, plus usually a project manager, a designer and someone who tests.

Arc describes an agency as "an entire organization with salespeople, accountants, project managers, HR departments, and customer relations," while a freelancer has to run their own billing and client contact on top of the coding. That is why the agency rate is higher. Part of every agency hour pays for the people around the developer.

There is also a third option most comparisons leave out: a small team of freelancers that you coordinate yourself. It sits between the two on price, and the coordinating falls to you.

## Is it cheaper to hire a freelance developer or an agency?

Per hour, yes, the freelancer is cheaper, often by half or more. Over a whole project the gap is smaller, because some work an agency includes lands back on your desk with a freelancer.

Here is a worked example. Take a business application that needs about 1,000 hours of development, roughly six months of one person's time. These are our calculations from the published rates, not quotes:

| Who builds it | Published rate | 1,000 hours | What you still add |
| --- | --- | --- | --- |
| Mid-level US freelancer | $60 to $100 an hour (Arc) | $60,000 to $100,000 | Your time as project manager, testing, a code review |
| Senior US freelancer | $100 to $180 an hour (Arc) | $100,000 to $180,000 | Your time as project manager, testing |
| US boutique or mid-size agency | $150 to $250 an hour (Arc) | $150,000 to $250,000 | Little, if the contract covers testing and handover |
| Agency in Clutch's common band | $24 to $49 an hour (Clutch) | $24,000 to $49,000 | Closer checks on quality, time zone and fit |
| One in-house developer for a year | $135,980 median pay (BLS) | About $194,000 a year with benefits | Recruiting time, and one person is rarely enough |

```chart
{ "title": "1,000 hour build at the midpoint of each published rate", "unit": "$", "data": [ { "label": "Agency in Clutch's common band", "value": 36500 }, { "label": "Mid-level US freelancer", "value": 80000 }, { "label": "Senior US freelancer", "value": 140000 }, { "label": "US boutique or mid-size agency", "value": 200000 } ], "highlight": 1, "note": "Our calculation: 1,000 hours times the midpoint of Arc's and Clutch's published hourly ranges" }
```

A few notes on those numbers. If you hire through Upwork, its [Client Marketplace Fee](https://support.upwork.com/hc/en-us/articles/4660220468499-What-is-the-Client-Marketplace-Fee) adds 5% for most clients paying by card, 3% for eligible US clients paying by bank account, and 7.99% in some locations.

The in-house figure takes the [US Bureau of Labor Statistics (BLS)](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) May 2025 median wage for software developers and grosses it up using the [BLS finding](https://www.bls.gov/news.release/ecec.nr0.htm) that wages are 70.0% of private employers' compensation costs. 

Clutch's band is what most firms listed on Clutch charge, wherever they are based. The same Clutch guide puts the average reviewed project at $132,480 over about 13 months.

For your own scope, our [software development cost calculator](/resources/software-development-cost-calculator) gives a range in a couple of minutes, and [what it costs](/what-it-costs) explains how we price.

## When does a freelancer win, and when does an agency?

### A freelancer wins on scoped work

A freelancer wins when the work is small and well defined, and someone on your side can judge the result.

Good fits:

- Adding a feature or an integration to a system you already run.
- A prototype to test an idea before you commit a real budget.
- Extra hands for an in-house team that already has a lead developer.
- Maintenance on a stable system the freelancer knows well.

Arc makes the same point: freelancers suit "an existing product that needs maintenance, a standalone project, or need more dev capacity." The common thread is a technical owner on your side. Without one, you cannot tell good code from code that merely works today.

### An agency wins on a first build

An agency wins when you need more than code: working out what to build, design, testing, launch and support, from one contract.

That describes most first builds of a business system. It also fits any software that has to keep running after the original developer leaves, because an agency can swap people without the project stopping. The trade is price, and the risk that the agency becomes the only party that understands your system. Arc warns against making a third party "the primary stakeholder and knowledge authority in your business." The fix is the same with either choice: documentation, access to the code repository from day one, and a handover you have tested.

```compare
{ "title": "Freelancer, agency or in-house for business software", "options": [ { "name": "Freelancer", "tag": "Scoped work", "points": ["Lowest hourly rate", "You manage and test", "Knowledge sits with one person"] }, { "name": "Agency", "tag": "First build of a business system", "best": true, "points": ["Team covers design, testing and delivery", "Survives one person leaving", "Highest hourly rate"] }, { "name": "In-house hire", "tag": "Core, ongoing capability", "points": ["Knows your business best", "About $194,000 a year per developer", "Slow to hire, hard to scale down"] } ], "verdict": "An agency for a first build when you have no engineer on staff; a freelancer once you have a technical owner and a well scoped task" }
```

We should be open about our position: we are a firm, not a freelancer, so weigh our pick with that in mind. The table above shows where a freelancer is the cheaper and better answer, and we would say so.

## Who owns the code: the clause most small contracts miss

With either choice, make sure the contract transfers the code to you in writing. Do not assume that paying for it is enough.

The US Copyright Office's [Circular 30](https://www.copyright.gov/circs/circ30.pdf) explains that work by a contractor counts as "work made for hire" only if it falls into one of nine listed categories and both sides sign a written agreement saying it is made for hire. Business software rarely fits those categories neatly. So a "work for hire" line on its own may not give you the copyright. Ask for a signed assignment of copyright as well, and have your lawyer read it.

With an agency, check one step further. The agency's employees' work belongs to the agency, which then assigns it to you. If the agency uses subcontractors or freelancers of its own, their work needs the same chain of paperwork.

## What changes in the UK?

In the UK the bigger issue is tax status. HMRC's [off-payroll working rules (IR35)](https://www.gov.uk/guidance/understanding-off-payroll-working-ir35) apply when a contractor works through their own limited company but would have been an employee if hired directly.

![HMRC guidance on when the off-payroll working rules apply to contractors](/blog-images/hmrc-off-payroll-rules.png "From the guidance: HMRC | When IR35 applies, and who decides, in HMRC's own words. PSC means personal service company. Highlight ours. Contains public sector information licensed under the Open Government Licence v3.0.")

If your business is medium or large, you must decide the contractor's employment status for tax and give them a status determination statement with your reasons. If you are a small business outside the public sector, that decision falls to the contractor's own company instead. HMRC says the rules are unlikely to apply when the worker is employed by an umbrella company. Many UK firms prefer an agency or a fixed scope project for exactly this reason, because it takes the question off their desk.

For what UK day rates add up to on a full build, see our [UK app development cost guide](/blog/app-development-cost-uk).

## Questions to ask before you sign

Put these to both, and compare what comes back with their portfolios:

1. Who exactly will write the code, and what happens if that person leaves?
2. Will we have access to the code repository and hosting accounts from the first week?
3. Does the contract assign copyright to us, including work by any subcontractors?
4. Who tests the work, and how do we see the test results?
5. What does support cost after launch, and what does handover include?
6. Can you show a system like ours that is still running two years later?

If the answers are vague, that tells you something too. Our guide to [choosing a product development firm](/blog/how-to-choose-a-product-development-firm) covers the same checks in more depth.

## A rule for choosing

Hire a freelancer when one person can hold the whole job in their head, the scope fits in a few weeks, and someone on your side can read the code. Go to an agency when the work needs several skills at once, or when the system has to keep running if one person leaves.

Whichever you pick, own the repository, the hosting account and the documentation from the first day. That makes switching possible later, in either direction. For larger builds, see what our [technology and engineering service](/services/technology-and-engineering) takes on, or weigh up hiring your own team in [in-house vs agency](/in-house-vs-agency). Not sure the software should exist at all? [Prism](/products) answers that first.
