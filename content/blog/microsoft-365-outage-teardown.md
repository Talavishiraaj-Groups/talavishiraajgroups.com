---
title: "Microsoft 365 outage: what failed and what a credit covers"
description: "A teardown of the 12 November Microsoft 365 outage from Microsoft's own report, what the SLA credit is worth (claims close 31 December) and what to change."
date: 2026-12-06
author: Dhiraj T H
keyword: microsoft 365 outage
tags: [Outage, Resilience, Vendor risk]
cover: { motif: shield, palette: night, layout: data }
answer: "The Microsoft 365 outage of 12 and 13 November 2026 lasted just under 24 hours. Microsoft's final report blames a Windows defect deployed in July that surfaced when 14% of gateway capacity was in maintenance, Teams traffic had failed over onto the Exchange gateway and US peak load arrived. The SLA credit tops out at 50% of a month's Exchange fee; claims are due by 31 December 2026."
faq:
  - q: "What caused the Microsoft 365 outage in November 2026?"
    a: "Microsoft's post incident report of 20 November says a latent Windows defect on the network gateway servers in front of Exchange Online made servers lock up under heavy load. Three ordinary conditions set it off together: nearly 14% of gateway capacity out for maintenance, Teams traffic moved onto the same gateway after a routing fault in US East, and peak North American traffic."
  - q: "Was the Microsoft outage a cyber attack?"
    a: "No. Microsoft's final report says the incident was confirmed not to be caused by a cyberattack and that it found no evidence of malicious activity. It also says the change was not caused by AI tooling."
  - q: "Was any email lost in the Microsoft 365 outage?"
    a: "Microsoft says no enterprise mail was permanently lost and all queued business messages were delivered. It extended the retry window from 24 to 48 hours to make that possible. Some delayed messages to consumer mailboxes inactive for more than 30 days expired and bounced back to senders."
  - q: "How do I claim an SLA credit for the Microsoft 365 outage?"
    a: "For Microsoft 365 services, Microsoft must receive the claim by the end of the month after the incident month, so by 31 December 2026 for this outage. The claim needs a description of the incident, the time and duration of downtime, affected resource names, the number and location of affected users and the errors seen. If you buy through a partner, ask the partner to file it."
  - q: "Is an SLA credit worth claiming?"
    a: "Usually yes, because it costs an hour of an admin's time. Just do not mistake it for compensation. The SLA says credits are your sole remedy and will not cover lost revenue or operating costs, and in our worked example the credit is about a tenth of the cost of the lost working hours."
sources:
  - title: "Microsoft: Post Incident Report for Microsoft 365, EX1550543 and MO1550821 (public copy)"
    url: "https://next.ink/wp-content/uploads/2026/11/pir_microsoft_365_11-12-2026.pdf"
  - title: "Microsoft: Service Level Agreements (SLA) for Online Services"
    url: "https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services"
  - title: "US Bureau of Labor Statistics: Employer Costs for Employee Compensation, June 2026"
    url: "https://www.bls.gov/news.release/ecec.nr0.htm"
  - title: "GeekWire: Microsoft's final Outlook outage report details testing gaps and safeguards that backfired"
    url: "https://www.geekwire.com/2026/microsofts-final-outlook-outage-report-details-testing-gaps-and-safeguards-that-backfired/"
  - title: "Ars Technica: Three small failures combined to take down Microsoft 365"
    url: "https://arstechnica.com/gadgets/2026/11/microsoft-details-how-three-problems-combined-for-a-global-outage/"
  - title: "Reuters (via StreetInsider): Microsoft restores service to Outlook and Teams after global outage"
    url: "https://www.streetinsider.com/Reuters/Hours-long%2BMicrosoft%2Boutage%2Bdisrupts%2Bbusinesses,%2Bgovernments%2Bglobally/27334788.html"
  - title: "Benjamin Cane: If you want failover to work well, use it often"
    url: "https://bencane.com/posts/2026-11-25-failover-often/"
---

The Microsoft 365 outage of 12 and 13 November 2026 cut most users off from their Exchange Online mailboxes for just under 24 hours, and [Microsoft's final report](https://next.ink/wp-content/uploads/2026/11/pir_microsoft_365_11-12-2026.pdf), dated 20 November, explains exactly why. We read it end to end, priced what the outage cost a typical US company against what the service level agreement (SLA) credit pays back, and pulled out the design lessons that apply to any system you run.

Short version: file the credit claim before 31 December, and do not count on it. The more useful part of the report is what it says about failover. All times below are Coordinated Universal Time (UTC) unless marked.

```stats
[ { "value": "23h 50m", "label": "Active customer impact, 12 to 13 November (Microsoft's report)" }, { "value": "80%+", "label": "North American gateway servers unresponsive at the low point" }, { "value": "7.4 million", "label": "Downdetector reports worldwide, according to Reuters" }, { "value": "31 Dec 2026", "label": "Last day Microsoft must receive SLA credit claims for this incident" } ]
```

## What caused the Microsoft 365 outage?

A latent Windows defect on the gateway servers that sit in front of Exchange Online. It had been in production since July, and three routine conditions on 12 November finally exposed it. Microsoft says none of the three would have caused an outage on its own, and that without the defect even all three together were within normal operating limits.

The defect was lock contention inside an internal Windows process: under heavy load, tasks waited on each other until the server ran out of processor and memory. It existed only in a configuration used by Exchange Online. It hit newer, higher core hardware hardest, and Microsoft's load tests ran on older machines, which is why they never saw it.

The three triggers, from the report:

| Condition | What Microsoft's report says | Normal on its own? |
| --- | --- | --- |
| Reduced capacity | Nearly 14% of gateway server capacity was out of service for routine deployment | Yes, spare capacity covers it |
| Teams failover | A routing issue in US East at 1:07 AM UTC moved Teams traffic worldwide onto the gateway that also serves Exchange | Yes, these shifts are routine |
| Peak load | Broad failures began around 4:00 PM UTC as US traffic approached its daily peak | Yes, it happens every weekday |
| Latent defect | A connection handling change deployed from July, live worldwide for more than three months | No. This was the bug |

Teams traffic moved at 1:07 AM UTC, and everything stayed healthy for about 16 hours. The gateway only failed when the US business day pushed load toward peak.

## How did a failure in one region go global?

The safety systems spread it. When gateway servers stopped responding, Microsoft's traffic management did what it was built to do and moved their load to healthy servers nearby. Those servers carried the same defect, so the extra load tipped them over too.

In under two hours the defect spread across much of the North American fleet, and at the lowest point more than 80% of servers there were unresponsive. When a region runs short of healthy capacity, the system sends traffic to other regions, so it happened again on a wider scale. Within about two hours of the broad North American failures, servers in every region were affected.

```flow
{ "title": "How the outage spread, per Microsoft's report", "nodes": [ { "label": "Teams fails over", "note": "onto the Exchange gateway, worldwide" }, { "label": "US peak load", "note": "with 14% of capacity in maintenance" }, { "label": "Servers lock up", "note": "latent July defect" }, { "label": "Traffic moved to healthy servers", "note": "same defect, more load" }, { "label": "Other regions take the load", "note": "every region hit within about two hours" } ], "highlight": 3 }
```

Picture a supermarket that closes a jammed checkout and sends its queue to the next lane, which has the same jammed scanner. Each move is sensible. Together they stop the whole store.

## Why did recovery take almost a day?

Three reasons, each with a lesson for smaller systems.

First, the cause was hard to find. The change had gone out months earlier, so change auditing was slow to point at it, and the usual safeguards for recent changes, such as rolling back, could not quickly undo something already everywhere.

Second, servers that came back fell over again. Queued client traffic hit each returning server at once, a pattern [GeekWire](https://www.geekwire.com/2026/microsofts-final-outlook-outage-report-details-testing-gaps-and-safeguards-that-backfired/) notes engineers call a "thundering herd". At 1:53 AM UTC on 13 November the team switched off some of its own automatic traffic redirection.

Third, the fix was slow to apply. Each server needed five steps: take it out of service, restart it from its frozen state, apply the patch, restart it again, and put it back. That had to happen for every capacity unit across the globe.

```timeline
{ "title": "Microsoft 365 outage, 12 to 14 November 2026 (UTC)", "items": [
  { "when": "12 Nov, 1:07 AM", "what": "Automated failover moves Teams traffic onto the gateway shared with Exchange Online" },
  { "when": "12 Nov, 4:00 PM", "what": "Broad failures begin in North America as US traffic nears its daily peak" },
  { "when": "12 Nov, 4:20 PM", "what": "On-call engineers alerted; first Service Health post under EX1550543" },
  { "when": "12 Nov, 7:00 PM", "what": "All deployments and configuration changes paused" },
  { "when": "12 Nov, 11:55 PM", "what": "Servers returned to service go unresponsive again once traffic arrives" },
  { "when": "13 Nov, 7:20 AM", "what": "Update reverting the defective change applied to part of the fleet" },
  { "when": "13 Nov, 11:35 AM", "what": "Europe back to healthy availability" },
  { "when": "13 Nov, 4:10 PM", "what": "No more active customer impact; mail backlog recovery begins" },
  { "when": "14 Nov, 4:15 AM", "what": "Incident declared resolved" }
], "highlight": 1, "note": "Source: Microsoft's post incident report of 20 November 2026" }
```

The report also admits the first customer notification came about 20 minutes after broad impact began. That is a fair benchmark for your own runbook.

## What did it break beyond email?

Most of Microsoft 365, wherever a feature touched Exchange Online. The report lists Outlook on every platform, mail delivery, search, and business apps that connect to Exchange through its APIs. Most users could not open Microsoft 365 Copilot. Teams calendars and presence had problems, Purview compliance tools were delayed and Universal Print could not take jobs.

For your continuity plan, note two things. Integrations broke too: any workflow that reads or sends mail through Microsoft Graph or Exchange APIs failed with the mailbox. And security controls slowed: Defender's post delivery email protection ran late. Reuters reported that the outage delayed trading firms and hindered some companies from publishing earnings, while organizations running Exchange on their own servers were "somewhat spared".

Microsoft says no business mail was permanently lost. It stretched the retry window from 24 to 48 hours so delayed messages would not bounce.

## What is the SLA credit for the Microsoft 365 outage worth?

For most tenants, up to 50% of one month's fee for Exchange Online, and only if you claim it. Here is how the numbers work under Microsoft's [Service Level Agreement for Online Services](https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services).

Exchange Online counts downtime as any time users cannot send or receive email with Outlook on the web, measured in user minutes across the calendar month. The credit tiers are 25% below 99.9% uptime, 50% below 99% and 100% below 95%. November has 43,200 minutes, so those thresholds translate into a set number of minutes per user:

```chart
{ "title": "Outage minutes a user needs to reach each credit tier in November", "unit": "", "data": [ { "label": "25% credit (below 99.9%)", "value": 43 }, { "label": "50% credit (below 99%)", "value": 432 }, { "label": "This outage, at most", "value": 1430 }, { "label": "100% credit (below 95%)", "value": 2160 } ], "highlight": 2, "note": "Our calculation: November's 43,200 minutes against the tiers in Microsoft's SLA. The outage figure is Microsoft's 4:20 PM to 4:10 PM UTC window." }
```

Even a user cut off for the whole 1,430 minute window ends the month at about 96.7% uptime: below 99%, so 50%, but not below 95%. Users affected for less than 432 minutes land in the 25% tier. Severity varied by region and connection method, so your number may be lower.

The fine print narrows it further. Credits apply only to fees for the service that missed its level, cannot exceed that month's fee, and are your "sole and exclusive remedy". The SLA says plainly they will not compensate for lost revenue, operational costs or indirect losses.

Watch the deadline. For Microsoft 365 services, Microsoft must receive the claim by the end of the month after the incident, which makes it 31 December 2026 for this outage. Your claim needs:

```steps
["A description of the incident (quote EX1550543 and MO1550821)", "The time and duration of downtime your users saw", "The affected resource names, such as your tenant and domains", "The number and location of affected users", "The errors your users and integrations hit"]
```

## What did the outage actually cost a US company?

Far more than the credit returns. We built a simple model for a 200 person US company on Microsoft 365. The inputs are sourced; the share of work lost is our assumption, so we show three versions of it.

Working hours lost: the impact window ran from 11:20 AM Eastern on 12 November to 11:10 AM Eastern on 13 November. Inside a 9 to 5 Eastern workday, that is 5 hours 40 minutes on Thursday and 2 hours 10 minutes on Friday: 7 hours 50 minutes in total.

Cost of an hour: the [US Bureau of Labor Statistics](https://www.bls.gov/news.release/ecec.nr0.htm) puts employer compensation for full time private industry workers at $54.00 per hour worked in June 2026, wages plus benefits.

So 200 people for 7.83 hours at $54.00 comes to $84,600 of paid time during the outage. Few people lose all of it, since documents, calls outside Teams and other tools kept working. If a quarter of that time was lost, the cost is $21,150.

The credit side: Microsoft's own price page lists Microsoft 365 Business Standard with Copilot at $23.50 per user per month, paid yearly. Even if a 50% credit applied to that whole fee, which it does not because only the Exchange Online part qualifies, the most a 200 seat tenant could recover is $2,350.

```chart
{ "title": "200 person US company: lost time vs SLA credit", "unit": "$", "data": [ { "label": "Credit, generous upper bound", "value": 2350 }, { "label": "10% of outage hours lost", "value": 8460 }, { "label": "25% of outage hours lost", "value": 21150 }, { "label": "50% of outage hours lost", "value": 42300 } ], "highlight": 0, "note": "Our model. Hours from Microsoft's report converted to US Eastern time; $54.00 per hour from BLS (June 2026); $23.50 per seat from Microsoft's price page. Excludes lost sales and penalties." }
```

The model leaves out what usually costs the most: deals that slipped, orders stuck in an inbox nobody could open, and penalties under your own customer contracts. If you promise customers an uptime figure and your product sends mail through Exchange, read your SLA next to Microsoft's. You may owe more than you can recover.

For a UK or EU company, the arithmetic is the same with local wage costs. The hours differ: the outage began on Thursday evening in Europe, and Europe was back to healthy levels at 11:35 AM UTC on 13 November, so the loss was most of Friday morning.

## What should you change in your own systems?

Microsoft's report ends with 13 findings and actions. Most apply to any company running software with a standby path. These are the ones we would act on first.

Make failover part of normal operations. Microsoft found its failover testing did not cover peak conditions. [Benjamin Cane's essay](https://bencane.com/posts/2026-11-25-failover-often/) after the outage makes the general case: use failover often, for example by moving traffic away whenever you deploy. A standby path tested once a year is a guess.

Size the standby for the failover. A routing problem in one region moved all Teams traffic worldwide onto the Exchange gateway. Microsoft plans to fail Teams over only for the affected region and to split the gateway into pools by workload. Ask the same of your systems: when one path fails, does everything land on one shared component, and can it carry that at peak?

Stop your safety systems from spreading the fire. Automatic rerouting is good until every destination has the same fault. Microsoft is adding limits so a failure stays in its region, and gradual ramp up when servers rejoin. For you that means circuit breakers, retry limits with back off, and a cap on the traffic any healthy node can be handed.

Test on the hardware you run. Microsoft's load tests ran on older machines with fewer cores, and the defect only bit on newer ones. If your production servers, database tier or cloud instance types differ from staging, the gap is where your next surprise lives.

Plan a fallback for mail itself. Companies running Exchange on their own servers fared better this time, according to Reuters. That is no reason to move back on premises. It is a reason to decide now how you will reach customers and staff when your mail and chat provider is down: a second channel, a status page and a contact list kept elsewhere.

We covered the vendor side in our post on [third party data breaches](/blog/bazaarvoice-third-party-data-breach), and the cost of switching providers in [what vendor lock-in is](/insights/what-is-vendor-lock-in).

## How we would approach this

We would start by mapping which of your systems depend on one provider's mail, identity or messaging, including the integrations nobody remembers until they break. Then we would measure what an hour of outage costs you, with your own wage and revenue figures, so the decision rests on a number.

Research comes before engineering, so we establish how your systems really fail before deciding what to build. One team covers the software, the infrastructure and the business side, so the fix can be a configuration change, a small build or a better runbook, and we say so when nothing needs building. If your own product needs failover that holds under load, that is the [technology and engineering](/services/technology-and-engineering) work we would scope next.
