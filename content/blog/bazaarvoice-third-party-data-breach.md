---
title: "Third party data breach: what Bazaarvoice teaches retailers"
description: "A third party data breach at Bazaarvoice exposed shoppers' names, emails and order values at retailers never hacked. Who must notify, and what to do first."
date: 2026-12-03
author: Dhiraj T H
keyword: third party data breach
tags: [Security, Vendor risk, Ecommerce]
cover: { motif: shield, palette: mint }
answer: "A third party data breach is when a vendor that holds your customers' data is hacked. In the Bazaarvoice case, attackers used another firm's credentials to enter one of its AWS environments between 15 and 22 October 2026 and took names, emails, order numbers and order values for retailers' customers. Bazaarvoice found it on 24 November, 33 days after the access ended. The retailer usually carries the duty to notify customers."
faq:
  - q: "Who is responsible for a third party data breach?"
    a: "Usually the business that owns the customer relationship. Under GDPR the retailer is the controller and must judge the risk and report to the regulator, while the vendor, as processor, must tell the retailer without undue delay. California's breach law works the same way: the firm holding data it does not own must notify the owner immediately, and the owner notifies residents."
  - q: "What is a third party vendor breach?"
    a: "It is a breach that happens at a supplier rather than in your own systems, but exposes data you gave that supplier. A review platform, email service, payroll provider or IT contractor are typical examples. Your systems can be untouched and your customers still affected."
  - q: "Was Bazaarvoice hacked?"
    a: "Yes. Bazaarvoice says an unauthorized party used credentials belonging to a third party to access a single AWS environment between 15 and 22 October 2026. It found the activity on 24 November. It says passwords, government ID numbers and payment card data were not included."
  - q: "Do we have to tell customers if our vendor was breached?"
    a: "It depends on the data and the law. In the EU and UK you must report to the regulator, normally within 72 hours, if the breach is likely to put people at risk. California's statute only covers certain data, such as Social Security numbers or account numbers with access codes, so a name and email leak may not trigger it. We would still tell customers, because the stolen data makes phishing easy."
sources:
  - title: "Bazaarvoice: Notice of security incident"
    url: "https://www.bazaarvoice.com/press/cybersecurity-incident-nov-2026"
  - title: "dm-drogerie markt: Cyberangriff auf großen internationalen Dienstleister"
    url: "https://newsroom.dm.de/pressreleases/cyberangriff-auf-grossen-internationalen-dienstleister-dm-informiert-kundinnen-und-kunden-3484428"
  - title: "HEMA: Datalek bij leverancier Bazaarvoice"
    url: "https://corporate.hema.com/datalek-bij-leverancier-bazaarvoice/"
  - title: "NZ Herald: Animates, Briscoes, Mitre 10, Noel Leeming customer data exposed in Bazaarvoice breach"
    url: "https://www.nzherald.co.nz/business/companies/retail/animates-briscoes-mitre-10-noel-leeming-customer-data-exposed-in-bazaarvoice-breach/PC7P3ATYM5E2LLXVFOVQ4SXHF4/"
  - title: "California Civil Code section 1798.82"
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.82"
  - title: "GDPR Article 33: Notification of a personal data breach to the supervisory authority"
    url: "https://gdpr-info.eu/art-33-gdpr/"
---

The Bazaarvoice breach is a third party data breach in its plainest form. Retailers' own systems were never touched, yet their customers' names, emails, order numbers and order values were stolen from the company that sends their "rate your purchase" emails. If you run an online store, a SaaS product or any business that hands customer data to a vendor, this is the scenario to plan for.

```timeline
{ "title": "How the Bazaarvoice breach unfolded", "items": [
  { "when": "15 to 22 Oct", "what": "Attacker uses another firm's credentials to access one Bazaarvoice AWS environment" },
  { "when": "24 Nov", "what": "Bazaarvoice discovers the activity and closes the access path" },
  { "when": "25 Nov", "what": "Initial notice to all active clients" },
  { "when": "27 Nov", "what": "Affected clients told and given their affected data" },
  { "when": "29 Nov", "what": "dm tells its data protection authority and emails customers" },
  { "when": "30 Nov to 1 Dec", "what": "HEMA and New Zealand retailers send their own notices" }
], "highlight": 1, "note": "Sources: Bazaarvoice, dm, HEMA and NZ Herald notices" }
```

## What happened in the Bazaarvoice breach?

An unauthorized party used credentials belonging to a third party to get into a single Bazaarvoice cloud environment on Amazon Web Services (AWS), according to [Bazaarvoice's own notice](https://www.bazaarvoice.com/press/cybersecurity-incident-nov-2026). The access ran from 15 to 22 October 2026. Bazaarvoice learned of it on 24 November, which is 33 days after the access ended.

Bazaarvoice is the Texas company behind the star ratings and reviews on many online stores. To collect reviews, it emails shoppers after they buy. That is why it held order data, and why people who never wrote a review were affected. The company says the data varies by client but in some cases included names, email addresses, order numbers and order values. It says passwords, Social Security or government ID numbers and payment card data were not included.

The notices so far come from Europe and New Zealand. Germany's dm says it heard from Bazaarvoice overnight into 28 November and published its notice on 29 November, after informing its data protection authority.

Dutch retailer [HEMA](https://corporate.hema.com/datalek-bij-leverancier-bazaarvoice/) says the affected customers ordered online between 10 September and 22 October, and that the data also included town of residence and part of the internet protocol (IP) address. The [New Zealand Herald](https://www.nzherald.co.nz/business/companies/retail/animates-briscoes-mitre-10-noel-leeming-customer-data-exposed-in-bazaarvoice-breach/PC7P3ATYM5E2LLXVFOVQ4SXHF4/) lists Animates, Briscoes, Mitre 10 and Noel Leeming. We have not seen a notice from a US or UK retailer yet. Bazaarvoice says most of its clients were not affected and that it has notified the current and former clients that were.

## What is a third party data breach?

It is a breach at a supplier that exposes data you gave that supplier. Your firewall, your passwords and your servers can all be fine. The review tool, the email platform, the payroll provider or the IT contractor gets hit, and your customers or staff are the ones exposed.

The same week showed both kinds. Bazaarvoice is a software vendor. Accenture, the consulting firm, confirmed it was investigating claims by the INC ransomware group. It said the matter was "limited to a single environment" with "no evidence of widespread impact to Accenture or client systems", as [The Record reported](https://therecord.media/accenture-foxconn-ransomware-cyber) on 2 December. The Record also cited Comparitech's count of 1,122 ransomware incidents in November, an all-time monthly high.

Note the detail in the Bazaarvoice case: the attacker came in with credentials that belonged to yet another company. Your vendor's vendors hold keys too. Security people call this fourth party risk, and most supplier questionnaires never ask about it.

## Who is responsible for a third party data breach?

In most cases, you are. The business that collected the data and owns the customer relationship carries the duty to judge the risk and tell people. The vendor's duty is to tell you quickly. Bazaarvoice's own notice tells consumers to contact the retailer they bought from, because the retailer manages that relationship.

How that works by market:

| Market | Vendor's duty | Your duty |
| --- | --- | --- |
| United States (California) | Notify the data owner "immediately following discovery" (Civil Code 1798.82(b)) | Notify affected residents within 30 calendar days when the data counts as personal information under the statute; send a sample to the Attorney General if over 500 residents |
| European Union | Notify the controller "without undue delay" (General Data Protection Regulation, or GDPR, Article 33(2)) | Report to the supervisory authority within 72 hours of becoming aware, unless the breach is unlikely to put people at risk (Article 33(1)) |
| United Kingdom | Same structure under UK GDPR | The Information Commissioner's Office (ICO) says you must notify it as soon as possible, and where feasible within 72 hours, if a risk is likely |

One US point that surprises people: California's breach statute defines personal information narrowly. A name only counts when paired with something like a Social Security number, a driver's license number, medical or health insurance data, or an account number with its access code. An email counts when paired with a password. So a leak of names, emails and order values may not legally require a California notice at all. We would still tell customers, for a practical reason covered below.

In the EU, the clock is tight once the vendor tells you. dm learned overnight into 28 November and reported on 29 November. That pace only works if someone knows which vendor holds which data before the call comes in.

## What should you do in the first 72 hours after a vendor tells you?

Get the facts, decide on notice, and cut the data flow until you trust it again. The [Federal Trade Commission's breach response guide](https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business) tells businesses to check what personal information service providers can access and to verify that a provider has really fixed the problem, not take its word for it.

```steps
["Ask the vendor for your affected records, the dates of access and the data fields, in writing", "Match the fields to your notice rules: GDPR 72 hours, UK ICO, each US state where you have customers", "Pause or reduce what you send the vendor until you have its root cause", "Warn customers about emails that quote their order numbers or amounts", "Log every decision and its time, which GDPR Article 33(5) requires anyway"]
```

The New Zealand retailers show the options in practice. Noel Leeming said it was stopping the sharing of customer information with Bazaarvoice. Animates disabled parts of the Bazaarvoice features on its sites while it reviewed the incident. Animates also found that the 13,000 records it was sent came to about 10,000 customers once duplicates were removed, so check the vendor's list before you email anyone.

Why warn customers even when the law does not force you? An email that greets someone by name and quotes their real order number and amount is a very convincing phishing email. dm, HEMA and Mitre 10 all warned customers not to hand over passwords or payment details in reply to such messages.

## How do you reduce third party breach risk before the next one?

Send vendors less data, keep a map of who holds what, and write the timing into contracts. None of this needs a new security tool. It needs someone to own it.

Start with data minimization. A review request needs an email address and the product bought. Ask whether your vendor also needs the order value, the town and part of the IP address. Every extra field you send is one you may have to report later.

Then check retention. HEMA's affected customers ordered between 10 September and 22 October, so the vendor held about six weeks of order history at the time of the attack. Ask each vendor how long it keeps your data and get deletion dates in writing. GDPR Article 28 already expects processor contracts to cover deletion or return of data at the end of the service.

Questions we would ask any review, email, analytics or support vendor that holds customer data:

| Question | A good answer |
| --- | --- |
| How many hours after discovery will you notify us? | A number in the contract, such as 24 or 48 hours |
| Which of your own suppliers can reach our data? | A named sub-processor list, with notice before changes |
| How do third parties log in to your cloud environment? | Short-lived, scoped access with multi-factor sign-in, reviewed regularly |
| How long do you keep our customers' records? | A fixed period, with deletion on request |
| Can you show us exactly which records were affected? | Yes, as a file within days, as Bazaarvoice gave clients on 27 November |

If you build your own integrations, the same logic applies inside your code: pass only the fields each vendor needs and expire tokens you hand out. We covered the developer side of a vendor breach in our [1Password breach post](/blog/1password-breach), and the AI vendor version in our post on the [Fireworks AI breach](/blog/fireworks-ai-breach-ai-vendor-security).

## What this means for online retailers

Treat every marketing and review tool as a copy of your customer database. A one-page inventory (vendor, data fields sent, retention, contract notice period, who owns the relationship) is the cheapest control there is.

If you want a second pair of eyes on which tools see your order data, our [ecommerce sector page](/sectors/ecommerce) sets out how we work with retailers. Our [technology and engineering team](/services/technology-and-engineering) reviews integrations and data flows. A good first step this week: list every vendor that received customer emails in the last 90 days, and ask each one the five questions above.
