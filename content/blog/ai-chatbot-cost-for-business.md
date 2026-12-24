---
title: "AI chatbot cost and pricing in 2026: 4 business options"
description: "AI chatbot cost for business in 2026, modeled from Intercom, Zendesk and Salesforce pricing and a custom build: $300 to $40,000 a month by chat volume."
date: 2026-11-29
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
  - q: "What does an AI chatbot cost to maintain?"
    a: "On a bought chatbot, upkeep is mostly inside the monthly fees. For a custom build, our model takes $75,000 and maintenance at 15% a year, the bottom of Tidio's range: $11,250 a year, or about $938 a month. Model fees add roughly $0.066 a chat, about $330 a month at 5,000 chats. Hosting, monitoring and logging come on top."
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

Ask three vendors for the AI chatbot cost for a business handling 5,000 chats a month, and the quotes can land anywhere from $1,500 to $10,000. The gap is not about quality. It comes from the unit each one bills by: Intercom charges per resolved chat, Zendesk per verified resolution above an allowance, and Salesforce either per conversation or per action. A custom build bills per token and has a large fixed cost on top.

We copied the US list prices from all three on 29 November 2026, priced a custom build from OpenAI's published token rates, and ran the four options through the same three companies. Every number below that is our arithmetic rather than a vendor's comes with its working, so you can redo it with your own volumes. Large buyers negotiate, so treat these as the ceiling.

## One chat, priced four ways

Start small. A customer types "where is my order?" and the bot answers it without a person stepping in. Here is what that single chat costs on each option, and what it costs if the bot fails and hands over to staff instead.

| Option | Bot resolves the chat | Bot fails, a person takes over |
| --- | --- | --- |
| Intercom Fin | $0.99 | $0 |
| Zendesk, committed plan | $1.50 (after the monthly allowance) | $0 |
| Zendesk, pay as you go | $2.00 (after the monthly allowance) | $0 |
| Salesforce, Conversations meter | $2.00 | $2.00 |
| Salesforce, Flex Credits at 3 actions | $0.30 | $0.30 |
| Custom build on GPT-6.2 Sol | about $0.066 in model fees | about $0.066 in model fees |

The right-hand column is where the options split. Intercom and Zendesk only bill when the bot succeeds. Salesforce and your own build bill for the attempt. Three actions per chat is our guess for an order lookup (read the question, fetch the order, reply), and the custom figure is explained in the model section below.

## What chatbot software pricing looks like in 2026

The full price lists, as each vendor showed them to a US buyer on 29 November 2026:

| Option | Seat price (annual billing) | AI fee | What triggers the AI fee |
| --- | --- | --- | --- |
| Intercom with Fin | $19 to $132 per seat a month (Advanced is $85) | $0.99 per outcome | Fin resolves the chat and the customer does not ask for a human; charged at most once per conversation |
| Zendesk Suite | $55 to $115 per agent a month (Professional is $115) | $1.50 committed, $2.00 pay as you go | A verified resolution, after 5 or 10 included per agent a month |
| Salesforce Agentforce, Conversations meter | Service Cloud seats priced separately | $2 per conversation | Every conversation the agent handles |
| Salesforce Agentforce, Flex Credits | Service Cloud seats priced separately | $500 per 100,000 credits, 20 credits per action ($0.10) | Each action, such as answering a question or updating a record |
| Custom build on GPT-6.2 Sol | Your existing helpdesk | $2 per million input tokens, $10 per million output | Every message, resolved or not |

Sources: [Intercom pricing](https://www.intercom.com/pricing), [Zendesk pricing](https://www.zendesk.com/pricing/), [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/) and [OpenAI's GPT-6.2 announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/).

Zendesk's fine print deserves a second look. Since [18 May 2026](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers) the company counts only "verified" resolutions, which a language model checks after the conversation closes, and accounts opened during the switch agree tier prices with sales. So the $1.50 and $2.00 on the pricing page may not be what you are offered.

On Salesforce, the conversation meter opens a billable "conversation window" as soon as the customer sends a message, according to its [own help page](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&language=en_US&type=5). [Pluno](https://pluno.ai/blog/salesforce-agentforce-pricing), which sells software into Salesforce and discloses that, reads it the same way: resolved or not, you pay. One org cannot run both meters at once.

## How we built the model

Three US companies, identical except for size. In every case the bot closes half the chats and staff in the helpdesk handle the rest. Half is our assumption, picked as a round middle; a new bot often starts lower.

```stats
[ { "value": "1,000", "label": "Chats a month, 2 support staff (small)" }, { "value": "5,000", "label": "Chats a month, 5 support staff (mid-size)" }, { "value": "20,000", "label": "Chats a month, 15 support staff (large)" }, { "value": "50%", "label": "Share resolved by the AI in every case (our assumption)" } ]
```

Intercom, mid-size: 5 Advanced seats × $85 = $425. Then 2,500 resolved chats × $0.99 = $2,475. Total $2,900.

Zendesk, mid-size: 5 Suite Professional agents × $115 = $575. The plan includes 10 resolutions per agent, so 50 are free and the other 2,450 cost $1.50 each, or $3,675. Total $4,250.

Salesforce quotes Service Cloud seats separately, so its rows show the AI fee alone: $2 per chat on one meter, 3 actions at $0.10 on the other.

For the custom build we needed a price. Tidio's [November 2026 survey](https://www.tidio.com/blog/chatbot-pricing/) puts "an AI chatbot that answers from your own content" at $30,000 to $120,000, and we took $75,000 from the middle. Over 36 months that is $2,083 a month. Maintenance at 15% a year, the bottom of Tidio's range, adds $938. Five basic helpdesk seats at $19 add $95.

Model fees come last, and they are the smallest line. We assumed six bot replies per chat. Each reply reads about 4,000 tokens (its instructions, the help articles it retrieved and the conversation so far) and writes about 300. Per chat that is 24,000 input tokens at $2 per million, or $0.048, and 1,800 output tokens at $10 per million, or $0.018: roughly $0.066. At 5,000 chats, $330. We left out hosting, monitoring and logging, which makes the custom figures a floor rather than an estimate.

## What does an AI chatbot cost a month?

At 5,000 chats the options sit closest together, so that is the chart. Salesforce shows up twice because it is one product with two meters.

```chart
{ "title": "Monthly cost at 5,000 chats, half resolved by AI", "unit": "$", "data": [ { "label": "Salesforce, Flex Credits (AI fee only)", "value": 1500 }, { "label": "Intercom Fin, 5 Advanced seats", "value": 2900 }, { "label": "Custom build, $75,000 over 3 years", "value": 3446 }, { "label": "Zendesk Suite Professional, 5 agents", "value": 4250 }, { "label": "Salesforce, Conversations (AI fee only)", "value": 10000 } ], "highlight": 1, "note": "Our calculation from the vendors' published US list prices, 29 November 2026" }
```

And all three sizes, dollars a month:

| Option | 1,000 chats, 2 staff | 5,000 chats, 5 staff | 20,000 chats, 15 staff |
| --- | --- | --- | --- |
| Intercom Fin (Advanced) | $665 | $2,900 | $11,175 |
| Zendesk Suite Professional, committed | $950 | $4,250 | $16,500 |
| Zendesk Suite Professional, pay as you go | $1,190 | $5,475 | $21,425 |
| Salesforce Conversations (AI fee only) | $2,000 | $10,000 | $40,000 |
| Salesforce Flex Credits, 3 actions a chat (AI fee only) | $300 | $1,500 | $6,000 |
| Custom build on GPT-6.2 Sol | $3,125 | $3,446 | $4,626 |

Zendesk's 10 free resolutions per agent come off before the fee in each Zendesk cell.

Compare the first and last rows. Intercom climbs with volume, from $665 to $11,175, because nearly all of its bill is the per-resolution fee. The custom bot moves from $3,125 to $4,626 while handling twenty times as many chats, since the build was paid for upfront and tokens cost cents. Divide by chats closed and the custom bot costs $6.25 per resolution at the small company and $0.46 at the large one.

The two Salesforce rows are the widest spread in the table, almost seven to one for the same short chats. Pin down which meter you would be on before putting Salesforce next to anyone else.

## What happens if the bot resolves fewer chats?

Price pages skip this: on a per-resolution plan, the better your bot gets, the more you pay. Same mid-size company, three resolution rates, nothing else changed.

| Option, 5,000 chats a month | 30% resolved | 50% resolved | 70% resolved |
| --- | --- | --- | --- |
| Intercom Fin (Advanced) | $1,910 | $2,900 | $3,890 |
| Zendesk Suite Professional, committed | $2,750 | $4,250 | $5,750 |
| Custom build on GPT-6.2 Sol | $3,446 | $3,446 | $3,446 |
| Salesforce Conversations (AI fee only) | $10,000 | $10,000 | $10,000 |

A weak rented bot is cheap, because you are not paying for chats it fails to close. A weak custom bot costs exactly as much as a good one. Solve for the point where the bills match and the build overtakes Intercom only at about 61% resolved ($425 + 5,000 × r × $0.99 = $3,446), and Zendesk at about 39%. Nobody can promise which side of those lines you will be on before the bot has seen your data, which is the case for renting for one quarter first.

## When is building your own chatbot cheaper?

Later than build quotes tend to imply. At a steady 50%, the custom build passes Zendesk just before 5,000 chats a month and Intercom a good way after. Below 2,000 chats it loses to everything, since it costs over $3,000 a month before answering a single customer.

Tidio ran its own numbers on a $90,000 build and put the break-even at "roughly 2,600 to 10,000 AI conversations a month". Our result sits inside that range. Both assume your bot closes as many chats as the vendor's, and that is the weak point. If Fin closes 50% and yours closes 35%, those 750 extra chats a month go back to staff, and the saving goes with them.

What a vendor sells is a resolution rate tuned across thousands of customers. Building is a bet that you can match it on your own data. Our comparison of [prebuilt AI agents and a custom build](/blog/prebuilt-ai-agents-vs-custom) covers the reasons that are not about cost, such as owning the data and controlling what actions the bot may take, and the [build vs buy guide](/build-vs-buy) covers the decision in general.

## How does the price compare with staff time?

Think of each vendor fee as buying back a few minutes of a person's time. The Bureau of Labor Statistics (BLS) gives the [median pay of a US customer service representative](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) as $21.53 an hour in May 2025. Across private industry, wages make up 70% of what an employer spends per worker, per the [BLS employer cost survey for June 2026](https://www.bls.gov/news.release/ecec.nr0.htm).

The survey does not break this job out, so we applied the 70% ourselves: $21.53 ÷ 0.70 = about $30.76 an hour loaded, or $0.51 a minute. From there:

- Intercom's $0.99 pays off if the bot saves just under 2 minutes of staff time.
- Zendesk's $1.50 needs about 2.9 minutes; its $2.00 pay-as-you-go rate needs 3.9.
- Salesforce's $2 also needs 3.9 minutes, and you pay it on chats the bot does not resolve as well.

The test that follows is simple. Put a stopwatch on your team for the chats a bot would take, such as order status and password resets. Over about four minutes each, every per-resolution price here beats staff time. Under two, the bot is worth buying only for speed and night cover, if at all.

Our [ROI and payback calculator](/resources/roi-payback-calculator) turns those minutes into a payback period, and [how to measure AI ROI](/blog/how-to-measure-ai-roi) explains why saved hours are not saved money until they go to other work.

![Our ROI calculator with a $75,000 custom chatbot saving 167 staff hours a month, showing payback in 19.9 months](/blog-images/custom-chatbot-payback-example.png "Worked example in our calculator | The $75,000 custom build at 5,000 chats a month, half resolved, if each one would have taken staff four minutes. Running cost is our model's maintenance, model fees and helpdesk seats.")

## What changes in the UK, the EU and the UAE

Salesforce lists local prices: £1.60 or €2 per conversation, and £400 or €500 per 100,000 Flex Credits. A UK buyer on the conversation meter therefore pays £1.60 where a US buyer pays $2, and the model keeps its shape. Intercom and Zendesk seat prices vary by region, so pull them from the local pricing page before comparing.

EU buyers have one extra build requirement. Article 50 of the AI Act requires telling people they are talking to an AI system unless that is obvious, and the [published text of Article 50](https://artificialintelligenceact.eu/article/50/) gives 2 August 2026 as the date it applies. Vendors build that notice in; a custom bot has to include it itself. For the UK and the UAE the cost logic is unchanged, but ask each vendor which data region holds your transcripts.

## Before you book a vendor demo

```steps
["Count three months of chats and mark the repeat questions a bot could close alone", "Time how long staff spend on those", "Price two vendors on their own billing unit with your numbers", "Pilot for 60 days with a spending cap, and measure the resolution rate yourself", "Only then ask for a build quote, and only if volume is above about 5,000 chats or the data cannot leave your systems"]
```

Questions to put to the vendor in the demo, in this order:

1. What exactly counts as a resolution, where can I see each one, and how do I dispute one?
2. What resolution rate did customers in my industry reach in their first 90 days, and can one of them call me?
3. Is there a hard monthly spending cap, and what does the bot do when it reaches it?
4. What happens to my price if you change the language model underneath?
5. Where are transcripts stored, who can read them, and how fast would you tell me about a breach?

The last one is not theoretical. The [1Password breach disclosed on 25 November](/blog/1password-breach) and the [Fireworks AI incident](/blog/fireworks-ai-breach-ai-vendor-security) are two recent reasons to get breach terms written into the contract.

Three quotes to walk away from: one that lists only seats, one that promises a resolution rate before anyone has looked at your data, and one with no way to export your help content and chat history.

The integration work that these price lists leave out is covered in [what AI integration costs](/insights/what-ai-integration-costs) and the [AI integration cost calculator](/resources/ai-integration-cost-calculator). Online retailers, whose chat queues are mostly order and delivery questions, may find our [ecommerce sector page](/sectors/ecommerce) useful too.

## The one number to find before you compare vendors

Export last quarter's chats and tag a few hundred by hand. Two figures come out of that: the share a bot could close without help, and the minutes staff spend on those chats now. Plug both into the tables above and you have your own budget in an afternoon.

Under 2,000 chats a month, most teams can stop at that point and rent. When a build does come out ahead, the bot, the help content and the helpdesk connection need a single owner, and that is how our [AI and automation team](/services/artificial-intelligence-and-automation) approaches it. If the decision is still open, [Prism](/products) settles it before any money is committed.
