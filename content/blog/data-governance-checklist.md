---
title: "Data governance checklist: what rules require at your size"
description: "A data governance checklist for a 50 to 500 person firm: 12 items, the FTC, GDPR or NIST rule behind each, and the size limits that make them legal duties."
date: 2026-12-26
author: Dhiraj T H
keyword: data governance checklist
tags: [Data, Governance, Checklist]
cover: { motif: layers, palette: ink, layout: number }
answer: "A useful data governance checklist for a mid-size company has about a dozen items: a named owner, a data inventory, access by role, encryption, MFA, a retention and disposal rule, vendor oversight, logging, training, an incident plan, a yearly report to the board and a breach notice route. Two size limits decide which are legal duties: 5,000 customers under the FTC Safeguards Rule and 250 staff under GDPR Article 30."
faq:
  - q: "What should a data governance checklist include?"
    a: "At minimum: one person accountable for the program, an inventory of what data you hold and where, access limited by role, encryption in transit and at rest, multi-factor authentication, a retention schedule that actually deletes, contracts and checks for vendors, activity logs, staff training, a written incident plan and a regular written report to leadership. The FTC Safeguards Rule lists almost all of these as required elements for the firms it covers."
  - q: "What are the five pillars of data governance?"
    a: "There is no official set of five. Vendors and consultants each publish their own list. The US Department of Education's checklist uses eight areas instead: decision-making authority, policies, inventories, content management, records management, quality, access, and security and risk management. Pick one grouping and use it consistently; the content matters more than the count."
  - q: "Do small companies need a record of processing activities under GDPR?"
    a: "Article 30(5) exempts organisations with fewer than 250 employees, but only if the processing is occasional, unlikely to risk people's rights, and avoids special category or criminal data. Payroll and customer records are handled every month, so in our reading most small firms with staff or customers in Europe or the UK still need the record."
  - q: "Who is covered by the FTC Safeguards Rule?"
    a: "Businesses the FTC treats as financial institutions, which is wider than banks. The FTC's own guide names mortgage brokers, payday lenders, collection agencies, tax preparation firms, credit counselors, non-federally insured credit unions and finders, among others. Firms holding data on fewer than 5,000 consumers are excused from four of the rule's elements but not from the rest."
sources:
  - title: "eCFR: 16 CFR Part 314, Standards for Safeguarding Customer Information"
    url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314"
  - title: "FTC: FTC Safeguards Rule, what your business needs to know"
    url: "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know"
  - title: "GDPR Article 30: Records of processing activities"
    url: "https://gdpr-info.eu/art-30-gdpr/"
  - title: "ICO: What do we need to document under Article 30 of the UK GDPR?"
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/documentation/what-do-we-need-to-document-under-article-30-of-the-gdpr/"
  - title: "NIST: The Cybersecurity Framework (CSF) 2.0, 26 February 2024 (PDF)"
    url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
  - title: "US Department of Education, PTAC: Data Governance Checklist (PDF)"
    url: "https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Data%20Governance%20Checklist_0.pdf"
---

Most checklists that rank for this phrase are vendor downloads or maturity surveys. This data governance checklist ties each item to the rule that asks for it, from the Federal Trade Commission (FTC), the General Data Protection Regulation (GDPR) or NIST, and to the company size at which it becomes a legal duty. Two numbers decide most of it: 5,000 customers and 250 employees.

```stats
[ { "value": "5,000", "label": "Customers at which four more FTC Safeguards Rule duties switch on" }, { "value": "250", "label": "Staff below which GDPR Article 30 may excuse the processing record" }, { "value": "30 days", "label": "Deadline to tell the FTC about a breach touching 500 or more consumers" }, { "value": "2 years", "label": "Default limit for keeping customer data after last use, under the Safeguards Rule" } ]
```

## What should a data governance checklist include?

Twelve items cover the ground that the FTC rule, Article 30 and NIST CSF 2.0 keep returning to. The table gives each one, the document you should be able to hand over, and the rule text behind it. Where we cite the FTC rule, the section is [16 CFR 314.4](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314) (Code of Federal Regulations); where we cite the National Institute of Standards and Technology (NIST), the reference is an outcome code from its Cybersecurity Framework (CSF) 2.0.

| # | Item | What you can show | Where it comes from |
| --- | --- | --- | --- |
| 1 | One accountable owner | A named person, plus a senior manager who oversees them if the role is outsourced | FTC 314.4(a); NIST GV.RR-02 |
| 2 | Data inventory | A list of data types, systems and where each lives | FTC 314.4(c)(2); NIST ID.AM-07; GDPR Art. 30 |
| 3 | Written risk assessment | Criteria for rating risks and how each is handled | FTC 314.4(b)(1), waived under 5,000 customers |
| 4 | Access by role | Who can see what, reviewed on a schedule | FTC 314.4(c)(1) |
| 5 | Encryption | Customer data encrypted in transit over outside networks and at rest | FTC 314.4(c)(3) |
| 6 | Multi-factor authentication (MFA) | MFA for anyone reaching an information system | FTC 314.4(c)(5) |
| 7 | Retention and disposal | A schedule, and proof that deletion runs | FTC 314.4(c)(6); GDPR Art. 30 record |
| 8 | Activity logging | Logs of what authorized users do with customer data | FTC 314.4(c)(8) |
| 9 | Testing | Continuous monitoring, or a yearly penetration test plus scans every six months | FTC 314.4(d)(2), waived under 5,000 customers |
| 10 | Vendor oversight | Contract clauses and periodic checks of each provider | FTC 314.4(f); NIST GV.SC-05 |
| 11 | Incident response plan | A written plan with roles, communications and lessons learned | FTC 314.4(h), waived under 5,000 customers |
| 12 | Report to the board | A written status report at least once a year | FTC 314.4(i), waived under 5,000 customers |

Staff training (314.4(e)) and change management (314.4(c)(7)) belong on the list too. We fold them into items 1 and 4 because the same owner usually runs them.

## Which items are legal duties at your company's size?

It depends on two questions: does the FTC treat you as a financial institution, and do you handle personal data of people in the UK or EU? Answer those first, because they decide whether the table above is good practice or a legal requirement.

### The 5,000 customer line in the FTC Safeguards Rule

The Safeguards Rule reaches further than most founders expect. The [FTC's small business guide](https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know) lists mortgage brokers, collection agencies, tax preparation firms, payday lenders, credit counselors and "finders" that bring buyers and sellers together, among others. If you are covered, every element in section 314.4 applies, with one exception carved out by size.

![The FTC Safeguards Rule exception for firms holding data on fewer than five thousand consumers](/blog-images/ftc-safeguards-rule-5000-consumers.png "From the rule: 16 CFR 314.6 | The size exception in the Safeguards Rule, rendered from the eCFR API. Highlight ours. US federal regulation, public domain.")

Section 314.6 lifts four duties from firms holding customer information on fewer than 5,000 consumers: the written risk assessment, the testing regime, the written incident response plan and the annual report to the board. Everything else stays, including MFA, encryption, logging and the two year disposal default. The FTC breach notice duty (30 days, once 500 or more consumers are involved) is not on the exempt list either.

Our rule of thumb: start the four exempt items when you pass about 4,000 customers. A written risk assessment and an incident plan take weeks to do properly, and the duty applies the day you cross the line, not the day you notice.

### The 250 employee line in GDPR Article 30

[GDPR Article 30](https://gdpr-info.eu/art-30-gdpr/) requires a record of processing: why you use personal data, whose data it is, what kinds, who receives it, transfers abroad, retention periods and a description of your security measures. The [Information Commissioner's Office (ICO) guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/documentation/what-do-we-need-to-document-under-article-30-of-the-gdpr/) lists the same fields for UK GDPR.

Paragraph 5 excuses organisations under 250 staff, but only when all three conditions hold: the processing is occasional, unlikely to put people's rights at risk, and free of special category or criminal records data. Payroll runs every month, and most customer databases are used daily. In our reading, a firm with UK or EU employees or customers rarely qualifies, so plan to keep the record whatever your headcount. Note also that the ICO says this guidance is under review after the Data (Use and Access) Act, so check it again before you rely on it.

### Everyone else: NIST CSF 2.0 as a shared vocabulary

If neither rule covers you, the [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) (published 26 February 2024) is voluntary. Its codes still help: they let you describe your controls in terms a security reviewer will recognize. Four outcomes line up with the core of the checklist: GV.RR-02 (roles and authorities), ID.AM-07 (data inventories), GV.SC-05 (supplier requirements) and PR.DS-11 (backups that are made, protected and tested).

## What are the pillars of data governance, and does the count matter?

Five, seven, eight: every list differs, because no regulator has fixed one. The US Department of Education's [Privacy Technical Assistance Center checklist](https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Data%20Governance%20Checklist_0.pdf), first issued in December 2011 and revised in June 2015, uses eight areas. It opens with decision-making authority, before any tool, then moves through policies, inventories, content management, records management, quality, access, and security and risk management.

The order is the useful part. Without someone who can decide, an inventory has no owner and a retention schedule has nobody to enforce it. That matches item 1 in our table and the first element in the FTC rule.

## In what order should a mid-size company do this?

Start with the owner and the inventory, because every later item depends on them. Here is a 90 day order that a company without a governance program can follow:

```steps
["Weeks 1 to 2: name the owner and a senior sponsor, and write down which of the two size lines you are near", "Weeks 2 to 5: build the data inventory, system by system, marking customer, employee and special category data", "Weeks 4 to 8: close the cheap gaps first: MFA everywhere, encryption at rest, access reviews for the five systems with the most customer data", "Weeks 6 to 10: set retention periods per data type and switch on deletion jobs, starting with records past two years", "Weeks 8 to 12: list vendors that touch the inventory's sensitive data, check contracts, and draft the incident plan and the first board report"]
```

The inventory is slower than people expect, because it means opening each system rather than asking each team. Our [data migration risks guide](/blog/data-migration-risks) shows why: the records nobody listed are the ones that go missing when you move platforms.

## A worked example: a 120 person tax preparation firm

Take a hypothetical US tax preparation firm with 120 staff, 3,800 individual clients and a small London office of 12 people. Here is how the checklist sorts out.

| Question | Answer for this firm | What follows |
| --- | --- | --- |
| Is it covered by the Safeguards Rule? | Yes, tax preparers are named in the FTC guide | All of 314.4 applies, except 314.6 waivers |
| Under 5,000 consumers? | Yes, 3,800 | Written risk assessment, testing regime, written incident plan and board report are optional for now |
| Still required? | MFA, encryption, logging, vendor oversight, disposal after two years, training | Items 1, 2, 4 to 8 and 10 |
| Breach notice to the FTC? | Required if a breach touches 500 or more clients | 30 days from discovery |
| UK staff under 250? | Yes, 12 | Payroll is monthly, so in our reading the Article 30 record is still needed for UK staff data |

If the firm grows at its current pace and passes 5,000 clients, four new duties arrive at once. With a 4,000 trigger, it has room to write the risk assessment and incident plan before the duty starts. A breach also triggers state notice clocks for affected people, which run on their own timelines; our post on [employee data breach notice deadlines](/blog/employee-data-breach-notice-deadlines) maps how those clocks compare.

## Common mistakes on a data governance checklist

In our reading, the usual errors come from doing items out of order or treating a document as the control. These are the ones we would check for first:

- Buying a data catalog before anyone owns the data. The tool fills up with entries nobody maintains.
- Writing a retention policy and never running deletion. A schedule without a job that deletes is only a promise, and the FTC rule asks for disposal procedures, not wording.
- Treating the 5,000 customer waiver as permanent. It is a threshold, so growth removes it without notice.
- Leaving vendors out of the inventory. Your SaaS tools may hold more customer data than your own servers; our guide to [SaaS contract terms](/blog/saas-contract-terms) covers the data exit clause to ask for.
- Counting MFA as done when it covers email only. The rule covers every person who logs in to any of your systems, unless the program owner signs off an equally strong control in writing.

## Count two numbers before you start

Before writing any policy, find two figures: how many consumers' records you hold, and how many employees you have in the UK or EU. Those two counts tell you whether the four FTC items and the Article 30 record are legal duties or good practice, and they set the order for the 90 day plan.

The inventory and the deletion jobs are engineering work as much as policy work. If you want help building them into your systems, our [technology and engineering team](/services/technology-and-engineering) does that work, and our [data engineering service](/services/data-engineering) covers inventories, pipelines and retention jobs.
