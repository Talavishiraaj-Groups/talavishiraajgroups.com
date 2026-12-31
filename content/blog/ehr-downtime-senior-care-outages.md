---
title: "EHR downtime: 3 senior care vendors down in 8 days, now what"
description: "EHR downtime hit WellSky, MatrixCare and PointClickCare in 8 days. How the outage can count as your CMS exercise, the breach notice dates, 6 contract asks."
date: 2026-12-31
author: Dhiraj T H
keyword: ehr downtime
tags: [Outage, Healthcare, Vendor risk]
cover: { motif: shield, palette: mint, layout: scene }
answer: "Three senior care EHR vendors went offline within eight days in December 2026: WellSky from 17 December, MatrixCare on 23 and 24 December, and PointClickCare for about 42 hours from 25 December. For a nursing home, the useful work now is paperwork: reconcile the paper records, document the event so it can stand in for the next required CMS full-scale exercise, and diary the HIPAA dates for a vendor's breach notice."
faq:
  - q: "What to do when your EHR goes down?"
    a: "Switch to the downtime procedures in your emergency plan at once: paper charts and medication administration records, a printed or offline copy of the latest resident list and medication schedule, and one person who logs every decision with the time. Ask the vendor for an expected restore time and plan for longer. PointClickCare told its customers on 25 December to plan for an extended interruption, and its records system came back about 42 hours later."
  - q: "Is PointClickCare back up?"
    a: "Yes for the main records system. PointClickCare restored its Senior Care EHR late on 26 December, and its status page lists QuickMAR, messaging, eMAR backup delivery and most other services as operational. On 31 December its User Account Provisioning service was still marked as a full disruption, and the company's advice was to create users by hand."
  - q: "Does an EHR outage count as a CMS emergency preparedness exercise?"
    a: "It can. Under 42 CFR 483.73, a long-term care facility that has a real emergency requiring activation of its emergency plan is exempt from its next required full-scale or functional exercise. The rule also requires the facility to analyze its response and keep documentation of the event, so the exemption only helps if you write the after-action report."
  - q: "Was patient data exposed in the PointClickCare, WellSky or MatrixCare incidents?"
    a: "None of the three had said so by 30 December, according to The HIPAA Journal, and none had said whether data was taken. If any of them later finds a breach of protected health information, HIPAA gives a vendor acting as a business associate at most 60 calendar days from discovery to tell its customers, and each provider then has its own 60 days to notify residents."
  - q: "How long should an EHR downtime plan assume?"
    a: "Plan for at least four days with paper, and longer for side services. In December 2026 the three core platforms were out for roughly two to four days, and one PointClickCare service was still down six days after the outage began. A plan written for a few hours of planned maintenance will not cover that."
sources:
  - title: "The HIPAA Journal: Senior care facilities experience disruption due to outages at three EHR vendors (30 December 2026)"
    url: "https://www.hipaajournal.com/senior-care-facilities-experience-disruption-due-to-outages-at-three-ehr-vendors/"
  - title: "McKnight's Long-Term Care News: PointClickCare restores most services after 2-day outage (27 December 2026)"
    url: "https://www.mcknights.com/news/pointclickcare-restores-most-services-after-two-day-outage/"
  - title: "PointClickCare: SaaS service status"
    url: "https://status.pointclickcare.com/"
  - title: "LeadingAge Ohio: PointClickCare services restored; ODH survey update (31 December 2026)"
    url: "https://www.leadingageohio.org/aws/LAO/pt/show/40685"
  - title: "eCFR: 42 CFR 483.73, emergency preparedness for long-term care facilities"
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-B/section-483.73"
  - title: "eCFR: 45 CFR 164.308, HIPAA administrative safeguards (contingency plan)"
    url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308"
  - title: "eCFR: 45 CFR 164.410, notification by a business associate"
    url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.410"
  - title: "CBC News: Cybersecurity incident blamed for Ontario care home outages (27 December 2026)"
    url: "https://www.cbc.ca/news/canada/toronto/cybersecurity-incident-health-service-gta-care-homes-9.7475356"
---

Electronic health record (EHR) downtime reached three senior care software vendors in eight days this December. WellSky took its home health and hospice platforms offline on 17 December, MatrixCare's platform went dark on 23 December, and PointClickCare, which [McKnight's](https://www.mcknights.com/news/pointclickcare-restores-most-services-after-two-day-outage/) says serves an estimated 60% of US nursing homes, pulled its records system on Christmas morning. The systems are back, and the paperwork has only started.

```timeline
{ "title": "Three EHR outages in senior care, December 2026", "items": [ { "when": "17 Dec", "what": "WellSky detects suspicious activity and takes its US home health, hospice and personal care platforms offline" }, { "when": "20 Dec", "what": "PointClickCare's monitoring flags suspicious activity in QuickMAR, its medication service (disclosed later)" }, { "when": "20 to 21 Dec", "what": "WellSky restores home health and hospice, then its other systems" }, { "when": "23 Dec", "what": "MatrixCare sees unusual activity and takes MatrixCare 360 offline" }, { "when": "25 Dec, 05:00 Eastern", "what": "PointClickCare reports a disruption; by 14:00 the records system is offline on purpose" }, { "when": "25 Dec, early", "what": "MatrixCare says its platform is fully restored" }, { "when": "26 Dec, about 22:50 Eastern", "what": "PointClickCare's Senior Care EHR is back, about 42 hours after the first notice" }, { "when": "31 Dec", "what": "PointClickCare's User Account Provisioning is still listed as a full disruption" } ], "highlight": 4, "note": "Sources: The HIPAA Journal (30 Dec), McKnight's (27 Dec), PointClickCare status page (read 31 Dec)" }
```

None of the three companies had said by 30 December whether anyone stole data, and The HIPAA Journal found no sign the incidents are linked. So this post is written for the operator, administrator or director of nursing whose building ran on paper over the holidays. It covers what to file, what to ask the vendor and what to change before the next outage, in that order.

## What happened at PointClickCare, WellSky and MatrixCare?

Each vendor saw something suspicious, switched its own service off as a precaution, checked it and brought it back. That pattern is the good news: none of them waited for an attacker to choose the moment.

The details, from [The HIPAA Journal's summary](https://www.hipaajournal.com/senior-care-facilities-experience-disruption-due-to-outages-at-three-ehr-vendors/) and the companies' statements:

| Vendor | Who uses it | Offline | Back | What the vendor has said |
| --- | --- | --- | --- | --- |
| WellSky | Home health, hospice and personal care agencies, more than 20,000 client sites | 17 Dec | 20 Dec (home health, hospice), 21 Dec (the rest) | Reset every password and made multifactor sign-in mandatory |
| MatrixCare | Long-term, post-acute and senior care providers | 23 Dec | Early on 25 Dec | Unusual activity, nature not disclosed |
| PointClickCare | Over 20,000 post-acute facilities, per McKnight's | 25 Dec | Late on 26 Dec for the records system | A confirmed "security incident"; suspicious activity first seen on 20 Dec; law enforcement told |

Two details matter for buyers. PointClickCare's statement to McKnight's puts the first sign of trouble on 20 December, five days before customers saw any disruption. And after the records system returned, side services kept failing for days: on 31 December the status page still listed User Account Provisioning as fully down and told homes to set up new users by hand.

The outage also reached Canada. [CBC News](https://www.cbc.ca/news/canada/toronto/cybersecurity-incident-health-service-gta-care-homes-9.7475356) reported that long-term care homes in Ontario, including Baycrest's home and Sienna Senior Living's sites, were affected and fell back on their contingency plans.

## Does the outage count as your emergency preparedness exercise?

For a US long-term care facility, yes, if you document it. Of everything in the federal rules, this line is the most useful one for the first week of January.

The emergency preparedness rule from the Centers for Medicare & Medicaid Services (CMS), in the Code of Federal Regulations (CFR) at [42 CFR 483.73](https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-B/section-483.73), asks a nursing home to test its emergency plan twice a year. One of those tests must be a full-scale community exercise, or a facility-based functional exercise when no community one is available. The rule then gives a way out. A facility that lives through a real emergency that needed its plan to be activated is exempt from its next required full-scale or functional exercise.

![The testing paragraph of 42 CFR 483.73, with the exemption for a real emergency highlighted](/blog-images/cms-483-73-actual-emergency-exemption.png "From the rule: 42 CFR 483.73(d)(2) | A real emergency that activates the plan replaces the next full-scale or functional exercise. Text from the eCFR, a US government work; highlight ours.")

The same section asks the facility to analyze its response to every drill and real event, keep the documentation and revise the plan where needed. So the exemption is earned with an after-action report, not with the outage itself. Our reading: a building that ran on paper from Christmas morning and writes it up properly this week has one of its two yearly tests done, with better evidence than any tabletop drill would give.

State surveyors will not wait for you. On 31 December [LeadingAge Ohio](https://www.leadingageohio.org/aws/LAO/pt/show/40685) said the Ohio Department of Health would keep its survey schedule unchanged and judge cases one by one, using observation and interviews. The association urged homes to reconcile records, keep evidence of the downtime and complete an after-action report, and pointed to CMS's voluntary template for one.

## What to do in the ten days after EHR downtime

Start with the residents' records, then the evidence, then the accounts. Here is the order we would follow, built from the obligations in the rules above and the gaps the vendors' own notices revealed:

```steps
["Reconcile every paper medication record and chart note into the restored system, with the time each entry was really made", "Confirm with your pharmacy, lab and referral partners that orders and results sent since the outage began actually arrived", "Collect the evidence while people remember: the time downtime started, who decided what, copies of paper forms, vendor notices", "Write the after-action report: what worked, what failed, what you will change, and who owns each change", "Review user accounts created by hand during the outage, and remove or correct any that do not match a real person and role", "Update the emergency plan and the contingency plan, then brief staff on what changed"]
```

The second step deserves its own check. On 27 December PointClickCare asked customers to make sure messages and referrals sent from 05:00 Eastern on Christmas Day were resent and processed, as [The Northern Current](https://thenortherncurrent.com/stories/cs-2cf15021-58e2-8531-a3a1-48f3acc2510c) reported. The company [later narrowed that](https://www.thetechbag.com/blog/pointclickcare-back-resend-pharmacy-lab-messages), saying lab and radiology messages need not be resent, but it still asked homes to confirm with pharmacies and referral partners that everything arrived. A screen that says "sent" proves little on its own; a call to the pharmacy settles it.

The fifth step is a security job, not paperwork. Accounts made by hand under pressure are where shared logins and wrong permission levels creep in.

## Was patient data exposed, and when would you hear?

Nobody knows yet. All three vendors had said only that they saw suspicious or unusual activity, and none had said whether protected health information was viewed or taken.

What the law fixes is the outer deadline, under the Health Insurance Portability and Accountability Act (HIPAA). A vendor that holds patient data for a provider is usually that provider's business associate. Under [45 CFR 164.410](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D/section-164.410) it must tell the provider about a breach without unreasonable delay, and no later than 60 calendar days after discovery. The provider then has its own 60 days, under 164.404, to notify the people affected.

Discovery means the first day the vendor knew of the breach, or would have known with reasonable diligence. That may be later than the day it first saw suspicious activity. Still, counting from the first dates the vendors gave is a sensible way to put a reminder in your calendar:

| Vendor | First suspicious activity | 60 days from that date |
| --- | --- | --- |
| WellSky | 17 Dec 2026 | 15 Feb 2027 |
| PointClickCare | 20 Dec 2026 | 18 Feb 2027 |
| MatrixCare | 23 Dec 2026 | 21 Feb 2027 |

These dates are our arithmetic, not deadlines anyone has announced. Use them as the day to ask the vendor in writing, if you have heard nothing, whether its investigation found any breach of your residents' data. Our post on [which breach notice deadline starts first](/blog/employee-data-breach-notice-deadlines) explains how the federal clock and state clocks overlap.

## How long should an EHR downtime plan assume?

Assume four days on paper, and longer for the extras. A plan sized for a few hours of planned maintenance does not fit what December showed.

```chart
{ "title": "Days from going offline to the core platform's return, December 2026", "unit": "days", "data": [ { "label": "WellSky, all systems", "value": 4 }, { "label": "MatrixCare 360", "value": 2 }, { "label": "PointClickCare EHR", "value": 1.75 }, { "label": "PointClickCare account provisioning, still down", "value": 6 } ], "highlight": 3, "note": "Our count in calendar days from the dates in The HIPAA Journal, McKnight's and PointClickCare's status page; the last bar runs from 25 to 31 December and is still growing" }
```

The core records systems came back in roughly two to four days. Then came a long tail of services that a plan rarely lists by name: user provisioning, data feeds, family portals and the integrations that carry pharmacy orders.

HIPAA already expects this. The contingency plan standard in [45 CFR 164.308](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308) requires a data backup plan, a disaster recovery plan and an emergency mode operation plan. It also lists, as addressable items, regular testing of the plan and an analysis of which applications and data are most critical. That last one is the step most homes skip, and it is the one that would have named the pharmacy interface as critical before Christmas.

## What should an EHR contract say about downtime?

Most of what hurt during these outages is something a contract can address. Concentration is the bigger issue: when one vendor runs records for most nursing homes, nobody can switch quickly, so the terms you signed are what you have. Six asks for the next renewal, each tied to something that went wrong this month:

| Ask | Why December shows it matters |
| --- | --- |
| A local, read-only copy of the medication schedule and resident list, refreshed at least every few hours and stored at the facility | Homes ran medication passes from paper, and some leaders told McKnight's they reached part of their records through pharmacy partners |
| Notice to customers within a fixed number of hours after the vendor suspects an attack on systems holding their data | PointClickCare first saw suspicious activity five days before customers lost access |
| A written list of every service and integration, with a restore order and a target time for each | The records system came back days before account provisioning did |
| The vendor confirms which messages it failed to deliver, rather than asking every home to check | Customers were asked to make sure every message since Christmas morning had been resent and processed |
| Multifactor sign-in for every user, and the facility's right to see sign-in logs for its own staff | WellSky made multifactor sign-in mandatory as part of its response |
| A breach notice to the provider well inside the 60-day HIPAA limit, with a named contact | The law sets the outer limit; your business associate agreement can set a shorter one |

Do not expect a service credit to pay for the overtime. Our [Microsoft 365 outage teardown](/blog/microsoft-365-outage-teardown) worked out that a credit covered about a tenth of lost working hours there. The levers that matter are the copy you hold, the notice you get and the exit terms, which our guide to [SaaS contract terms](/blog/saas-contract-terms) covers in detail.

If you build or run care software yourself, these asks are also a product brief. A small offline viewer, a signed export of the medication schedule and a delivery report for every interface message are modest engineering jobs. Our [technology and engineering work](/services/technology-and-engineering) and [application security reviews](/services/application-security) cover exactly that kind of change for [operators and builders in senior care](/sectors/agetech-care).

## What happens next?

Three things to watch in the new year. PointClickCare still has to restore account provisioning and finish its investigation. Each vendor will eventually say whether data was taken, and the dates above mark when silence starts to look odd. And state surveyors will begin visiting homes whose December records are partly on paper.

The work for this week is the after-action report. Write it while the night shift still remembers what happened over Christmas, file it with your emergency plan, and it counts for something twice: as evidence for surveyors and as the next exercise you no longer have to stage.
