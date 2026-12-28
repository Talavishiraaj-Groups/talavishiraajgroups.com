---
title: "AI agent liability: why your company pays, not the vendor"
description: "AI agent liability, answered: who pays for agent purchases, trades, wrong fees and payments, per banks, PayPal, exchanges and US law. Plus insurance."
date: 2026-11-19
author: Dhiraj T H
keyword: ai agent liability
tags: [Risk, AI agents, Payments]
cover: { motif: grid, palette: sand }
answer: "In most cases the business or person who gave the AI agent its access carries the loss, not the AI vendor. Citi, JPMorgan, Bank of America and PNC now say customers are responsible for what third party agents do with their accounts. Regulators also look first at the company that deployed the agent, so set spending limits, approvals and clear vendor terms before an agent touches money."
faq:
  - q: "Who is liable for AI mistakes?"
    a: "Usually whoever deployed the AI and gave it access. Banks now say customers are responsible for what agents do with account access they granted, and lawyers at Mayer Brown expect regulators to look first at the deploying company. The AI vendor answers mainly for what it controls, such as the model and its guardrails, and only as far as your contract says."
  - q: "Who is accountable when an AI agent decides?"
    a: "A named person in your company should be. Saviynt's chief product officer told TechTarget that audit trails often end at a service token rather than an accountable employee. Record who delegated each task to the agent, what limits it had and who approved anything above them."
  - q: "Who takes the blame if the AI makes a mistake with my bank account?"
    a: "If you gave the agent your login, most likely you do. Citi's updated terms make customers responsible for activity through third party agents, even if the tool is hacked. Regulation E, which caps consumer losses on unauthorized transfers, does not count transfers by someone you gave your access device to as unauthorized."
  - q: "Could an AI agent itself be held liable, even criminally?"
    a: "No. An AI agent has no legal identity of its own that could absorb the blame, and no US court has held that an AI system is itself an agent. Courts and regulators reach the people and companies that built, deployed or supervised it, which is why the controls you set and can prove matter so much."
  - q: "Can you insure against AI agent mistakes?"
    a: "Yes. Armilla, a Lloyd's coverholder, sells standalone AI liability cover with limits up to $25 million to US and Canadian companies with at least $2 million in revenue, and Munich Re's aiSure pays when a model misses an agreed performance level. Expect the insurer to ask about your limits, approvals and logs."
  - q: "Can an AI vendor be held liable for a defective agent?"
    a: "In the EU, more often from 8 December 2026. The new Product Liability Directive treats software and AI systems as products, for anything sold or released after 8 December 2026. In the US it depends mostly on your contract, so negotiate liability caps, indemnities and audit rights before rollout."
sources:
  - title: "TechCrunch: More banks say customers using AI agents are on their own, even if they get hacked"
    url: "https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/"
  - title: "TechCrunch: Bank of America asks that you don't share your banking password with your AI assistant"
    url: "https://techcrunch.com/2026/10/27/bank-of-america-kindly-asks-that-you-dont-share-your-banking-password-with-your-ai-assistant/"
  - title: "CNBC: JPMorgan is working on AI agent transactions that don't involve humans"
    url: "https://www.cnbc.com/2026/11/18/jpmorgan-hyundai-card-ai-agents-payments.html"
  - title: "TechTarget: AI agents execute transactions, but who authorizes them?"
    url: "https://www.techtarget.com/news/ai-agents-execute-transactions-but-who-authorizes-them/874828/"
  - title: "PYMNTS: When AI agents break the rules, who pays?"
    url: "https://www.pymnts.com/news/artificial-intelligence/2026/when-ai-agents-break-rules-who-pays/"
  - title: "CFPB: Regulation E, 1005.2 Definitions"
    url: "https://www.consumerfinance.gov/rules-policy/regulations/1005/2/"
  - title: "European Commission: Liability for defective products"
    url: "https://single-market-economy.ec.europa.eu/single-market/goods/free-movement-sectors/liability-defective-products_en"
  - title: "CFPB: Chatbots in consumer finance"
    url: "https://www.consumerfinance.gov/data-research/research-reports/chatbots-in-consumer-finance/chatbots-in-consumer-finance/"
  - title: "CFPB: Regulation Z, 1026.12 Special credit card provisions"
    url: "https://www.consumerfinance.gov/rules-policy/regulations/1026/12/"
  - title: "OKX API Agreement"
    url: "https://www.okx.com/en-us/help/okx-api-agreement"
  - title: "Cornell LII: UCC 4A-202 Authorized and verified payment orders"
    url: "https://www.law.cornell.edu/ucc/4A/4A-202"
  - title: "ARC: What card issuers, lenders, wallets and Visa say about AI agents"
    url: "https://www.arcreport.ai/agent-payment-rules"
  - title: "Tech Times: PayPal excludes AI agent virtual card payments from Seller Protection"
    url: "https://www.techtimes.com/articles/331383/20261123/paypal-excludes-ai-agent-virtual-card-payments-seller-protection-before-black-friday.htm"
  - title: "FBI: Internet Crime Report 2025"
    url: "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf"
  - title: "FCC: Declaratory Ruling FCC 24-17 on AI-generated voices"
    url: "https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf"
  - title: "Armilla AI: AI liability insurance"
    url: "https://www.armilla.ai/ai-insurance"
  - title: "Montague Law: AI agent law, authority and liability"
    url: "https://montague.law/ai-agent-law/"
  - title: "Mayflower Specialty: Agentic AI liability explained"
    url: "https://mayflowerspecialty.com/guides/agentic-ai-liability"
---

AI agent liability now has a clear answer from the biggest US banks: it is yours. On 18 November, [TechCrunch reported](https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/) that Citi and PNC changed their terms so customers carry the loss when a third party AI agent misuses account access, even after a hack. JPMorgan and Bank of America took the same line in October. If your team lets agents pay, buy or book, read on.

```stats
[
  { "value": "4", "label": "large US banks (JPMorgan, Bank of America, Citi, PNC) now put AI agent losses on the customer, per TechCrunch" },
  { "value": "34.1%", "label": "of companies reporting an AI agent breach cited unauthorized autonomous actions (AvePoint, via CNBC)" },
  { "value": "8 Dec 2026", "label": "EU product liability rules start covering software and AI systems" }
]
```

## What did the banks actually change?

The banks say that if you hand an outside AI tool your login, everything it does counts as you. Citi, the third largest US commercial bank, has updated its Online User Agreement. A spokesperson said customers who grant account access "are responsible for activities conducted through those agents," including when the AI tool leaks credentials or gets hacked.

PNC changed its terms on 18 November, and Citizens emailed customers that they are "on the hook" for what their AI assistant does. Bank of America's October email, [also reported by TechCrunch](https://techcrunch.com/2026/10/27/bank-of-america-kindly-asks-that-you-dont-share-your-banking-password-with-your-ai-assistant/), told customers never to give credentials to "an AI-enabled tool or agent that offers to act on your behalf."

## Who is liable when an AI agent makes a mistake?

Usually the business that gave the agent its access and its instructions. Think of an agent like a new temp with a company card. If the temp overspends, the card issuer does not care which staffing agency sent them; it bills you, and you argue with the agency afterwards.

US consumer law points the same way. Regulation E caps a consumer's loss from an unauthorized transfer at $50 or $500, depending on how fast it is reported. But the [definition from the Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/rules-policy/regulations/1005/2/) of an unauthorized transfer excludes one made by a person "furnished the access device" by the consumer. Hand an agent your login and those caps may not protect you. Regulation E is written for consumer accounts, so for a company account your bank agreement is the document to read.

![Regulation E text defining an unauthorized electronic fund transfer, with the furnished access device exception highlighted](/blog-images/cfpb-regulation-e-unauthorized-transfer.png "From the regulation: CFPB | The exception in the CFPB's own text of Regulation E, section 1005.2(m). Highlight ours.")

Lawyers at Mayer Brown, in an advisory [summarized by PYMNTS](https://www.pymnts.com/news/artificial-intelligence/2026/when-ai-agents-break-rules-who-pays/), expect regulators to look first at the company that deployed the agent. In their example, a sales agent pushes New York shoppers toward scooters over the speed limit; the retailer faces the regulator and fights the vendor later.

### Can a company blame the AI itself?

No, and a tribunal has already said so. In Moffatt v. Air Canada in February 2024, a British Columbia tribunal held the airline liable for its chatbot's wrong advice on bereavement fares. It rejected the idea that the chatbot was a separate entity, finding that a customer should not have to tell a chatbot answer apart from a web page answer, as [Mayflower Specialty summarizes](https://mayflowerspecialty.com/guides/agentic-ai-liability).

California has written the same rule into law. According to [Montague Law](https://montague.law/ai-agent-law/), California Civil Code 1714.46, in force since 1 January 2026, says a defendant who developed, modified or used an AI "may not assert" that the AI "autonomously caused the harm."

| What went wrong | Who most likely carries it first | What decides the rest |
| --- | --- | --- |
| Third party agent with your bank login moves money | You, under Citi, JPMorgan, Bank of America and PNC terms | Your contract with the agent's maker, if any |
| Your customer service or sales agent misleads a customer | Your company, as the deployer | Liability caps and indemnities in your vendor contract |
| Agent makes an unapproved payment inside your systems | Your company | Whether you set limits and approvals, and can prove it |
| Defective AI product sold in the EU after 8 December 2026 | The manufacturer, under rules that now cover software and AI | The EU Product Liability Directive and national law |

## Who pays in seven situations readers ask about

Here is our reading of each case readers ask about, with its source. It is not legal advice.

### Who is liable when an AI agent makes an unauthorized purchase?

Often you. Regulation Z caps a US cardholder's loss from unauthorized use at $50, but the [rule](https://www.consumerfinance.gov/rules-policy/regulations/1026/12/) only counts use by someone without "actual, implied, or apparent authority" for it. An agent you set up with your card will usually look authorized. ARC read the terms of 23 US card issuers, lenders and wallets in November and found [10 treat an agent's actions as the customer's](https://www.arcreport.ai/agent-payment-rules). ARC quotes Navy Federal's November terms: a member who shares access is "deemed to expressly authorize that third party to transact."

A criminal hijacking the agent is a stronger dispute than your own agent choosing badly. Sellers carry risk too. From 23 November PayPal excludes some agent purchases paid by virtual card from Seller Protection, [Tech Times reported](https://www.techtimes.com/articles/331383/20261123/paypal-excludes-ai-agent-virtual-card-payments-seller-protection-before-black-friday.htm).

### Who is liable if an AI assistant quotes customers the wrong fees?

The lender or seller that deployed it. The CFPB's [report on chatbots in consumer finance](https://www.consumerfinance.gov/data-research/research-reports/chatbots-in-consumer-finance/chatbots-in-consumer-finance/) says chatbots "must comply with all applicable federal consumer financial laws," and firms "may be liable" when they do not. Air Canada lost the same argument in Moffatt. The same applies when it misstates a customer's contract. Feed the assistant from the fee schedule and contract terms your disclosures use, and keep every answer it gives.

### If an AI trading agent loses money, can you blame the exchange or the AI company?

Usually neither. The [OKX API agreement](https://www.okx.com/en-us/help/okx-api-agreement) says an AI agent you configure is "deemed your authorized delegate," and that you answer for its actions "as if you had taken those actions manually" yourself. It also tells users to set their own pre-trade limits. The AI company answers only under its own terms, which rarely promise results. In the UAE, read your platform's terms and its regulator's rules (for virtual assets in Dubai, VARA); we found no UAE rule that moves this loss elsewhere.

### What happens if a treasury AI agent sends the wrong payment?

The company usually carries it. For US wire transfers, [UCC 4A-202](https://www.law.cornell.edu/ucc/4A/4A-202) makes a payment order "effective as the order of the customer, whether or not authorized," when the bank followed a commercially reasonable security procedure the customer agreed to. An agent holding valid credentials passes that procedure. A second person approving payments above a set amount is the control that counts.

### What are the risks of using AI agents in accounts payable?

The main one is paying a fake invoice. Business email compromise, where a fraudster poses as a supplier and asks for payment to new bank details, cost US victims $3.05 billion across 24,768 complaints in 2025, according to the [FBI's Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf). That is about $123,000 per complaint, our division.

An agent that reads supplier email and pays invoices automates the exact step those scams target, and the loss stays with you. Never let an agent change bank details; confirm any change by calling a number you already hold.

### Who is accountable when a vendor's AI voice agent harms a customer?

Your firm, first, because customers hear your brand on the call. In February 2024 the US Federal Communications Commission ruled in [FCC 24-17](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf) that AI-generated voices count as "artificial" under the Telephone Consumer Protection Act. Outbound AI calls therefore need the called person's prior express consent and must identify the business responsible for the call. The vendor answers only as far as your contract says, so get an indemnity for its own failures and keep the call records yourself.

### Can you insure against AI agent mistakes?

Yes. Armilla, a Lloyd's coverholder, sells [standalone AI liability cover](https://www.armilla.ai/ai-insurance) that names agent failures, with limits up to $25 million. Underwriters ask what limits, approvals and logs you run, so set those first.

## What does the AI vendor answer for?

What it controls, and little else unless your contract says more. Veronica Glick, a partner at Mayer Brown, told [TechTarget](https://www.techtarget.com/news/ai-agents-execute-transactions-but-who-authorizes-them/874828/) that responsibility should follow control: vendors for the model, guardrails and tools, customers for their instructions, configuration and approvals.

Your instructions and settings are the evidence. When an agent overspends and your setup allowed it, the vendor will point at your setup.

The EU is moving faster. The European Commission says its [new Product Liability Directive](https://single-market-economy.ec.europa.eu/single-market/goods/free-movement-sectors/liability-defective-products_en) brings software, AI systems included, under product liability for anything put on sale after 8 December 2026. A manufacturer can be liable for defects that appear later through updates or machine learning. Any company selling an AI product into the EU now carries that exposure too. German readers: see our [German post on the new law](/de/blog/produkthaftung-ki-software).

## How do you limit AI agent liability before an agent touches money?

Draw a box around the agent and keep proof that the box held. That is close to how JPMorgan described its own test with Hyundai Card. Wee Kee Toh, who runs Kinexys Insights at JPMorgan, gave [CNBC](https://www.cnbc.com/2026/11/18/jpmorgan-hyundai-card-ai-agents-payments.html) an example. An agent authorized up to $5 million is automatically blocked from anything larger: "The agent will never be able to do anything out of the box."

The box also has to cover agents you did not know about. Saviynt's chief product officer told TechTarget about a global analytics firm that thought it had roughly 7,000 AI agents.

```chart
{ "title": "AI agents at one global analytics firm", "unit": "", "data": [ { "label": "Agents the firm estimated", "value": 7000 }, { "label": "Distinct agent versions Saviynt found", "value": 48000 } ], "highlight": 1, "note": "Figures from Saviynt's chief product officer, reported by TechTarget on 19 November 2026" }
```

Many of those agents had their own credentials, and audit trails often ended at a service token, not a person. That gap is where liability lands on you without a defense. Here is the order we would work in:

```steps
["List every agent that can spend, pay, order or book, including ones staff connected on their own", "Remove shared logins: give each agent its own account, never an employee's or the bank password", "Set hard limits per agent: amount, recipients, systems, and block anything outside them", "Require a person to approve payments that are large or cannot be reversed", "Keep one record linking who delegated the task, the limits, the approval and the transaction", "Agree with each vendor who can stop the agent, how fast you get logs, and who covers a failed safeguard"]
```

An agent you cannot answer for on each of those six points should not have payment access yet. Our [AI production readiness checklist](/resources/ai-production-readiness-checklist) covers the same ground more broadly.

## What should go in the vendor contract?

The terms that decide who pays after the deployer has paid. The Mayer Brown advisory lists the questions to settle before rollout, and we would put them in writing:

- Who keeps the product and market restrictions current, and who tests that prohibited transactions are blocked.
- Who can suspend the agent when a control fails, and how quickly.
- Which commitments need staff approval, and limits on whom the agent can contact.
- Who covers losses when an agreed safeguard fails, and whether a payment cap applies.
- Which records you get (instructions, configuration changes, approvals, transactions) and how fast.

Before launch, run a simulated incident with the vendor: can you stop the agent, rebuild what happened, and answer a regulator?

## What changes in the UK, UAE and EU?

The bank terms reported so far are all from US banks. UK and UAE companies should check their own online banking agreement for wording about sharing credentials, because that clause is what the US banks are now leaning on.

For EU sales, check that your vendor contracts pass the new Product Liability Directive risk back to whoever controls the defective part. Our post on [AI agent security risks](/blog/ai-agent-security-risks) covers the access controls that also cut this exposure.

## Where to start this week

Find out which agents can move money today, and whether any use a person's login. Then decide whether to tighten them or build your own with set limits.

Our guides to [building versus buying](/build-vs-buy), [prebuilt AI agents vs custom](/blog/prebuilt-ai-agents-vs-custom) and [AI agent cost vs employee](/blog/ai-agent-cost-vs-employee) cover that choice. Our [AI and automation team](/services/artificial-intelligence-and-automation) can help you put the limits and approvals in place before the first dispute does it for you.
