---
title: "IoT device security checklist for makers: US, UK and EU"
description: "An IoT device security checklist for companies that build connected products: 12 controls, which US, UK or EU law asks for each, and the date it applies."
date: 2027-01-02
author: Dhiraj T H
keyword: iot device security checklist
tags: [Connected devices, Security, Checklist]
cover: { motif: shield, palette: sand, layout: number }
answer: "A maker's IoT device security checklist has about 12 controls: no shared default password, a public way to report flaws, a published support end date, signed and automatic updates, encryption, a software bill of materials, a factory reset, logging and 24 hour exploit reporting. California names one of them outright, the UK requires four, and the EU Cyber Resilience Act for all twelve by 11 December 2027."
faq:
  - q: "What are the security requirements for IoT devices?"
    a: "It depends on where you sell. The UK has required three product rules since 29 April 2024: no universal default password, a published way to report security issues, and a published minimum period of security updates with an end date. California has required a reasonable security feature since 1 January 2020, with a unique password or a forced first-time login counting as one. The EU Cyber Resilience Act lists thirteen product properties and eight vulnerability handling duties, applying in full from 11 December 2027."
  - q: "What are the top 10 best practices for IoT security?"
    a: "For the company that builds the device: a unique password or first-use setup, signed firmware updates, automatic security updates with an opt-out, encryption of data in transit and at rest, a closed set of network ports and debug interfaces, a software bill of materials, a public disclosure policy, a published support end date, a reset that wipes user data, and security logging. Most lists aimed at home users cover a different job: changing passwords and separating networks."
  - q: "Is the US Cyber Trust Mark mandatory?"
    a: "No. The FCC describes it as voluntary and limited to wireless consumer IoT products. Its rules were adopted in March 2024, and the FCC's own page, dated 25 November 2026, still says the agency is selecting the lead administrator, so no maker can rely on the label yet."
  - q: "Does the UK product security law apply to business IoT devices?"
    a: "The UK regime covers consumer connectable products, the smart products sold to households. Manufacturers, importers and distributors all carry duties, and each product must come with a statement of compliance. A device sold only to businesses may fall outside it, but the same device sold through a consumer channel does not."
sources:
  - title: "GOV.UK: The UK Product Security and Telecommunications Infrastructure (product security) regime"
    url: "https://www.gov.uk/government/publications/the-uk-product-security-and-telecommunications-infrastructure-product-security-regime"
  - title: "California Civil Code 1798.91.04, Security of Connected Devices"
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.91.04"
  - title: "EUR-Lex: Regulation (EU) 2024/2847, the Cyber Resilience Act"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R2847"
  - title: "EUR-Lex: Delegated Regulation (EU) 2023/2444, moving the radio equipment cybersecurity date to 1 August 2025"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R2444"
  - title: "NIST IR 8259A: IoT Device Cybersecurity Capability Core Baseline, May 2020 (PDF)"
    url: "https://nvlpubs.nist.gov/nistpubs/ir/2020/NIST.IR.8259A.pdf"
  - title: "FCC: U.S. Cyber Trust Mark"
    url: "https://www.fcc.gov/CyberTrustMark"
---

Most pages that rank for this phrase tell a household to change the router password. This IoT device security checklist is for the other side of the box: the company that designs the device and has to sell it in the US, the UK and Europe. We read the laws themselves and mapped 12 controls to the rules that demand them. The gap between markets is wide.

```stats
[ { "value": "4 of 12", "label": "Controls UK law has required of consumer smart products since 29 April 2024" }, { "value": "1 of 12", "label": "Controls California names outright, in force since 1 January 2020" }, { "value": "12 of 12", "label": "Controls the EU Cyber Resilience Act covers, in full from 11 December 2027" }, { "value": "24 hours", "label": "EU early warning deadline for an actively exploited flaw, live since 11 September 2026" } ]
```

## What are the security requirements for IoT devices?

There is no single rule. A device sold in all three markets answers to at least four texts, and each asks for something different.

In the United States, no federal law sets baseline security for consumer devices, so California comes closest. Since 1 January 2020 its Civil Code has required every maker of a connected device to fit "a reasonable security feature". If the device can be logged into from outside the local network, a password unique to each unit counts, and so does forcing the user to create new credentials before first access. Only state and local prosecutors can enforce it; customers cannot sue under it.

At the federal level, the National Institute of Standards and Technology (NIST) published its [IoT core baseline](https://nvlpubs.nist.gov/nistpubs/ir/2020/NIST.IR.8259A.pdf) in May 2020. It is guidance, not law, but it names the six abilities a securable device should have: identification, configuration, data protection, access to interfaces, software update and state awareness.

The UK went further on 29 April 2024. The product security regime, policed by the UK's product safety regulator, OPSS, sets three rules for consumer smart products and demands a statement of compliance with each one. Passwords must be unique per unit or set by the user, and the government's GOV.UK guidance spells out what "unique" excludes.

![GOV.UK guidance on the UK product security regime, with the password rule highlighted](/blog-images/govuk-psti-unique-passwords.png "From GOV.UK: the UK password rule | A per-unit password may not come from a counter, public data or an unhashed serial number. Highlight ours. Contains public sector information licensed under the Open Government Licence v3.0.")

The European Union has two layers. Since 1 August 2025, radio equipment that connects to the internet must meet the cybersecurity parts of the Radio Equipment Directive, covering harm to networks, personal data and, where the device moves money, fraud. On top of that, the [Cyber Resilience Act](/blog/cyber-resilience-act-requirements) already requires makers to report exploited flaws and applies in full on 11 December 2027.

## The 12 controls, mapped to each market

We built this table from the legal texts linked below. A "Yes" or a rule name means the control is a legal duty in that market. The US column is California's law, the only binding US rule among our sources.

| Control | California | UK (since Apr 2024) | EU |
| --- | --- | --- | --- |
| No shared default password | Yes | Yes | CRA |
| Public route to report flaws, with response times | No | Yes | CRA |
| Published support period with an end date | No | Yes | CRA |
| Written compliance statement shipped with the product | No | Yes | CRA |
| Encryption of stored and sent data | No | No | CRA (RED asks for data protection) |
| Signed, secure update channel | No | No | CRA |
| Security updates automatic by default, with opt-out | No | No | CRA |
| No known exploitable flaw at release | No | No | CRA |
| Software bill of materials (at least top-level parts) | No | No | CRA |
| Reset to factory state and wipe user data | No | No | CRA |
| Log security-relevant activity, user can opt out | No | No | CRA |
| Report an exploited flaw within 24 hours | No | No | CRA (since Sept 2026) |

Two things stand out. First, California's single rule is also the first rule everywhere else, so no maker should ship a fixed "admin/admin" login to any market. Second, the UK list is short but strict on paperwork. The support end date and the reporting route must be published before the product is sold, and importers may not sell a product that lacks its statement of compliance.

## Which controls should a maker build first?

Build in the order that matches your sales dates, and design for the strictest market from the start. Changing firmware architecture after launch costs far more than adding a document.

```steps
["Remove shared passwords: a per-unit secret made with keyed hashing, or a forced setup screen", "Publish a disclosure page with a contact address and the days you take to acknowledge and update", "Decide the support period and print the end date; the EU expects at least five years unless the product lives shorter", "Write the statement of compliance that ships with each unit in the UK", "Sign every firmware image and make security updates install automatically, with a way to postpone", "Generate a software bill of materials on every build and scan it before each release", "Write the 24 hour and 72 hour exploit reporting drill, because the EU duty already applies"]
```

Our reading of the texts: steps one to four cover the UK and California. Steps five to seven separate a product that can still be sold in the EU after 11 December 2027 from one that cannot. If your hardware can't verify a signed image today, that is a board or bootloader change for the next hardware revision; a later patch cannot add it. Our [hardware product development timeline](/blog/hardware-product-development-timeline) shows how long a board change takes once molds and certification are booked.

## A worked example: one Wi-Fi camera, three markets

Take a Wi-Fi indoor camera sold on Amazon in the US, through a UK retailer and in Germany.

In California, the camera passes the state rule if each unit ships with its own password or forces a new one at setup. That is the whole legal floor.

For the UK retailer, the camera also needs a public page for reporting flaws with stated response times and a published minimum update period with an end date. A statement of compliance must travel with the product. A password printed on a sticker is fine only if it was not derived from the serial number in a way anyone could work out.

In Germany, the camera is a smart home product with a security function. The Cyber Resilience Act lists security cameras, smart locks, baby monitors and alarm systems as "important" products (Annex III, Class I), so the conformity route is stricter than for a smart plug. Its maker also needs the update, logging, reset and bill of materials controls in the table, and a support end date that users can see. A breach of the essential requirements can bring a fine of up to €15 million or 2.5% of worldwide turnover, whichever is higher.

The practical result: one firmware build that meets the EU list serves all three markets, while a build that meets only California has to be reworked twice.

## What the US Cyber Trust Mark does and does not change

Nothing yet, for most makers. The Federal Communications Commission (FCC) adopted rules for a voluntary label in March 2024. Its page for the program, dated 25 November 2026, says the agency is still choosing the lead administrator, so no product carries the mark. When it runs, the label will carry a QR code (a square barcode a phone can scan) that links to a registry that shows the support period and whether updates are automatic, the same two facts UK law already forces makers to publish.

The program excludes medical devices regulated by the Food and Drug Administration (FDA), wired devices and products mainly for industrial or enterprise use. California's law also stands aside where a federal agency sets security rules for a device, and for activity covered by HIPAA, the federal health privacy law. A connected medical device therefore follows FDA rules, not this checklist.

## Where a home user checklist falls short

The top results for this phrase are written for owners: change default passwords, update firmware, put devices on a separate network. That advice is right for a household. For a maker, each item is a design decision. The owner can only update firmware that you built to be updated, and can only change a password your setup flow lets them change.

Once the fleet is in the field, the work moves to updates, certificates and monitoring across thousands of units, which we cover in [what IoT device management has to handle](/insights/iot-device-management). If you are still scoping the device, the [hardware prototype cost](/blog/hardware-prototype-cost) guide shows where secure boot and update hardware sit in the bill.

## Mark your three dates on one line

Write three dates on one line for your product: the date you first sell in the UK, 11 December 2027 for the EU, and the support end date you will print. Then check the table above against your current firmware. Any row marked for a market you sell in, and missing from the build, goes into the next hardware or firmware release plan.

If the gaps sit in the board, bootloader or update pipeline, our [product engineering and R&D](/services/product-engineering-and-rd) team can plan the hardware, firmware and cloud changes together. The [IoT and embedded development](/services/iot-and-embedded-development) page explains how we build those parts.
