---
title: "Claude Desktop Umber Finch: what it took from work PCs"
description: "Claude Desktop's Umber Finch test ran 15 to 27 Dec on under 10% of personal accounts, work laptops included. What it read, the EU and UK rules, 5 IT checks."
date: 2026-12-29
author: Dhiraj T H
keyword: claude desktop umber finch
tags: [Security, AI vendors, Privacy]
cover: { motif: shield, palette: ember, layout: number }
answer: "Umber Finch was a hidden device check in Claude Desktop. Anthropic says it ran from 15 to 27 December 2026 on a sample below 10% of personal plans (Free, Pro, Max, Ultra), never on Team, Enterprise or API accounts, and did not read chats or documents. It collected hashed machine IDs, hardware details, security settings, VPN use and whether an employer managed the computer. Version 20.3155.2 removes the code."
faq:
  - q: "Was my Claude account included in the Umber Finch test?"
    a: "Only if you used a Free, Pro, Max or Ultra plan in Claude Desktop between 15 and 27 December 2026, and even then Anthropic says fewer than 10% of those accounts were picked. Team, Enterprise and API accounts were left out. Anthropic gives no way to check from your account, but an independent open source script reads the app's own files to show whether the check started on a given computer."
  - q: "Did Umber Finch read my chats or files?"
    a: "Anthropic says no: the test did not read chats, documents or anything typed. Researchers who ran the code offline found it counted keyboard and mouse events for a few seconds without recording which keys, according to TNW's report of their findings. Anthropic's own list of collected data does not mention that count."
  - q: "Does Umber Finch affect Claude Code?"
    a: "Anthropic says the test never ran in Claude Code in the terminal. Researchers reported that Claude Code has no Umber Finch component, although it sends its own device and session data with requests, as Tom's Hardware reported from the LiteLoaderCC analysis."
  - q: "Is Claude Desktop safe to use at work now?"
    a: "The check is off and the code is gone from version 20.3155.2 on the stable channel, 20.9373.0 on the latest channel and 19.39161.8 on the staggered channel, according to Anthropic. For company use, the safer setup is a Team or Enterprise plan with the app installed and updated by your device management, because the plan type, not the device, decided who was tested."
sources:
  - title: "Claude Help Center: Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
  - title: "The Verge: Anthropic removes Claude feature that silently scanned your devices"
    url: "https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner"
  - title: "TNW: Anthropic's Osmani apologises for hidden check on Claude Desktop"
    url: "https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic"
  - title: "Security Affairs: Claude Desktop secretly collected 136 device data fields, researchers find"
    url: "https://securityaffairs.com/206760/ai/claude-desktop-secretly-collected-136-device-data-fields-researchers-find.html"
  - title: "GitHub: umber-finch-check, did Claude Desktop's hidden device check run on your computer?"
    url: "https://github.com/LayoutXML/Umber-Finch-check"
  - title: "EDPB: Guidelines 2/2023 on the technical scope of Article 5(3) of the ePrivacy Directive"
    url: "https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf"
---

Anthropic confirmed on 29 December 2026 that Claude Desktop had run a hidden device check, called Umber Finch, on some personal accounts from 15 to 27 December. The company calls it a fraud prevention test and is deleting the data. For a business the useful detail sits lower down Anthropic's own page: personal plans used on work laptops were in scope, while Team and Enterprise plans were not.

```stats
[ { "value": "Under 10%", "label": "share of Free, Pro, Max and Ultra accounts in the test, by Anthropic's count" }, { "value": "13 days", "label": "how long the check ran in Claude Desktop, 15 to 27 December 2026" }, { "value": "136 fields", "label": "in the report the code produced when researchers ran it offline" }, { "value": "26 fields", "label": "requested by Anthropic's server in one exchange captured on 25 December" } ]
```

## What did the Umber Finch check collect?

By Anthropic's account, it gathered facts about the computer, not its contents. The [Claude Help Center note](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) lists device identifiers, hashed on the computer before sending (machine IDs, serials and security chip keys), the hardware model, whether the disk is encrypted, the antivirus state, any virtual private network (VPN) or proxy, the time zone and country, and two flags: remote access, and whether an employer or school manages the machine.

Researchers saw a wider menu. The developer project LiteLoaderCC, which first published the findings, ran the code on a Windows PC with no network connection. It made 153 system queries and built a report with 136 fields, as both [The Verge](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) and Security Affairs reported. Security Affairs adds that in one real exchange on 25 December, Anthropic's server asked for only 26 of those fields. So the code could ask far more than it was told to ask, which matches Anthropic's own admission that the code "was broader than the test required".

The table below is our reading of each category from a company's point of view. The left column is Anthropic's list; the right column is what that fact would reveal about the employer, which no report we read spelled out.

| What Anthropic says it collected | What that tells a vendor about your company |
| --- | --- |
| Hashed machine IDs, serial numbers, security chip keys | That several personal accounts sit on one company laptop, or one account moves across your fleet |
| Disk encryption and antivirus status | Part of your endpoint security baseline |
| VPN or proxy in use | Whether staff route traffic through your corporate network |
| Managed by an employer or school | That this personal account runs on a company asset |
| Remote access in use | Whether the machine is a remote desktop or virtual workstation |
| Time zone, language, country | Where your staff are, roughly |

None of this is a chat log or a document. It is still information about your devices, collected under a contract between Anthropic and your employee, not between Anthropic and you.

## How did the check run on a computer?

The code shipped inside the app as an encrypted file and stayed inert until Anthropic's servers sent a key. The independent [umber-finch-check project on GitHub](https://github.com/LayoutXML/Umber-Finch-check), which read the code of six macOS builds without running them, describes the order of events and the small record files the app writes at each stage.

```flow
{ "title": "How the Umber Finch check ran, from the app's own records", "nodes": [ { "label": "Remote switch on", "note": "app writes umber-finch.json" }, { "label": "Server sends key", "note": "module starts, log line written" }, { "label": "Device queries run", "note": "up to 153 in the offline test" }, { "label": "Report accepted", "note": "app writes umber-finch-3.json" } ], "highlight": 1, "note": "Source: umber-finch-check README, read from the macOS app code" }
```

That design matters for anyone vetting software. A review of the installer would have turned up an encrypted file whose behavior could not be read without the vendor's key, and the on and off switch sat on the vendor's servers.

## Why were work laptops in scope?

Because the test was chosen by plan, not by device. Anthropic says plainly that someone using a personal plan "even on a work device" may have been included. The check even recorded whether an employer managed the computer, so a company laptop was no shield.

That makes this a shadow AI story as much as a privacy one. Microsoft and LinkedIn's [2024 Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part), a survey of 31,000 people in 31 countries, found that 78% of people who use AI at work bring their own tools, and 80% at small and medium-sized companies. If your staff are anywhere near that, some of them ran Claude Desktop on a personal Pro or Max plan in December, on hardware you own.

Our rule of thumb from this case: every AI desktop app on a company computer should be signed in to a company plan. The personal plan is where the vendor's consumer terms, consumer telemetry and consumer experiments apply, and you are not a party to any of them.

## Is device fingerprinting legal in the EU and UK?

It needs consent or a narrow necessity exemption in both. The European Data Protection Board's guidelines on Article 5(3) of the ePrivacy Directive confirm that reading information from a user's device falls under the rule, and that device fingerprinting is covered.

![Paragraph 2 of the EDPB guidelines on Article 5(3) of the ePrivacy Directive, with the line saying fingerprinting falls within its scope highlighted](/blog-images/edpb-device-fingerprinting-article-5-3.png "From the guidelines: EDPB | Guidelines 2/2023, version 2.0, adopted 7 October 2024, page 5. Highlight ours. Source: European Data Protection Board, reused under its copyright notice")

In the UK the same idea sits in [regulation 6 of the Privacy and Electronic Communications Regulations](https://www.legislation.gov.uk/uksi/2003/2426/regulation/6), rewritten from 5 February 2026 by the Data (Use and Access) Act 2025. It bars storing or reading information on a user's device except under the exemptions in Schedule A1, and it now also covers collecting information a device emits automatically. Whether a fraud check fits an exemption is a question for regulators. We found no regulator statement on this test as of 29 December.

For a US company the direct legal exposure is smaller, but the contract question is the same: what may a vendor's app read on hardware you own? This is commercial guidance, not legal advice.

## How do you check whether it ran on a company computer?

Start with the version, then the records. Anthropic says the code is gone in version 20.3155.2 on the default stable channel, 20.9373.0 or later on the latest channel and 19.39161.8 or later on the staggered channel. Linux installs and machines whose updates IT manages do not update by themselves.

The GitHub script reads the app's data folder and logs, uses no network and reports one of four results: no trace, started, activated, or report accepted. Its author warns that finding nothing is not proof, because logs rotate. The same project notes a report that one Windows build, 20.5529.0, still contained the module, so a higher number is not always clean. Anthropic adds that a file named Umber Finch alone does not mean data was collected.

Anthropic also says its iOS and Android apps carried code for a similar test, now switched off, with the code due to leave in coming app updates. What the phone version gathered is not stated anywhere in the note.

## What should a desktop AI app review cover?

Five checks, written for a 20 to 500 person company that already uses device management. They come from the gaps this case exposed, and they apply to any AI desktop app, not only Claude.

```steps
["Block personal sign-ins on company devices, or make them visible: require the company plan's single sign-on for every AI desktop app", "Install and update AI apps through your device management so a fix like 20.3155.2 lands the day it ships", "Ask each vendor in writing what device data its desktop app collects, and whether any remote switch can change that without a new release", "Put the answer in the contract: your order form or data processing terms should list device telemetry, not only prompts and files", "Re-run the review after any vendor incident, starting with the vendor's own written account"]
```

Steps three and four are where most companies have nothing today. Our [Fireworks AI vendor checklist](/blog/fireworks-ai-breach-ai-vendor-security) covers the data retention questions; this case adds the device itself to the list. If you are choosing between building on a model API and rolling out a vendor's desktop app, the [AI production readiness checklist](/resources/ai-production-readiness-checklist) is a quick way to see which controls you would own.

## What happens next?

The company's stated plan is to delete what it gathered, keeping only what a legal duty forces it to hold, and to be clearer with users before any future test of this kind. According to the tech site [TNW](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), Anthropic's Addy Osmani apologized on 29 December, and Axios reported that some users are canceling. Neither Anthropic nor the press reports say whether the test led to any account bans.

The next facts to watch are the mobile app updates that remove the phone code, and any statement from a European or UK data protection authority. For teams setting AI policy, our work on [AI and automation](/services/artificial-intelligence-and-automation) and on [governance and risk frameworks](/services/governance-and-risk-frameworks) starts with the same question this case raises: which accounts are your people actually signed in to?
