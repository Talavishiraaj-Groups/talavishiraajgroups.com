---
title: "Statement of work for software development: 6 gaps that cost"
description: "A statement of work for software development, read from a real $210,000 SOW filed with the SEC: 6 gaps, the money each one moves, and 7 checks before you sign."
date: 2026-12-28
author: Dhiraj T H
keyword: statement of work for software development
tags: [Contracts, Software development, Buying]
cover: { motif: grid, palette: mint, layout: number }
answer: "A statement of work for software development should fix the deliverables, how acceptance is tested and how long it may take, a payment schedule that adds up to the contract price, a priced change process, when the warranty starts, and handover of source code. A $210,000 fixed price SOW filed with the SEC in 2010 scheduled only $195,000 of payments and listed no source code among its deliverables."
faq:
  - q: "Can you provide an example statement of work (SOW) for software development?"
    a: "A real one is public: Klever Marketing filed its statement of work with the mobile developer Qualzoom as Exhibit 10.6 to an SEC Form 8-K on 19 November 2010. It covers scope, tasks, deliverables, 17 milestones, acceptance, a $210,000 fixed fee and a change procedure. The US National Institutes of Health (NITAAC) also publishes a software development SOW sample, last updated in July 2021. Read both as examples to improve on, not templates to copy."
  - q: "What should a statement of work for software development include?"
    a: "At minimum: the purpose and scope, the documents that define the requirements, each deliverable, the milestones, acceptance tests with a deadline for the buyer's review, the price and a payment schedule that adds up to it, a change request process with a rate, support and warranty terms, and the handover of code, credentials and documentation."
  - q: "What is the difference between a PWS and a SOW?"
    a: "A performance work statement (PWS) is a statement of work written around results. Under section 37.602 of the US Federal Acquisition Regulation, agencies describe the required results rather than how the work is done or how many hours are provided, and set measurable standards. A classic SOW often lists tasks and hours instead. Private buyers can borrow the PWS habit: state the result and how it will be measured."
  - q: "Who writes the statement of work, the buyer or the vendor?"
    a: "Either can. In US federal buying, the government may write the PWS itself or publish a statement of objectives and let bidders propose the PWS. In private projects the vendor usually drafts it, which is why the buyer should check it line by line against the payment schedule and the master agreement."
sources:
  - title: "SEC EDGAR: Klever Marketing, Exhibit 10.6, Software Development Works Agreement, Statement of Work with Qualzoom"
    url: "https://www.sec.gov/Archives/edgar/data/866439/000092881610001317/b_kleverex106.htm"
  - title: "SEC EDGAR: Klever Marketing, Form 8-K filed 19 November 2010 (filing index)"
    url: "https://www.sec.gov/Archives/edgar/data/866439/000092881610001317/0000928816-10-001317-index.htm"
  - title: "Acquisition.gov: FAR 37.602, Performance work statement"
    url: "https://www.acquisition.gov/far/37.602"
  - title: "NIH NITAAC: Software Development Statement of Work (SOW) Sample"
    url: "https://nitaac.nih.gov/resources/tools-and-templates/software-development-statement-work-sow-sample"
---

A statement of work for software development (SOW) is the part of the contract that says what gets built, how it is accepted and when each payment falls due. Most pages that rank for it offer a template or a definition. We read a real one instead: the $210,000 fixed price SOW that Klever Marketing filed with the US Securities and Exchange Commission (SEC) in November 2010 for an iPhone and Android app built by Qualzoom. It has six gaps a buyer could have closed before signing.

```stats
[ { "value": "$15,000", "label": "of the $210,000 fixed price that the SOW's payment schedule never schedules" }, { "value": "0", "label": "mentions of source code anywhere in the SOW or its appendices" }, { "value": "12 months", "label": "warranty, counted from delivery rather than from acceptance" } ]
```

This is commercial guidance for buyers, not legal advice. The dollar figures beyond the contract's own are our worked illustrations, labeled as such.

## What does a statement of work for software development need to say?

It needs to say six things in a form someone could check later: what is delivered, how it is tested, what it costs and when, what happens when the plan changes, who fixes defects and for how long, and what the buyer owns at the end. Everything else is supporting detail.

The Klever document covers most of this on paper. Its scope points to a requirements file, "Klever Mobile Application Requirements" version 1.0. Seven tasks are split between the two companies, and the schedule runs through 17 milestones from signing to deployment. Appendix A sets out a change procedure, and Appendix C holds the warranty. That is a better start than many SOWs a small company receives. The trouble sits in the details, and each detail has a price.

Before checking the SOW itself, a sanity check on the price helps: the [software development cost calculator](/resources/software-development-cost-calculator) gives the published range for a build of the same complexity.

## Six gaps in a real SOW, and what each one can cost

The table below is our reading of the filed exhibit, section by section. The right-hand column is what a buyer would carry if the gap went wrong.

| Section | What it says | What is missing | What it can cost the buyer |
| --- | --- | --- | --- |
| 10.1 Fixed fee and payment schedule | $210,000 fixed price; three payments of $65,000 at signing, beta release and commercial release | $15,000 of the price has no milestone | A $15,000 invoice whose trigger nobody agreed |
| 4.2 Developed works | Project plan, release candidate, final release, test reports, maintenance releases | Source code, build scripts, credentials, technical documentation | The cost of rebuilding if the supplier disappears |
| 9 Acceptance criteria | Done when deliverables are approved in writing, a beta trial period ends and in-scope defects are fixed | Length of the beta trial; days allowed for review; which defects block sign-off | Months of open-ended testing at your own staff cost |
| Appendix C Warranty | One year, starting on delivery | A start date tied to acceptance | Warranty months used up before you have signed off |
| Appendix A Change control | Change requests describe the change and its effect; both managers approve; amendment signed | Any rate, estimate method or response time | Every change priced by the supplier alone |
| 3.3 Support levels | Critical problems answered within 24 hours, fixed "as quickly as possible" | A resolution time | A live outage with no contractual clock |

Two smaller items make the scope soft. The Android handsets are marked "tbd", and the user interface is to be "jointly agreed" while the work runs. Either line can turn into a change request later.

## How much of the price should depend on acceptance?

Enough that the supplier still wants your signature. In the Klever schedule, $65,000 (31%) is due on signing and another $65,000 on the beta release, so $130,000, or 62% of the price, can be invoiced before acceptance testing is finished. Section 10.2 softens this by making payment depend on the buyer accepting each deliverable, but "deliverable" is not tied to any one milestone payment.

Our rule of thumb, from the arithmetic rather than any law: the last payment should be at least as large as the cost of finishing the work with someone else. On a $210,000 build, a final payment of $65,000 is reasonable only if a new team could pick up the code and close the defects for less than that. Without the source code in the deliverables list, nobody can make that estimate.

## When does the warranty clock start?

Ask for it to start on acceptance. In Appendix C the one year runs from delivery, while the project only counts as complete after a beta trial and written approval. Suppose acceptance takes three months after the release candidate arrives. That is our illustration, not a figure from the filing. The buyer would then sign off with nine months of warranty left, having lost a quarter of it to testing the supplier's own defects.

The same appendix does add a second "performance warranty" from acceptance for as long as the buyer pays for maintenance. That helps only buyers who keep a maintenance contract running. Our post on [software maintenance cost](/blog/software-maintenance-cost) shows what to budget for one each year.

## How should a change request be priced?

With a rate and a method written into the SOW before the first change appears. The Klever procedure asks for the change, the reason and its effect, and requires both project managers to approve and both parties to sign an amendment. It says nothing about price. The supplier writes the estimate and the buyer can only accept it or walk away mid-project.

```flow
{ "title": "A change request that is priced before it is approved", "nodes": [ { "label": "Request written", "note": "what, why, which deliverable" }, { "label": "Supplier estimate", "note": "hours at the SOW's rate card" }, { "label": "Buyer checks the estimate", "note": "against the agreed rate and method" }, { "label": "Amendment signed", "note": "price, dates and payment milestone updated" } ], "highlight": 2 }
```

Here is the gap in money, using our own illustration. A change worth 5% of the scope, priced at the contract's average, would be $10,500. With no rate card the supplier could quote $15,000 or $20,000 and the buyer has no basis to argue. Writing a blended hourly rate, a deadline for each estimate, in working days, and a cap on total changes into the SOW removes most of that risk.

## What does the US government's rule add?

A useful habit: describe results, not hours. Section 37.602 of the Federal Acquisition Regulation tells federal agencies to write a performance work statement that says what result is required and how it will be measured.

![FAR 37.602(b)(1), with the line asking agencies to describe required results instead of how the work is done or the hours provided highlighted](/blog-images/far-37-602-results-not-hours.png "From the regulation: FAR 37.602 | US Federal Acquisition Regulation, section 37.602(b), on acquisition.gov. Highlight ours. US government work, free to reuse.")

For a private buyer, that means each deliverable gets a test you can run. "Checkout works" is a hope. "A test order of ten items completes in under three seconds on the two named phones" is a result. When the government lets bidders write their own work statement, the rule also requires a short statement of objectives covering at least the purpose, scope, period and place of performance, background, required results and any constraints. That list makes a sound first page for any SOW.

The [NITAAC buying office at the National Institutes of Health](https://nitaac.nih.gov/resources/tools-and-templates/software-development-statement-work-sow-sample) publishes a free software SOW sample, organized by phase of the software life cycle, which is worth reading next to a vendor's draft.

## Seven checks before you sign any SOW

These come straight from the gaps above, so each one maps to money.

1. Add up the payment schedule. It must equal the contract price to the dollar.
2. Find the words "source code". If they are missing from the deliverables, add code, build scripts, infrastructure accounts and documentation.
3. Count the days. Acceptance needs a fixed review period and a list of defect levels that block sign-off.
4. Move the warranty start to acceptance.
5. Put a blended rate and an estimate deadline into the change procedure.
6. Give critical defects a resolution target, not only a response time.
7. Replace every "tbd" with a named item, or price it as an option.

A vendor who resists check 1 or check 2 is telling you how the project will go. Our earlier post on [what to do when a software project is late](/blog/software-project-late) shows what these clauses decide once a project slips, and the [SaaS contract terms](/blog/saas-contract-terms) post covers the subscription side of the same paperwork. To sanity check the price itself before the SOW arrives, run your scope through the [software development cost calculator](/resources/software-development-cost-calculator).

## Add up your own payment schedule first

Take the draft SOW you have now and do one sum: the payment milestones against the contract price, then the share due before acceptance. In the Klever filing that sum shows $15,000 unscheduled and 62% payable before testing ends. Write both numbers on the first page of your markup, then search the document for "source code".

If the sum does not come out right and the vendor will not explain why, our [implementation and delivery](/services/implementation-and-delivery) team reviews scope, acceptance and change terms as part of [delivery and vendor management](/services/delivery-and-vendor-management), and we reply within one business day.
