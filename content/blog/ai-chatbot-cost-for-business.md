---
title: "AI chatbot cost for business in 2026: pricing for 4 options"
description: "AI chatbot cost for business, modeled from Intercom, Zendesk and Salesforce price lists and a custom build: $300 to $40,000 a month by volume."
date: 2026-11-29
updated: 2026-12-20
author: Dhiraj T H
keyword: ai chatbot cost for business
tags: [Cost, AI chatbots, Build vs buy]
cover: { motif: bars, palette: sky }
answer: "For a US business handling 5,000 chats a month with half resolved by AI, our model from public price lists puts the monthly cost at about $2,900 on Intercom Fin, $4,250 on Zendesk, $1,500 to $10,000 on Salesforce Agentforce depending on the meter, and about $3,450 for a $75,000 custom build spread over three years. Below about 2,000 chats a month, buying is almost always cheaper."
faq:
  - q: "How much does it cost to use an AI chatbot for a website?"
    a: "Entry plans with AI run from about $19 to $115 per agent seat a month, plus a fee each time the AI resolves a chat: $0.99 at Intercom, $1.50 to $2.00 at Zendesk once the included allowance runs out. A small site with 1,000 chats a month and two staff comes to about $665 to $950 a month in our model."
  - q: "How much does it cost to use AI for a business?"
    a: "It depends on whether you rent or build. Renting a support chatbot is a monthly bill that grows with volume. Building one costs $30,000 to $120,000 upfront for a bot that answers from your own content, according to Tidio's November 2026 survey of prices, plus 15% to 20% of that a year to maintain."
  - q: "Is it cheaper to build your own AI chatbot?"
    a: "Only at high volume. In our model a $75,000 build costs about $3,450 a month at 5,000 chats and $4,600 at 20,000, while Intercom Fin rises from $2,900 to $11,175. The build wins somewhere above 5,000 chats a month, as long as the bot resolves as many chats as the vendor's would."
  - q: "What counts as a resolution or outcome?"
    a: "Each vendor defines it differently. Intercom charges $0.99 only when Fin resolves the chat and the customer does not ask for a human. Zendesk bills verified resolutions checked by a language model after the conversation ends. Salesforce's $2 conversation meter bills every conversation the agent handles, resolved or not."
sources:
  - title: "Intercom: Pricing (Fin AI Agent $0.99 per outcome)"
    url: "https://www.intercom.com/pricing"
  - title: "Zendesk: Pricing and automated resolutions"
    url: "https://www.zendesk.com/pricing/"
  - title: "Zendesk help: About automated resolution tiers"
    url: "https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers"
  - title: "Salesforce: Agentforce pricing"
    url: "https://www.salesforce.com/agentforce/pricing/"
  - title: "OpenAI: Introducing GPT-6.2 Astra and Sol"
    url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
  - title: "Tidio: Chatbot pricing in 2026 (updated 19 November 2026)"
    url: "https://www.tidio.com/blog/chatbot-pricing/"
  - title: "US Bureau of Labor Statistics: Customer service representatives"
    url: "https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm"
  - title: "US Bureau of Labor Statistics: Employer costs for employee compensation, June 2026"
    url: "https://www.bls.gov/news.release/ecec.nr0.htm"
---

AI chatbot cost for business depends less on the headline price than on the unit you are billed by: seats, resolutions or conversations. We took the public price lists from Intercom, Zendesk and Salesforce, added a custom build priced on OpenAI's token rates, and ran all four through the same three companies. At 5,000 chats a month the gap between the cheapest and dearest option is more than six times.

Every number below is a list price from a page we opened or our own arithmetic on those prices, labeled as ours. List prices are a ceiling: large buyers negotiate, and none of this replaces a quote.

## What the vendors actually charge

The options bill in different ways, which is why price pages are hard to compare. This is what each publishes for US buyers, checked on 29 November 2026.

| Option | Seat price (annual billing) | AI fee | What triggers the AI fee |
| --- | --- | --- | --- |
| Intercom with Fin | $19 to $132 per seat a month (Advanced is $85) | $0.99 per outcome | Fin resolves the chat and the customer does not ask for a human; charged at most once per conversation |
| Zendesk Suite | $55 to $115 per agent a month (Professional is $115) | $1.50 committed, $2.00 pay as you go | A verified resolution, after 5 or 10 included per agent a month |
| Salesforce Agentforce, Conversations meter | Service Cloud seats priced separately | $2 per conversation | Every conversation the agent handles |
| Salesforce Agentforce, Flex Credits | Service Cloud seats priced separately | $500 per 100,000 credits, 20 credits per action ($0.10) | Each action, such as answering a question or updating a record |
| Custom build on GPT-6.2 Sol | Your existing helpdesk | $2 per million input tokens, $10 per million output | Every message, resolved or not |

Sources: [Intercom pricing](https://www.intercom.com/pricing), [Zendesk pricing](https://www.zendesk.com/pricing/), [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/) and [OpenAI's GPT-6.2 announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/).

Two details change the bill more than the headline numbers. Intercom charges nothing if Fin cannot answer or the customer asks for a person. Zendesk moved to [resolution tiers on 18 May 2026](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers): only "verified" resolutions, checked by a language model after the conversation ends, draw down your allowance, and new accounts during the transition negotiate their tier prices with sales. The $1.50 and $2.00 figures are what the pricing page still lists.

For Salesforce, [Pluno](https://pluno.ai/blog/salesforce-agentforce-pricing) (a vendor that sells into Salesforce, and says so) reads the conversation meter as billing every conversation, resolved or not. That matches Salesforce's [own description](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&language=en_US&type=5) of a "conversation window" that opens when the customer sends a message. You also cannot run both meters in one org.

## How we built the model

We priced three US companies with the same shape: half of all chats resolved by the AI, the other half handled by staff in the helpdesk. Fifty percent is our assumption, a round middle figure. Your own rate could be lower in the first months.

```stats
[ { "value": "1,000", "label": "Chats a month, 2 support staff (small)" }, { "value": "5,000", "label": "Chats a month, 5 support staff (mid-size)" }, { "value": "20,000", "label": "Chats a month, 15 support staff (large)" }, { "value": "50%", "label": "Share resolved by the AI in every case (our assumption)" } ]
```

The inputs for each option:

- Intercom: Advanced seats at $85, plus $0.99 for each AI resolution.
- Zendesk: Suite Professional at $115 per agent, which includes 10 resolutions per agent a month, then $1.50 each on a committed plan.
- Salesforce: the AI fee only, since Service Cloud seats are quoted separately. Conversations at $2 for every chat; Flex Credits at three actions per chat, which is our assumption.
- Custom build: $75,000 upfront, the middle of the $30,000 to $120,000 range Tidio's [November 2026 price survey](https://www.tidio.com/blog/chatbot-pricing/) gives for "an AI chatbot that answers from your own content". We spread it over 36 months ($2,083 a month), add 15% a year for maintenance ($938 a month, the low end of Tidio's 15% to 20%), plus model fees and $19 helpdesk seats for the staff.

For model fees we assumed a chat has six AI replies, each reading 4,000 tokens (instructions, retrieved help articles and the chat so far) and writing 300. On GPT-6.2 Sol that is 24,000 input tokens at $2 per million ($0.048) and 1,800 output tokens at $10 per million ($0.018), so about $0.066 a chat. The custom bot pays that on every chat, resolved or not. Hosting, monitoring and logging are left out, so the custom figures are a floor.

## What does an AI chatbot cost a month?

At 5,000 chats a month, our model puts Intercom at about $2,900, Zendesk at $4,250, a custom build at $3,450 and Salesforce at $1,500 or $10,000 depending on the meter. The chart shows the mid-size company.

```chart
{ "title": "Monthly cost at 5,000 chats, half resolved by AI", "unit": "$", "data": [ { "label": "Salesforce, Flex Credits (AI fee only)", "value": 1500 }, { "label": "Intercom Fin, 5 Advanced seats", "value": 2900 }, { "label": "Custom build, $75,000 over 3 years", "value": 3446 }, { "label": "Zendesk Suite Professional, 5 agents", "value": 4250 }, { "label": "Salesforce, Conversations (AI fee only)", "value": 10000 } ], "highlight": 1, "note": "Our calculation from the vendors' published US list prices, 29 November 2026" }
```

The full grid, all in dollars a month:

| Option | 1,000 chats, 2 staff | 5,000 chats, 5 staff | 20,000 chats, 15 staff |
| --- | --- | --- | --- |
| Intercom Fin (Advanced) | $665 | $2,900 | $11,175 |
| Zendesk Suite Professional, committed | $950 | $4,250 | $16,500 |
| Zendesk Suite Professional, pay as you go | $1,190 | $5,475 | $21,425 |
| Salesforce Conversations (AI fee only) | $2,000 | $10,000 | $40,000 |
| Salesforce Flex Credits, 3 actions a chat (AI fee only) | $300 | $1,500 | $6,000 |
| Custom build on GPT-6.2 Sol | $3,125 | $3,446 | $4,626 |

Our calculation. Zendesk's included resolutions (10 per agent a month on Professional) are taken off before the per-resolution fee.

The grid shows three patterns. Intercom and Zendesk stay at a dollar or more per resolution at every size: Intercom works out at $1.33 per AI resolution for the small company and $1.12 for the large one.

The custom build barely moves with volume, because tokens cost cents and the build is a fixed cost: $6.25 per resolution at 1,000 chats, $0.46 at 20,000. And the two Salesforce meters differ by a factor of almost seven for short chats, so picking the meter is a bigger decision than picking the vendor.

## When is building your own chatbot cheaper?

In our model a custom build overtakes Intercom somewhere above 5,000 chats a month, and Zendesk somewhere below it. Under 2,000 chats a month, renting wins easily, because the build costs more than $3,000 a month before it answers a single question.

Tidio's own break-even, on a $90,000 build, lands at "roughly 2,600 to 10,000 AI conversations a month". Our numbers sit inside that range. Both models rest on one condition that is easy to miss: the custom bot has to resolve as many chats as the vendor's bot. If your build resolves 35% where Fin resolves 50%, the extra 15% goes to staff, and the saving can vanish.

The vendors sell a resolution rate tuned across thousands of customers. A build is a bet that you can match it on your data. Our post on [prebuilt AI agents versus a custom build](/blog/prebuilt-ai-agents-vs-custom) goes through the non-cost reasons, such as owning the data and the actions the bot can take, and the [build vs buy guide](/build-vs-buy) covers the decision more widely.

## How does the price compare with staff time?

Each vendor fee buys back a couple of minutes of staff time. The Bureau of Labor Statistics (BLS) puts the [median pay of a US customer service representative](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) at $21.53 an hour (May 2025). Wages are 70% of total employer cost across private industry, according to the [BLS employer cost survey for June 2026](https://www.bls.gov/news.release/ecec.nr0.htm).

Applying that 70% to the representative's wage (our assumption, since the survey does not break out this job) gives a loaded cost of about $30.76 an hour, or $0.51 a minute. At that rate, Intercom's $0.99 pays for itself if the bot saves just under two minutes of staff time. Zendesk needs about 2.9 minutes on a committed plan and 3.9 on pay as you go. Salesforce's $2 also works out at about 3.9 minutes, with a catch: you pay it on the chats the bot fails to resolve too.

Our decision rule: time your team on the chats the bot would handle, such as order status or password resets. Above about four minutes each, every per-resolution price above beats staff time. Under two minutes, the case rests on speed and out-of-hours cover, not cost.

To turn that into a payback period, use our [ROI and payback calculator](/resources/roi-payback-calculator), and see [how to measure AI ROI](/blog/how-to-measure-ai-roi) for why time saved is not money saved until the hours go somewhere useful.

![Our ROI calculator with a $75,000 custom chatbot saving 167 staff hours a month, showing payback in 19.9 months](/blog-images/custom-chatbot-payback-example.png "Worked example in our calculator | The $75,000 custom build at 5,000 chats a month, half resolved, if each one would have taken staff four minutes. Running cost is our model's maintenance, model fees and helpdesk seats.")

## What changes in the UK, the EU and the UAE

Salesforce publishes local prices: £1.60 or €2 per conversation and £400 or €500 per 100,000 Flex Credits. So a UK buyer on the conversation meter pays £1.60 where a US buyer pays $2, and the shape of the model above does not change. Check Intercom and Zendesk's regional pages for local seat prices before you compare.

In the EU, Article 50 of the AI Act says people must be told they are talking to an AI system unless it is obvious, and the [text of Article 50 published at artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/) lists this as applying from 2 August 2026. A custom build has to include that disclosure itself. In the UK and the UAE the cost decision is the same; ask each vendor which data regions it stores transcripts in.

## What should you do differently?

Model your own chat volume before any vendor demo. Pull three months of chats, sort them by topic, and count how many a bot could close alone. That number decides most of this.

```steps
["Count your monthly chats and how many are repeat questions a bot could close", "Time how long staff take on those chats, then compare with the per-resolution prices above", "Price two vendors on their exact billing unit, using your numbers, not their calculator defaults", "Run a 60 day pilot with a spending cap and measure the resolution rate on your own data", "Consider a custom build only if volume is above about 5,000 chats a month or the data cannot leave your systems"]
```

Questions to ask any vendor before you sign:

1. What exactly counts as a billable resolution or conversation, and how do I see and dispute each one?
2. What resolution rate do customers in my industry reach in the first 90 days, and can I speak to one?
3. Can I set a hard monthly spending cap, and what does the bot do when it is reached?
4. Which language model runs underneath, and what happens to my price when you change it?
5. Where are transcripts stored, who can read them, and what is your breach notice period? (The [1Password breach disclosed on 25 November](/blog/1password-breach) and the [Fireworks AI incident](/blog/fireworks-ai-breach-ai-vendor-security) are good reasons to ask.)

Red flags: a quote that only shows seats, a resolution rate promised before the vendor has seen your data, and no way to export your knowledge base and chat history if you leave.

For the wider budget, including the integration work these price lists leave out, read [what AI integration costs](/insights/what-ai-integration-costs) or try the [AI integration cost calculator](/resources/ai-integration-cost-calculator). Online retailers, where order and delivery questions fill the chat queue, can also see our [ecommerce sector page](/sectors/ecommerce).

## The one number to find before you compare vendors

Export last quarter's chats and tag a few hundred by hand. You are looking for the share a bot could close alone, and the minutes your staff spend on those chats today. With both, the grid above turns into your own budget in an afternoon.

Most teams below 2,000 chats a month can stop there and rent. Above that, test the resolution rate in a pilot before you price a build, because the whole case for building rests on it. When a build does win, the bot, the help content and the helpdesk link need one owner, which is how our [AI and automation team](/services/artificial-intelligence-and-automation) takes it on. If the choice is still open, [Prism](/products) settles it before money is committed.
