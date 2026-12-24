---
title: "Employee data breach: which notice deadline starts first"
description: "After an employee data breach, US state clocks run 30 to 60 days and the UK's 72 hours. Deloitte's payroll case shows where the time goes and how to plan."
date: 2026-12-24
author: Dhiraj T H
keyword: employee data breach
tags: [Security, Regulation, HR data]
cover: { motif: shield, palette: mint, layout: number }
answer: "After an employee data breach, the shortest clock usually decides your plan. Texas gives 30 days to tell its attorney general once 250 or more residents are hit and 60 days for the employees; Vermont gives 45 days from discovery; Massachusetts says as soon as practicable; UK GDPR gives 72 hours to the regulator. Deloitte took 80 days from detection to emailing staff, 52 of them spent reviewing files."
faq:
  - q: "How long does a company have to notify employees of a data breach?"
    a: "It depends on where each employee lives, because US notice laws are state laws. Texas allows up to 60 days after the company determines the breach occurred, Vermont up to 45 days after discovery, and Massachusetts requires notice as soon as practicable. Most statutes allow a delay that a law enforcement agency asks for, so plan to the shortest clock that applies to your staff."
  - q: "What should companies do after a data breach of payroll or HR records?"
    a: "Contain the access, call in outside forensic help and record the discovery date. Then count affected people by state, because that count decides which regulators you must tell and how fast. Draft the employee letter early, set up credit monitoring (Massachusetts requires at least 18 months when Social Security numbers are involved) and ask your payroll vendor what it saw and when."
  - q: "What to do if your employer has a data breach?"
    a: "Read the letter for the exact data involved and the enrollment deadline for the free monitoring; Deloitte's letter gives staff until 31 March 2027. If Social Security or bank numbers were exposed, consider a credit freeze with the three bureaus and watch your bank and payroll accounts. Report any fraud to local police and the FTC, as the letter advises."
  - q: "Does encryption change whether an employee data breach must be reported?"
    a: "Often, yes. The Texas definition of sensitive personal information covers a name with a Social Security number or account details when they are not encrypted, and the breach definition brings encrypted data back in only if the attacker also has the key. Encrypting those payroll columns, with keys stored apart, can turn a notifiable event into a smaller one."
sources:
  - title: "California Attorney General: Deloitte sample consumer notice, 11 December 2026 (PDF)"
    url: "https://oag.ca.gov/system/files/Sample%20Consumer%20Notice%201_Redacted.pdf"
  - title: "Texas Business and Commerce Code, chapter 521 (section 521.053)"
    url: "https://statutes.capitol.texas.gov/Docs/BC/htm/BC.521.htm"
  - title: "Vermont statutes: 9 V.S.A. § 2435, notice of security breaches"
    url: "https://legislature.vermont.gov/statutes/section/09/062/02435"
  - title: "Massachusetts General Laws chapter 93H, sections 3 and 3A"
    url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93H/Section3"
  - title: "legislation.gov.uk: UK GDPR Article 33"
    url: "https://www.legislation.gov.uk/eur/2016/679/article/33"
  - title: "BleepingComputer: Deloitte data breach exposed info of nearly 390,000 employees"
    url: "https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/"
---

Deloitte's US arm is writing to 389,450 people whose payroll records were taken in a September intrusion, according to its filing with the Texas attorney general reported by [BleepingComputer](https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/). Any employer could face the same week. Payroll files hold Social Security numbers and bank details for every person you pay, and the law gives you weeks, not months, to tell them.

```stats
[ { "value": "80 days", "label": "From Deloitte detecting the intrusion (21 September) to emailing staff (10 December), as SecurityWeek reported" }, { "value": "52 days", "label": "Spent reviewing the stolen files before Deloitte determined whose data was in them (12 November)" }, { "value": "389,450", "label": "People affected in the Texas filing, 37,296 of them Texas residents" } ]
```

## What happened in the Deloitte payroll breach?

An outsider reached internal files of personnel payroll records on 21 September 2026, and Deloitte says it found and blocked the access the same day. The [sample letter filed with California](https://oag.ca.gov/system/files/Sample%20Consumer%20Notice%201_Redacted.pdf) lists what may have been in those files: names, dates of birth, Social Security numbers, pay details, and bank account and routing numbers or corporate card numbers (without expiry date or security code).

The company told reporters that only US personnel records were involved and that no client systems were touched. Nobody has claimed the attack and Deloitte has not named a cause. It offers 24 months of Experian identity monitoring, with sign-up open until 31 March 2027.

```timeline
{ "title": "Deloitte payroll breach, from detection to state filings", "items": [ { "when": "21 Sep 2026", "what": "Unauthorized access found and blocked; law enforcement told" }, { "when": "12 Nov", "what": "File review shows which people's data was affected" }, { "when": "10 Dec", "what": "Employees emailed (Bloomberg, via SecurityWeek)" }, { "when": "11 Dec", "what": "Sample letter filed in California; Vermont told of 150 residents" }, { "when": "12 Dec", "what": "Massachusetts told of 12,556 residents" }, { "when": "15 Dec", "what": "Texas filing seen: 389,450 people, 37,296 in Texas" } ], "highlight": 1, "note": "Sources: Deloitte's sample notice, SecurityWeek, BleepingComputer, BreachTally and ClaimDepot summaries of state filings" }
```

## When does the notice clock start after an employee data breach?

That depends on the state, and the wording matters more than the number of days. Texas counts from the day a company "determines that the breach occurred". Vermont counts from discovery. Massachusetts sets no day count at all and asks for notice as soon as practicable.

![Texas Business and Commerce Code section 521.053(b), with the 60 day limit highlighted](/blog-images/texas-breach-notice-60-days.png "From the statute: Texas | Section 521.053(b) of the Texas Business and Commerce Code. The 60 day limit runs from when the company determines the breach occurred, with room to establish scope. Highlight ours.")

On Deloitte's dates the gap between those two readings is large. If the Texas clock started on 21 September, the 30 day limit for telling the attorney general fell on 21 October and the 60 day limit for staff on 20 November. If it started on 12 November, when the review tied files to people, those limits move to 12 December and 11 January.

Both statutes also leave room to establish the scope of a breach, and the public record does not show what preliminary notices went to regulators earlier, so we do not read these dates as a breach of any law. The lesson for other employers is simpler: the review of the stolen files is where the weeks go.

## Which deadlines apply to your employees?

Each employee's home state decides, so a company with staff in several states runs several clocks at once. These are the four we read in full for this post.

| Rule | Who you tell | Deadline | Extra duty worth knowing |
| --- | --- | --- | --- |
| Texas, section 521.053 | Affected people | 60 days after you determine the breach occurred | Over 10,000 people notified at once: tell the nationwide credit bureaus too |
| Texas, section 521.053(i) | Attorney general, by online form | 30 days, if 250 or more Texas residents | The form asks how many people have already been sent a notice |
| Vermont, 9 V.S.A. § 2435 | Affected people | 45 days after discovery | Preliminary note to the attorney general within 14 business days of discovery or of notifying people, whichever is first |
| Massachusetts, chapter 93H | Attorney general, consumer affairs office and residents | As soon as practicable | At least 18 months of free credit monitoring when Social Security numbers are involved |
| UK GDPR, Article 33 | The UK regulator | 72 hours after becoming aware, where feasible | A late report must give reasons for the delay |

Two details in that table catch employers out. Massachusetts asks the notice to say whether the company keeps a written information security program, which is awkward to answer for the first time in a crisis. And the Texas form wants a count of people already told, so the attorney general can see how far the letters have gone.

For a UK subsidiary the gap is starker. Article 33 expects a report within three days of awareness, long before most US style file reviews would finish. A US company with even a small London team needs a UK version of the plan.

## A worked example: 600 staff across three states and London

Take a company that discovers a payroll file theft on a Monday and needs 14 days to learn whose records were in it. It employs 300 people in Texas, 40 in Massachusetts, 5 in Vermont and 20 in a UK office. This is our example, with counts chosen to show how the clocks stack up.

```chart
{ "title": "Days from discovery until each clock runs out", "unit": "days", "data": [ { "label": "UK regulator (72 hours)", "value": 3 }, { "label": "Vermont attorney general (14 business days)", "value": 18 }, { "label": "Texas attorney general (30 days after determination)", "value": 44 }, { "label": "Vermont employees (45 days)", "value": 45 }, { "label": "Texas employees (60 days after determination)", "value": 74 } ], "highlight": 1, "note": "Our calculation: discovery on a Monday, determination on day 14, no public holidays. Massachusetts has no fixed day count." }
```

Read the chart from the top. The UK report goes first, on what is known by day 3. The Vermont preliminary note is due around day 18, before many companies would have letters ready. If the Texas and Vermont letters go out together, the practical deadline for employee letters is day 44, not day 74.

Our rule of thumb from these numbers: finish the file review inside 14 days and have the employee letter drafted by day 30. That leaves two weeks for printing, mailing and the call center before the earliest staff deadline.

## Why do file reviews take so long, and how do you shorten one?

Deloitte's investigators needed 52 days to match stolen files to people. A review is slow when nobody knows which systems hold which fields, so the team has to open every exported spreadsheet and report to find names next to Social Security numbers. Most of that work can be done before any incident.

```steps
["List every place payroll and HR data lives: the payroll platform, HR system, benefits portal, finance exports and shared drives", "For each one, record which fields it holds (Social Security number, bank details, date of birth, pay) and who can export them", "Keep a live count of employees by state of residence, so the regulator list is one query away", "Encrypt Social Security and bank columns at rest, with keys held apart from the data", "Delete old payroll exports on a schedule, because a file that no longer exists cannot be stolen"]
```

Encryption is the step with a legal payoff. The Texas definition of sensitive personal information covers a name joined to a Social Security number or account details when those items are not encrypted. Encrypted data counts again only if the attacker also took the key. Keeping keys apart from the payroll files is therefore a security control and a reporting decision at the same time. For the build side, our [application security work](/services/technology-and-engineering) starts with exactly this kind of data map.

## What to ask your payroll or HR software vendor

The law already says a vendor that stores your staff data must tell you quickly. Texas and Vermont say immediately after discovery; Massachusetts says as soon as practicable. Your contract should turn those words into hours and name what the vendor must hand over.

1. How many hours after discovery will you notify us, and through which named contact?
2. Will you give us, per affected person, the state of residence and the exact fields exposed?
3. Are tax ID and bank account fields encrypted at rest, and where are the keys kept?
4. How long do you keep payroll exports and reports, and can we set that period?
5. Who pays for notice letters and credit monitoring when the breach starts on your side?

If you are renewing that contract soon, the clauses that matter sit next to the ones in our post on [SaaS contract terms](/blog/saas-contract-terms). For a breach that starts at a vendor rather than in your own systems, the first 72 hours look different, and our [Bazaarvoice third party breach post](/blog/bazaarvoice-third-party-data-breach) walks through them. The [specific application security service](/services/application-security) covers the review of how those systems store and export data.

## Run the headcount query before you need it

The fastest way to test your readiness is one report: employees by state of residence, plus the number with Social Security and bank details in each system. If producing it takes more than a day, that day is coming out of a 30 day clock.

Write the answer next to the table above. The states with 250 or more of your staff in Texas, any staff in Vermont and anyone in the UK tell you which deadline sets your plan. Then put the 14 day review target and the vendor notice hours into your incident plan before the next renewal.
