---
title: "Azure outage: why multi-region failover did not help"
description: "The 13 December Azure outage hit storage in several regions at once. What failed, why geo-redundant storage did not save the day, and what to change now."
date: 2026-12-15
updated: 2026-12-20
author: Dhiraj T H
keyword: azure outage
tags: [Outage, Resilience, Cloud]
cover: { motif: layers, palette: sky, layout: number }
answer: "The Azure outage ran from 17:20 UTC on 13 December to 04:30 UTC on 14 December 2026. Microsoft says the Host Agent on its storage servers crashed or failed to start, with signs of memory corruption, across several regions at once. Geo-redundant storage did not help much, because secondary regions were also affected and an unplanned failover loses writes not yet copied."
faq:
  - q: "What caused the Azure outage on 13 December 2026?"
    a: "Microsoft's incident note says the Host Agent (RDAgent), the software that manages the servers behind Azure Storage, kept terminating or failing to start, so those servers stopped serving storage requests. It found signs of memory corruption in the agent. The exact change behind it is still under investigation, and Microsoft found no evidence of a cyberattack."
  - q: "Is the Azure outage fixed?"
    a: "Yes. Microsoft lists the storage incident as mitigated as of 04:30 UTC on 14 December 2026, and a separate Azure DNS incident in West Europe as mitigated at 16:00 UTC the same day. Mitigated is not the same as resolved: Microsoft is still monitoring for residual impact and has promised a preliminary post incident review within 72 hours."
  - q: "Should I have failed over to my secondary region?"
    a: "Usually not, and not blindly. Microsoft warned during the outage that secondary regions for geo-redundant storage were also affected, and that an unplanned failover can lose data because replication between regions is asynchronous. After an unplanned failover the account also drops to locally redundant storage until you turn geo-redundancy back on."
  - q: "Does Azure pay compensation for an outage?"
    a: "Only service credits, and only if you claim them. Greyhound Research's Sanchit Vir Gogia told Network World that Microsoft's terms make credits the sole remedy and that they are paid only on a customer claim. Record which of your resources failed and for how long, because that log is what a claim needs."
sources:
  - title: "Microsoft: Azure status history (tracking IDs YG6T-SK8 and JR7S-M18)"
    url: "https://azure.status.microsoft/en-us/status/history/"
  - title: "Microsoft Learn: Azure storage disaster recovery planning and failover"
    url: "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance"
  - title: "Microsoft Learn: Azure Storage redundancy"
    url: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  - title: "Network World: Azure outage hits MongoDB, Snowflake, and others as cloud redundancy falls short"
    url: "https://www.networkworld.com/article/4260337/azure-outage-hits-mongodb-snowflake-and-others-as-cloud-redundancy-falls-short.html"
  - title: "TechTarget: Azure outage exposes limits of geographic redundancy"
    url: "https://www.techtarget.com/news/azure-outage-exposes-limits-of-geographic-redundancy/877304/"
  - title: "Ars Technica: A month after declaring Code Red, Microsoft suffers another outage"
    url: "https://arstechnica.com/gadgets/2026/12/microsoft-cloud-reliability-woes-continue-with-11-hour-azure-outage/"
---

The Azure outage that started at 17:20 UTC on Sunday 13 December 2026 took storage offline in several Azure regions for about 11 hours, and with it virtual machines, databases and the apps built on them. The uncomfortable part for anyone who paid for geo-redundancy: the backup regions were hit too. If you run on Azure, the question is less "were we down" and more "would our failover plan have worked".

```stats
[
  { "value": "11h 10m", "label": "From first impact (17:20 UTC, 13 Dec) to full mitigation (04:30 UTC, 14 Dec)" },
  { "value": "3h 35m", "label": "From a validated fix to the automated rollout, slowed by tooling and permissions" },
  { "value": "7%", "label": "Share of affected storage scale units Microsoft restored by hand before automation" },
  { "value": "97.8%", "label": "Affected storage nodes restored by 00:28 UTC on 14 December" }
]
```

## What happened in the Azure outage?

Software on Microsoft's own storage servers failed in many places at once. According to [Microsoft's incident note](https://azure.status.microsoft/en-us/status/history/) (tracking ID YG6T-SK8), the Host Agent, known as RDAgent, kept terminating or failing to start. Servers running it went unhealthy and stopped answering storage requests. Microsoft later found signs of memory corruption inside the agent. It has stopped "the activity associated with triggering these failures" but has not yet named the change behind it, and it found no evidence of a cyberattack.

Only a subset of storage clusters failed, not every storage account in each region. But almost everything in a cloud sits on storage. Network World counted more than a dozen affected Azure services, including SQL Database, Cosmos DB, Key Vault, Service Bus, Event Hubs, Databricks, Virtual Machines and Web Apps. GeekWire reported that MongoDB, Snowflake and Elastic warned their Azure-hosted services could fail or slow down, that PowerSchool's student information system had intermittent problems, and that IndiGo, India's largest airline, canceled more than 260 flights.

```timeline
{ "title": "How the Azure Storage outage unfolded", "items": [
  { "when": "13 Dec, 17:20 UTC", "what": "Storage nodes start failing across multiple regions" },
  { "when": "13 Dec, 19:15 UTC", "what": "Microsoft identifies a suspected failure in the Host Agent" },
  { "when": "13 Dec, 19:20 UTC", "what": "Standard deployments paused; new server failures stabilize" },
  { "when": "13 Dec, 20:11 UTC", "what": "Recovery procedure validated; tooling and permission problems slow automation" },
  { "when": "13 Dec, 23:46 UTC", "what": "Automated recovery rolls out across affected storage" },
  { "when": "14 Dec, 04:30 UTC", "what": "Remaining infrastructure recovered; incident mitigated" }
], "highlight": 3, "note": "Source: Microsoft's Azure status history, tracking ID YG6T-SK8" }
```

A second, unrelated incident followed. Between 10:55 and 16:00 UTC on 14 December, Azure DNS in West Europe had intermittent resolution failures (tracking ID JR7S-M18). Microsoft Entra ID, Microsoft Graph, Azure Front Door and Databricks were among the services hit. This one matters most to UK and European teams, because sign-in and service discovery depend on DNS.

## Why did geo-redundant storage not help?

Because the failure was in software that runs in every region. Geo-redundant storage (GRS) keeps a copy of your data in a paired region hundreds of miles away. That protects you from a fire, a flood or a power cut in one region. It does not protect you when the same agent, on the same release, runs in both regions.

Microsoft said as much during the outage. In a status update at 22:37 UTC on 13 December, quoted by [Network World](https://www.networkworld.com/article/4260337/azure-outage-hits-mongodb-snowflake-and-others-as-cloud-redundancy-falls-short.html), it warned that secondary regions for geo-redundant storage were also affected, and that "an unplanned failover can result in data loss because replication between regions is asynchronous". Gartner's Ashish Banerjee told the same outlet that zones and geo-redundancy "offer little protection when a common host-level software component fails across regions at once".

Think of it like keeping spare keys at a second office. Useful if the first office burns down. Useless if the locksmith changed every lock in the company on the same morning.

| What you pay for | Protects against | Helped on 13 December? |
| --- | --- | --- |
| Locally redundant storage (LRS) | Drive, server and rack failures in one datacenter | No |
| Zone-redundant storage (ZRS) | Loss of one availability zone in a region | No, the fault was not zone-bound |
| Geo-redundant storage (GRS, GZRS) | Loss of a whole region | Partly at best; secondaries were affected and failover loses recent writes |
| A copy outside Azure, or a manual fallback | Faults in the provider's own shared software | Yes, if it was tested |

The table is our reading of Microsoft's [storage redundancy documentation](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy) against what Microsoft reported about this incident.

## What happens to your data in an Azure failover?

You lose whatever had not reached the secondary yet, and you lose your redundancy too. Microsoft's [disaster recovery guidance](https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance) is plain about it: in a customer-managed unplanned failover, "any data written to the primary that doesn't yet exist within the secondary region is lost permanently". The copy in the old primary is deleted, and the account becomes locally redundant until you turn geo-redundancy back on.

How much data is at risk depends on the gap between the last write in the primary and the last write copied to the secondary. Microsoft calls this the recovery point objective (RPO). For block blobs, its Geo priority replication option keeps that gap at 15 minutes or less. Either way, check each account's last sync time before you decide.

Two more points from the same page change how you plan. Microsoft says not to rely on Microsoft-managed failover, which it uses only "in extreme circumstances" and only for a whole region or datacenter. And a planned failover, run while both regions are healthy, involves no data loss, which makes it the safe way to rehearse.

## What should a mid-size company on Azure do now?

Start with the handful of systems where an hour offline costs real money, and test those. A reinsurer's security chief told [TechTarget](https://www.techtarget.com/news/azure-outage-exposes-limits-of-geographic-redundancy/877304/) his team is "moving redundancy dollars toward the handful of systems where downtime moves revenue, and adding timed failover drills". That is the right order for most companies with one or two platform engineers.

```steps
["List your systems and put a dollar figure on one hour of downtime for each", "For the top three, write down what they need to start: storage, database, Key Vault, identity, DNS", "Run a planned failover on a clock and compare the time with what the business owner can tolerate", "For anything that failed the drill, choose: a copy outside Azure, a cached fallback, or a manual process"]
```

The dependency list in step two is where most plans break. "An app that fails over without its secrets store or identity provider won't start", the same security chief told TechTarget. Banerjee and Gogia both put identity, secrets and keys first: if Key Vault or sign-in stalls, healthy apps cannot fetch credentials or decrypt data. Gogia's advice was to cache what running systems need for a set period and keep break-glass credentials outside the platform.

Not every system needs a second cloud. Info-Tech's Jeremy Roberts told TechTarget that protecting against this kind of failure may mean "redundant non-Microsoft infrastructure", with "significant additional cost and complexity". For an internal reporting tool, a manual workaround and some patience is the honest answer. For order taking, dispatch or anything customers touch, a tested fallback is worth paying for. Our [ROI and payback calculator](/resources/roi-payback-calculator) is a quick way to set that cost against an hour of lost revenue.

## What should you ask Microsoft and your SaaS vendors?

Ask what was affected, for how long, and what changes. Microsoft has promised a preliminary post incident review within 72 hours of mitigation, which puts it around 17 December, and a final review later. Read it for three things: the change that caused the memory corruption, why deployment safeguards let it reach several regions, and what fixes the tooling and permission delays that held recovery back by more than three hours.

Then ask your own vendors. Many SaaS tools your teams use run on Azure: ServiceTitan, for one, listed logins, phones and scheduling as hit by an Azure provider issue, according to Network World. Ask each critical vendor which cloud regions they run in, whether they were affected on 13 or 14 December, and whether they have ever run a failover drill. A vendor that cannot answer has not tested it.

Keep your own record as well. Note which resources failed and when, from your monitoring rather than the status page. Service credits are the only remedy in Microsoft's terms and are paid only when you file a claim, as Gogia pointed out, and our [Microsoft 365 outage teardown](/blog/microsoft-365-outage-teardown) shows how small those credits are next to the cost of a stopped operation.

Not every system deserves a second home. Our [technology and engineering team](/services/technology-and-engineering) reviews the dependencies first, so you pay for a fallback only where an outage would stop the business.
