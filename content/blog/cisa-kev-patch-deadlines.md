---
title: "CISA KEV patch deadlines: 3 years of data, now 3 days"
description: "CISA KEV patch deadlines from our count of 814 catalog entries, 2024 to 2026: since June, 80% of new entries carry a 3 day clock, up from about 1%."
date: 2026-12-27
author: Dhiraj T H
keyword: cisa kev patch deadlines
tags: [Benchmark, Security, Patching]
cover: { motif: shield, palette: ink, layout: number }
answer: "Since CISA's directive BOD 26-04 took effect on 10 June 2026, 199 of the 250 vulnerabilities added to its Known Exploited Vulnerabilities catalog (80%) carry a 3 day deadline and the other 51 carry 14 days. In 2024 and 2025, more than 92% of entries had 21 days. The catalog also grew faster: 383 additions in 2026 to 23 December, against 245 in 2025 and 186 in 2024."
faq:
  - q: "What is the CISA KEV catalog?"
    a: "It is the list of software vulnerabilities that the US Cybersecurity and Infrastructure Security Agency (CISA) knows are being exploited by attackers. Each entry names the product, the action to take and a due date. The catalog version we counted, dated 23 December 2026, held 1,867 entries."
  - q: "How long do you have to patch a known exploited vulnerability?"
    a: "For US federal civilian agencies under BOD 26-04, 3 calendar days when the system faces the internet and the flaw is automatable or gives total control, and 14 days in most other KEV cases. A forensic check for compromise is added on the most serious rows. Since June 2026, 80% of new catalog entries carry the 3 day date."
  - q: "Does BOD 26-04 apply to private companies?"
    a: "No. It binds federal civilian executive branch agencies. The directive says it does not apply to contractors unless their contract says so, and agencies must review their contracts to see what needs to change. Many private security teams still use the catalog as a priority list."
  - q: "What replaced BOD 22-01?"
    a: "BOD 26-04, issued on 10 June 2026, revoked BOD 22-01 and BOD 19-02. The old directive set two weeks for newer flaws and six months for flaws with CVE IDs assigned before 2021. The new one sets the deadline from four questions about exposure, catalog status, automation and the control an attacker gains."
  - q: "What is forensic triage under BOD 26-04?"
    a: "On the most serious rows of the timeline table, an agency must fix the flaw within 3 days and also check whether the system was already compromised. CISA's implementation guidance lists the steps, from collecting evidence to a written triage report. Since June, 162 of 250 new entries (65%) carry the forensic triage flag."
sources:
  - title: "CISA: Known Exploited Vulnerabilities catalog (JSON feed, version 2026.12.23)"
    url: "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
  - title: "CISA: BOD 26-04, Prioritizing Security Updates Based on Risk"
    url: "https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk"
  - title: "CISA: BOD 26-04 Implementation Guidance"
    url: "https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk"
  - title: "CISA: BOD 22-01, Reducing the Significant Risk of Known Exploited Vulnerabilities (revoked)"
    url: "https://www.cisa.gov/news-events/directives/bod-22-01-reducing-significant-risk-known-exploited-vulnerabilities"
  - title: "NCSC: Cyber Essentials, Requirements for IT infrastructure v3.2"
    url: "https://www.ncsc.gov.uk/files/cyber-essentials-requirements-for-it-infrastructure-v3-2.pdf"
---

Patch deadlines in CISA's Known Exploited Vulnerabilities (KEV) catalog used to give a security team three weeks. Now most give three days. We downloaded the full catalog from the US Cybersecurity and Infrastructure Security Agency (CISA) and counted the due date on every entry added from January 2024 to 23 December 2026. That is 814 vulnerabilities across three years.

The change is not gradual. It happens on one date, 10 June 2026, when a new directive took effect. Here is what moved, which vendors drive the work, and what a company outside government should copy.

```stats
[ { "value": "80%", "label": "Entries added since 10 June 2026 with a 3 day deadline (199 of 250)" }, { "value": "92%+", "label": "Entries in 2024 and 2025 with a 21 day deadline" }, { "value": "383", "label": "Additions in 2026 to 23 December, against 245 in 2025 and 186 in 2024" } ]
```

## What the Known Exploited Vulnerabilities catalog is

The KEV catalog is CISA's list of flaws that attackers are known to be using. Each entry carries a Common Vulnerabilities and Exposures (CVE) ID, the vendor and product, the action required, the date it was added and a due date.

The catalog exists because of a directive. Binding Operational Directive (BOD) 22-01, issued in November 2021, created it and told federal agencies to fix listed flaws on time. The [published data feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) is free and machine readable, which is what made this count possible. The version we used is dated 23 December 2026 and holds 1,867 entries in total.

## How CISA KEV patch deadlines changed, year by year

We worked out each deadline as the number of days between the date added and the due date. Then we grouped the entries by period.

| Period | Entries added | Most common deadline | Share at 3 days or less |
| --- | --- | --- | --- |
| 2024 | 186 | 21 days (175 entries) | 1 entry |
| 2025 | 245 | 21 days (226 entries) | 7 entries |
| 1 January to 9 June 2026 | 133 | 14 days (55), 21 days (44) | 33 entries (25%) |
| 10 June to 23 December 2026 | 250 | 3 days (199 entries) | 199 entries (80%) |

Two things stand out. First, the clock shrank from 21 days to 3 for most new entries. Second, there were no 21 day deadlines at all after June: every entry since then carries either 3 or 14 days.

The first half of 2026 was a transition. CISA was already setting shorter dates, with 14 days becoming common from March. After the directive took effect, the 3 day date became the default.

```chart
{ "title": "Share of new KEV entries with a deadline of 3 days or less", "unit": "%", "data": [ { "label": "2024 (186)", "value": 1 }, { "label": "2025 (245)", "value": 3 }, { "label": "Jan to 9 Jun 2026 (133)", "value": 25 }, { "label": "10 Jun to 23 Dec 2026 (250)", "value": 80 } ], "highlight": 3, "note": "Our count from CISA's KEV data feed, version 2026.12.23. Deadline is the due date minus the date added." }
```

One small oddity is worth flagging. BOD 22-01 said two weeks for newer flaws. Yet in 2024 and 2025 the catalog's own due dates mostly sat 21 days after the date added. We report what the published dates say, not what the old text implied.

## What BOD 26-04 changed

[BOD 26-04](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk), issued on 10 June 2026, revoked BOD 22-01 and the older BOD 19-02. It no longer sets one deadline for everything on the list. It asks four questions about each flaw on each system:

1. Is the system reachable from the internet?
2. Is the flaw in the KEV catalog?
3. Can an attacker automate every step of the attack?
4. Does a successful attack give partial control of the system, or total control?

The answers map to a deadline in the directive's Table 1. Internet facing systems with a flaw on the list get 3 days when the attack is automatable or gives total control. Internal systems with a listed flaw mostly get 14 days. Flaws not on the list get 3, 14 or 60 days, or wait for the next planned upgrade.

![Table 1 of CISA's BOD 26-04 directive, mapping exposure, catalog status, automation and impact to remediation deadlines of 3, 14 or 60 days](/blog-images/cisa-bod-26-04-remediation-timelines.png "From the directive: CISA | Table 1: Remediation Timelines, BOD 26-04, June 2026. A work of the US government.")

The directive gives two reasons in its background section. Attackers exploit unpatched flaws, and their use of artificial intelligence may shrink the time between a patch and an attack. It also says the aim is to put effort where risk is highest, rather than treat every flaw the same.

Two details matter for anyone copying the model. The clock starts when CISA lists the flaw or when the agency finds it on a system, whichever comes first. And the deadline can move: taking a system off the internet changes its answer to the first question and pushes the date back.

## Three days plus a check for compromise

On the most serious rows, three days is not the whole job. The agency must also run a forensic triage: a structured check of whether attackers already got in before the fix.

CISA's [implementation guidance](https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk) lists the steps, from preserving evidence and containing the system to writing a triage report. It treats the step timings as recommended practice; what the directive requires is that an adequate triage is done.

In the catalog data, 162 of the 250 entries added since 10 June (65%) carry the forensic triage flag. So for most new entries a team needs two things ready before the alert arrives: a way to patch fast, and a way to look for signs of compromise on the same system.

## Which vendors drive the work

If you run a mixed estate, the vendor mix tells you where the alerts will come from. Since 10 June, these vendors account for the most entries:

| Vendor | Entries since 10 June 2026 | With a 3 day deadline |
| --- | --- | --- |
| Microsoft | 19 | 14 |
| Cisco | 15 | 13 |
| Mitel | 13 | 12 |
| Fortinet | 8 | 7 |
| Linux | 7 | 7 |
| Apple | 6 | 4 |
| Google | 6 | 1 |
| Apache | 6 | 6 |

Network and edge products feature heavily: Cisco, Fortinet, Citrix and SonicWall all appear in the top dozen. Those devices usually face the internet, which is exactly the condition that triggers the shortest clock.

The work also arrives unevenly. Additions per month rose through the year, from 17 in January 2026 to 57 in December up to the 23rd. The busiest single day was 16 December, with 22 entries. A team that can handle the average week can still be swamped by one day like that.

```chart
{ "title": "KEV additions per month, 2026", "unit": "", "data": [ { "label": "Jan", "value": 17 }, { "label": "Feb", "value": 28 }, { "label": "Mar", "value": 26 }, { "label": "Apr", "value": 31 }, { "label": "May", "value": 21 }, { "label": "Jun", "value": 23 }, { "label": "Jul", "value": 26 }, { "label": "Aug", "value": 31 }, { "label": "Sep", "value": 43 }, { "label": "Oct", "value": 36 }, { "label": "Nov", "value": 44 }, { "label": "Dec", "value": 57 } ], "highlight": 11, "note": "Our count from CISA's KEV data feed. December runs to 23 December only." }
```

## One week in December, as a worked example

Averages hide what a busy week feels like, so take the week of 15 to 18 December 2026. CISA added 37 entries in four days: 2 on Tuesday, 22 on Wednesday, 3 on Thursday and 10 on Friday.

Of those 37, 31 carried a 3 day deadline and 6 carried 14 days. 23 of them also carried the forensic triage flag. Mitel alone accounted for 8, with Liferay, Acronis, Apple, Veeam and Apache adding 2 or 3 each.

Picture a company that runs just one of those products on an internet facing system. Under the federal model, the 22 entries of Wednesday 16 December include 18 with a 3 day date, so the fix and the compromise check would be due by Saturday 19 December. Any process that depends on a weekly change meeting misses that date by design.

That is the practical meaning of the shift. A 21 day clock fits a monthly patch cycle with room to spare. A 3 day clock needs a standing route for emergency changes, with the approvals agreed before the alert arrives.

## Old flaws still count

Of the 250 entries since June, 20 have CVE IDs from 2023 or earlier. CISA's guidance explains why: it does not assume every old product is patched or retired, and attackers keep using old flaws until they are fixed.

## Does this apply to private companies?

Not directly. BOD 26-04 binds federal civilian executive branch agencies. It says it does not apply to contractors unless their contract says so, and it tells agencies to review their contracts to see what needs to change. A firm that runs systems for a federal agency should therefore expect the question to come up at renewal.

For everyone else the catalog works as a free, curated priority list. It answers the hardest question in patching, which flaws are actually being used, and the directive's table offers a ready made rule for how fast to act.

UK companies already work to a written clock. The National Cyber Security Centre's [Cyber Essentials requirements](https://www.ncsc.gov.uk/files/cyber-essentials-requirements-for-it-infrastructure-v3-2.pdf) (version 3.2, April 2025) say updates rated critical or high risk must be installed within 14 days of release. That covers fixes with a Common Vulnerability Scoring System (CVSS) score of 7 or above, or rated critical or high by the vendor. Compared with the US federal model, that is the same as the 14 day rows, but there is no 3 day lane for flaws under active attack.

## What to copy from the federal model

You do not need a federal budget to use the same logic. A mid-sized company can take five steps from the directive and its guidance:

```steps
["Keep an inventory that marks every system as internet facing or internal, and update it when that changes", "Subscribe to the KEV feed and match each new entry against your inventory the same day", "Set your own clock: 3 days for internet facing systems with a listed flaw, 14 days for the rest", "Write down a short compromise check for edge devices and servers, so the 3 day cases are not improvised", "Agree in advance who can take a system offline when a fix cannot be made in time"]
```

The first step decides everything else. The whole table rests on knowing which systems face the internet, and many companies cannot answer that quickly for cloud services, remote access gateways and old test servers.

The last step is the one most often skipped. The directive treats removing a system from the internet as a valid mitigation. A business needs someone with the authority to make that call at short notice, and a plan for the service while it is offline.

Software you build yourself needs the same discipline. When a flaw lands in a framework your applications use, as in our piece on [old ASP.NET apps and the NemesIIS flaw](/blog/nemesiis-cve-2026-142748), the fix may mean a code change and a release, not just a patch. A 3 day clock assumes you can build, test and deploy that fast.

## When to bring in outside help

Three signs suggest the internal team cannot meet a 3 day clock on its own: no reliable list of internet facing systems, in-house applications that take weeks to release, and no written compromise check.

Our [application security](/services/application-security) team can help on the parts that are software: finding exposed services, shortening the release path so a fix ships in days, and writing the triage steps for your own systems. If a breach has already happened, our guide to [breach notice deadlines](/blog/employee-data-breach-notice-deadlines) covers which reporting clock starts first.

## How we counted

We downloaded CISA's KEV JSON feed (catalog version 2026.12.23, released 23 December 2026). For every entry with a date added from 1 January 2024 to 23 December 2026, we took the due date minus the date added, in calendar days. Periods follow the calendar year, with 2026 split on 10 June, the date BOD 26-04 was issued. The forensic triage count uses the catalog's own forensic triage field. Vendor counts use the catalog's vendor field as published.
