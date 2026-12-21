---
title: "AI chatbot cost for business in 2026: pricing for 4 options"
description: "AI chatbot cost for business, modeled from Intercom, Zendesk and Salesforce price lists and a custom build: $300 to $40,000 a month by volume."
date: 2026-11-29
updated: 2026-12-21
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

These are list prices, and large buyers pay less. Where a figure is our own arithmetic rather than a vendor's, the text says so and shows the working, so you can swap in your own volumes.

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

Take the mid-size company on Intercom. Five Advanced seats at $85 come to $425, and 2,500 resolved chats at $0.99 add $2,475, which makes $2,900. The same company on Zendesk pays $575 for five Suite Professional agents, gets 50 resolutions included, and pays $1.50 for each of the other 2,450: $4,250 in all.

Salesforce is harder to compare, because Service Cloud seats are quoted separately. We counted the AI fee alone, at $2 for every chat on one meter and three actions per chat on the other. Three is our guess for an order status question.

The custom build starts from $75,000, the middle of the $30,000 to $120,000 that Tidio's [November 2026 price survey](https://www.tidio.com/blog/chatbot-pricing/) gives for "an AI chatbot that answers from your own content". Spread over 36 months that is $2,083. Maintenance at 15% a year, the low end of Tidio's range, is another $938. Five helpdesk seats at $19 and the model fees make up the rest.

For model fees we assumed a chat has six AI replies, each reading 4,000 tokens (instructions, retrieved help articles and the chat so far) and writing 300. On GPT-6.2 Sol that is 24,000 input tokens at $2 per million ($0.048) and 1,800 output tokens at $10 per million ($0.018), so about $0.066 a chat. The custom bot pays that on every chat, resolved or not. Hosting, monitoring and logging are left out, so the custom figures are a floor.

## What does an AI chatbot cost a month?

The mid-size company first, because that is where the options are closest together. Salesforce appears twice: the two bars are the same product on two different meters.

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

Read the Intercom row and the custom row together. Intercom grows almost in step with chats, from $665 to $11,175. The custom bot goes from $3,125 to $4,626 for twenty times the work, since tokens cost cents and nearly everything else was paid upfront. At 1,000 chats that makes it a poor buy, at $6.25 for each chat it closes. At 20,000 it is $0.46.

Salesforce is the odd one out. Short chats cost almost seven times more on the conversation meter than on Flex Credits, so agree the meter before you compare Salesforce with anybody else.

## What happens if the bot resolves fewer chats?

This is the part the price pages leave out: on a per-resolution plan, a better bot costs you more. We ran the mid-size company again at three resolution rates and changed nothing else.

| Option, 5,000 chats a month | 30% resolved | 50% resolved | 70% resolved |
| --- | --- | --- | --- |
| Intercom Fin (Advanced) | $1,910 | $2,900 | $3,890 |
| Zendesk Suite Professional, committed | $2,750 | $4,250 | $5,750 |
| Custom build on GPT-6.2 Sol | $3,446 | $3,446 | $3,446 |
| Salesforce Conversations (AI fee only) | $10,000 | $10,000 | $10,000 |

Our calculation, same inputs as above.

With a weak bot the vendor shares the disappointment, because you pay less when it closes less. Your own build costs the same whether it works or not. Set the bills equal and the build only beats Intercom once the bot closes about 61% of chats, and Zendesk once it closes about 39%. If nobody can tell you which side of those lines you will land on, rent for a quarter and find out.

## When is building your own chatbot cheaper?

Later than most build quotes suggest. Holding the bot at 50%, the custom build passes Zendesk before 5,000 chats a month and Intercom some way after it. Under 2,000 chats there is no contest: the build costs more than $3,000 a month before it answers anyone.

Tidio worked out its own break-even on a $90,000 build and landed at "roughly 2,600 to 10,000 AI conversations a month", and our figures fall inside that. Both sums assume the custom bot closes as many chats as the vendor's. Suppose yours manages 35% where Fin manages 50%. The missing 15% goes back to your staff, and the saving can go with it.

The vendors sell a resolution rate tuned across thousands of customers. A build is a bet that you can match it on your data. Our post on [prebuilt AI agents versus a custom build](/blog/prebuilt-ai-agents-vs-custom) goes through the non-cost reasons, such as owning the data and the actions the bot can take, and the [build vs buy guide](/build-vs-buy) covers the decision more widely.

## How does the price compare with staff time?

Each vendor fee buys back a couple of minutes of staff time. The Bureau of Labor Statistics (BLS) puts the [median pay of a US customer service representative](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) at $21.53 an hour (May 2025). Wages are 70% of total employer cost across private industry, according to the [BLS employer cost survey for June 2026](https://www.bls.gov/news.release/ecec.nr0.htm).

Applying that 70% to the representative's wage (our assumption, since the survey does not break out this job) gives a loaded cost of about $30.76 an hour, or $0.51 a minute. At that rate, Intercom's $0.99 pays for itself if the bot saves just under two minutes of staff time. Zendesk needs about 2.9 minutes on a committed plan and 3.9 on pay as you go. Salesforce's $2 also works out at about 3.9 minutes, with a catch: you pay it on the chats the bot fails to resolve too.

So time your team on the chats a bot would take, such as order status or password resets. If each one takes more than about four minutes, every per-resolution price above beats staff time. If they are done in under two, buy the bot for speed and out-of-hours cover, or do not buy it.

To turn that into a payback period, use our [ROI and payback calculator](/resources/roi-payback-calculator), and see [how to measure AI ROI](/blog/how-to-measure-ai-roi) for why time saved is not money saved until the hours go somewhere useful.

![Our ROI calculator with a $75,000 custom chatbot saving 167 staff hours a month, showing payback in 19.9 months](/blog-images/custom-chatbot-payback-example.png "Worked example in our calculator | The $75,000 custom build at 5,000 chats a month, half resolved, if each one would have taken staff four minutes. Running cost is our model's maintenance, model fees and helpdesk seats.")

## What changes in the UK, the EU and the UAE

Salesforce publishes local prices: £1.60 or €2 per conversation and £400 or €500 per 100,000 Flex Credits. So a UK buyer on the conversation meter pays £1.60 where a US buyer pays $2, and the shape of the model above does not change. Check Intercom and Zendesk's regional pages for local seat prices before you compare.

In the EU, Article 50 of the AI Act says people must be told they are talking to an AI system unless it is obvious, and the [text of Article 50 published at artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/) lists this as applying from 2 August 2026. A custom build has to include that disclosure itself. In the UK and the UAE the cost decision is the same; ask each vendor which data regions it stores transcripts in.

## Before you book a vendor demo

```steps
["Count three months of chats and mark the repeat questions a bot could close alone", "Time how long staff spend on those", "Price two vendors on their own billing unit with your numbers", "Pilot for 60 days with a spending cap, and measure the resolution rate yourself", "Only then ask for a build quote, and only if volume is above about 5,000 chats or the data cannot leave your systems"]
```

In the demo, get the billing unit in writing first: what counts as a resolution, where you can see each one, and how you dispute it. Then ask for the rate customers in your industry reached in their first 90 days, and for one of them to call.

Two contract points are easy to miss. One is a hard monthly cap, including what the bot does when it hits it. The other is your price if the vendor changes the language model underneath.

Ask where transcripts are stored, who can read them and how fast you would hear about a breach. The [1Password breach disclosed on 25 November](/blog/1password-breach) and the [Fireworks AI incident](/blog/fireworks-ai-breach-ai-vendor-security) show why that belongs in the contract and not in a sales call.

Walk away from a quote that shows only seats, from a resolution rate promised before anyone has seen your data, and from a contract with no way to export your help content and chat history.

For the wider budget, including the integration work these price lists leave out, read [what AI integration costs](/insights/what-ai-integration-costs) or try the [AI integration cost calculator](/resources/ai-integration-cost-calculator). Online retailers, where order and delivery questions fill the chat queue, can also see our [ecommerce sector page](/sectors/ecommerce).

## The one number to find before you compare vendors

Export last quarter's chats and tag a few hundred by hand. You are looking for the share a bot could close alone, and the minutes your staff spend on those chats today. With both, the grid above turns into your own budget in an afternoon.

Below 2,000 chats a month, most teams can stop there and rent. When a build does win, the bot, the help content and the helpdesk link need one owner, which is how our [AI and automation team](/services/artificial-intelligence-and-automation) takes it on. If the choice is still open, [Prism](/products) settles it before money is committed.
