---
title: "Cyber Resilience Act requirements: a plan for the final year"
description: "Cyber Resilience Act requirements apply in full on 11 December 2027, and reporting already applies. What US and UK makers selling into the EU must do this year."
date: 2026-12-17
updated: 2026-12-20
author: Dhiraj T H
keyword: cyber resilience act requirements
tags: [Regulation, Security, Connected devices]
cover: { motif: grid, palette: mint, layout: number }
answer: "The EU Cyber Resilience Act requires anyone selling software or connected hardware in the EU to ship it without known exploitable vulnerabilities, secure by default, with free security updates for a support period of normally at least five years, a software bill of materials and a CE mark. Full rules apply from 11 December 2027. Since 11 September 2026, exploited vulnerabilities must be reported within 24 hours. Fines reach €15 million or 2.5% of turnover."
faq:
  - q: "Who needs to comply with the Cyber Resilience Act?"
    a: "Any manufacturer that places a product with digital elements on the EU market, wherever the company is based. That covers connected hardware, software sold as a product and the remote cloud processing a product needs to work. Importers and distributors in the EU take on checking duties too, so a US or UK maker selling through an EU distributor is still in scope."
  - q: "What are the reporting requirements for the Cyber Resilience Act since September 2026?"
    a: "Since 11 September 2026, manufacturers must report actively exploited vulnerabilities and severe incidents through the Single Reporting Platform run by ENISA, the EU cybersecurity agency. An early warning is due within 24 hours of becoming aware, a full notification within 72 hours, and a final report within 14 days of a fix for a vulnerability, or within a month for a severe incident. This applies to products already on the market, not only new ones."
  - q: "What are the exceptions to the Cyber Resilience Act?"
    a: "The regulation does not apply to products built only for national security or defence, Products already covered by their own EU rules are excluded: medical devices, in vitro diagnostics, vehicles, certified aviation products and marine equipment. So are spare parts made to the same specification as the part they replace. Products placed on the market before 11 December 2027 only fall under the full requirements if they are substantially modified after that date, although the reporting duty covers them anyway."
  - q: "Does the Cyber Resilience Act require certification?"
    a: "Most products can be self-assessed by the manufacturer, which then signs a declaration of conformity and affixes the CE mark. Important class I products such as routers, VPNs and smart locks can only self-assess if they apply a harmonised standard cited in the Official Journal; otherwise a notified body must check them. Class II products always need a third party assessment."
sources:
  - title: "EUR-Lex: Regulation (EU) 2024/2847, the Cyber Resilience Act"
    url: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng"
  - title: "European Commission: Cyber Resilience Act"
    url: "https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act"
  - title: "European Commission: Cyber Resilience Act, reporting obligations"
    url: "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting"
  - title: "Technology.org: Cyber Resilience Act, one year left and no cited standards"
    url: "https://www.technology.org/2026/12/16/cyber-resilience-act-one-year-december-2027/"
  - title: "IT Pro: Organizations across Europe are woefully unprepared for the Cyber Resilience Act"
    url: "https://www.itpro.com/business/policy-legislation/organizations-across-europe-are-woefully-unprepared-for-the-cyber-resilience-act"
---

The Cyber Resilience Act requirements apply in full on 11 December 2027, a year from now. From that date, a connected device or piece of commercial software cannot be sold in the EU without meeting them and carrying a CE mark (the EU's sign that a product meets its rules). Part of the law is already live: since 11 September 2026, makers must report exploited vulnerabilities within 24 hours. If you design products in the US or UK and sell any of them in Europe, this applies to you.

A year sounds like plenty. It is not much when products launching in early 2028 are being designed now, and when the technical standards most makers planned to follow are running late.

```stats
[
  { "value": "11 Dec 2027", "label": "Date the main requirements and CE marking apply" },
  { "value": "24 hours", "label": "Early warning deadline for an actively exploited vulnerability, live since 11 September 2026" },
  { "value": "5 years", "label": "Minimum support period for security updates, unless the product is expected to be used for less" },
  { "value": "€15M or 2.5%", "label": "Top fine for breaching the essential requirements, whichever is higher" }
]
```

## What changed this month?

Two things put the law back on the agenda in mid December. The one year countdown started on 11 December, and the standards meant to make compliance predictable are behind. According to [Technology.org's review of the timetable](https://www.technology.org/2026/12/16/cyber-resilience-act-one-year-december-2027/), no harmonised standard for the act had been cited in the EU's Official Journal by early December. On 10 November the Commission moved the deadline for product specific standards to 31 January 2027. The general security requirements standard is not due until 30 October 2027, six weeks before the law applies.

Readiness is patchy too. A survey by Wireless Logic across nine markets, reported by [IT Pro](https://www.itpro.com/business/policy-legislation/organizations-across-europe-are-woefully-unprepared-for-the-cyber-resilience-act) on 14 December, found only 30.2% of respondents said their organization already met the rules relevant to them. In the US, 29.6% reported gaps or delays that might stop them being ready in time, against 27.5% in the UK and 50.8% in France.

## What are the Cyber Resilience Act requirements?

The requirements fall into two groups in Annex I of the [regulation](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng): what the product must be, and what the manufacturer must do for as long as it supports the product.

The product must be sold without known exploitable vulnerabilities, with a secure default configuration and a way to reset it. It must protect data with encryption and access control, keep only the data it needs and limit its attack surface. Where it applies, security updates should install automatically by default, with a clear opt out.

The manufacturer must keep a software bill of materials (SBOM, a machine readable list of the components inside the software), covering at least top level dependencies. It must fix vulnerabilities without delay and test security regularly. It also needs a published policy for people who report flaws, and must ship security updates free of charge, separately from feature updates where that is technically possible.

Think of it as moving from "sold as is" to "sold with a service contract the law writes for you". The price of the product now has to cover years of patching.

## How long must you support a product?

At least five years, unless the product is expected to be in use for less, in which case the support period matches its expected life. Article 13 says the period must reflect how long customers will reasonably use the product. By that test, a router or factory controller that stays on a wall for ten years is likely to need more than five.

Three more numbers in Article 13 matter for budgets:

- Each security update must stay available for at least 10 years after release, or for the rest of the support period if that is longer.
- Technical documentation and the declaration of conformity must be kept for 10 years, or the support period if longer.
- The end date of support, at least month and year, must be shown clearly at the time of purchase.

This is where hardware makers get caught out. A prototype budget rarely includes a five year patching team. Our [hardware prototype cost](/blog/hardware-prototype-cost) and [software maintenance cost](/blog/software-maintenance-cost) posts show how each figure is usually built; under this law, the second one is no longer optional for anything sold in Europe.

## Which products need a third party assessment?

Most products are in the default category, and the manufacturer assesses them itself. The lists in Annex III and Annex IV set stricter routes for products that matter most to security.

| Category | Examples | How conformity is shown |
| --- | --- | --- |
| Default | Most apps, connected appliances, business software sold as a product | Self assessment by the manufacturer |
| Important, class I | Routers, modems and switches, VPNs, password managers, operating systems, smart locks, security cameras, baby monitors, health wearables, microcontrollers with security functions | Self assessment only with a cited harmonised standard, common specification or certification scheme; otherwise a notified body |
| Important, class II | Firewalls, intrusion detection, hypervisors and container runtimes, tamper resistant chips | Third party assessment |
| Critical | Smart meter gateways, smartcards and secure elements | European certification may be required |

The class I row is the trap for 2027. With no cited standard yet, a class I maker that wants to self assess has nothing to cite, and the fallback is a notified body. Rules for designating those bodies have applied only since 11 June 2026. Technology.org, citing the compliance firm Tegmen, reports that none was listed under the act in the EU's database in early November.

Integrating a class I component, such as a security microcontroller, does not by itself push your whole product into class I. The test is the product's core function.

## What must you report today?

Article 14 already applies. When you learn that a vulnerability in your product is being actively exploited, or that a severe incident has hit its security, the clock starts. Reports go to ENISA, the EU cybersecurity agency, through its Single Reporting Platform. The [Commission's reporting page](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) sets the steps:

![European Commission page listing the 24 hour, 72 hour and 14 day Cyber Resilience Act reporting deadlines](/blog-images/cra-reporting-steps.png "From the source: European Commission | The reporting steps on the European Commission's Cyber Resilience Act (CRA) page. Highlight ours. © European Union, CC BY 4.0.")

```timeline
{ "title": "Reporting an exploited vulnerability under the Cyber Resilience Act", "items": [
  { "when": "Hour 0", "what": "You become aware that a vulnerability in your product is being actively exploited" },
  { "when": "Within 24 hours", "what": "Early warning through ENISA's Single Reporting Platform" },
  { "when": "Within 72 hours", "what": "Full notification with what you know and what users should do" },
  { "when": "Within 14 days of a fix", "what": "Final report for the vulnerability (one month after the 72 hour notice for a severe incident)" }
], "highlight": 1, "note": "Source: European Commission, Cyber Resilience Act reporting obligations" }
```

This covers products already on the market, not only those sold after 2027. Article 69 makes that explicit. Fines for small and micro enterprises do not apply to a missed 24 hour early warning, but the duty itself still does. The NemesIIS flaw earlier this month went from patch to attacks in the wild within a day ([our write up](/blog/nemesiis-cve-2026-142748)); a product team needs to be able to decide "is this exploited, and is it ours" inside a working day.

## What should a US or UK maker do in the next 12 months?

Start with the work that holds whatever happens to the standards. Here is the order we would use:

1. List every product you sell into the EU and put each in a category: default, class I, class II or critical. That decides your assessment route and your timeline.
2. Set a reporting process now: who monitors, who decides, who files on the ENISA platform within 24 hours. Rehearse it once.
3. Generate an SBOM for each product as part of every build, so it stays current without anyone updating it by hand.
4. Decide the support period per product and cost it. Five years of patches for a device that sells for three years is a cost that outlives the sales, so it belongs in the price now.
5. Check your update path. If a device cannot receive signed updates securely today, that is a hardware decision, and it has to be made before the next board revision, not after.
6. For class I products, decide by mid 2027 whether to wait for a cited standard or book a notified body. Waiting is a bet on someone else's timetable.

For products still on the drawing board, build these in from the start: secure boot, signed updates, no default passwords, logging. It costs far less on the first [printed circuit board design](/blog/pcb-design-cost) than as a redesign after launch. Most of these requirements sit where hardware, firmware and the cloud side meet, so they need one plan across all three; that is how we run [product engineering and R&D](/services/product-engineering-and-rd).

Makers of [connected devices and IoT platforms](/sectors/iot-connected-devices) face the most work, because their products combine all three layers and often sit in class I.

## Does it matter if you only sell in the US?

Not directly. The act governs products placed on the EU market, wherever they are made. But if any of your products reach EU customers through a distributor, a reseller or an online marketplace under your brand, you are the manufacturer under the law. EU importers and distributors have their own duty to check the product, so expect them to ask for your declaration of conformity and support period in distribution contracts during 2027.

The safer default for a US or UK maker is to treat the Annex I list as the design baseline for every new product. Running two security standards, one for Europe and one for everyone else, costs more than meeting one.

Pick one product line this month and run it through steps 1 to 4 above. You will learn whether 2027 is a paperwork exercise for you or a redesign, while there is still time to do either.
