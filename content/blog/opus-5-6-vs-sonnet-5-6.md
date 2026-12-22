---
title: "Opus 5.6 vs Sonnet 5.6: which Claude to run, what it blocks"
description: "Opus 5.6 vs Sonnet 5.6 for business: Sonnet costs half per token, Opus wins on CAD, robotics and long documents, and new safeguards reroute some work."
date: 2026-12-22
author: Dhiraj T H
keyword: opus 5.6 vs sonnet 5.6
tags: [AI models, Cost, Anthropic]
cover: { motif: wave, palette: night, layout: data }
answer: "Run Sonnet 5.6 by default and send Opus 5.6 only the jobs where it clearly wins. Sonnet costs $2 per million input tokens and $10 per million output tokens, half of Opus at $4 and $20. On Anthropic's own tests the gap is small for healthcare questions (76.7% against 76.1%) and large for robotics (82.2% against 59.6%) and CAD (91.4% against 82.0%). Both models reroute some biology and cryptography work to older models."
faq:
  - q: "Is Claude Opus 5.6 out?"
    a: "Yes. Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on 21 December 2026. Both are on the Claude Platform as claude-opus-5-6 and claude-sonnet-5-6, and on Amazon Web Services, Google Cloud and Microsoft Foundry. Sonnet 5.6 is also the new default for free claude.ai accounts."
  - q: "Is Opus 5.6 more expensive than Opus 5.5?"
    a: "Not per token. Opus 5.6 keeps Opus 5.5's price of $4 per million input tokens and $20 per million output tokens, and Sonnet 5.6 keeps Sonnet 5.5's $2 and $10. Cost per task can still move: Anthropic says Sonnet 5.6 costs about 10% more at default settings in Claude Code because it pulls more tools into its context."
  - q: "Which is better, GPT-6.3 Astra or Claude Opus 5.6?"
    a: "On the table Anthropic published, Opus 5.6 scores higher than GPT-6.3 Astra on most tests, including agentic coding (57.6% against 44.1% on FrontierCode 2.0). These are Anthropic's own runs, so test both on your own work. On business workflow automation the same table puts Google's Gemini 4 Neon first, at 71% against 63% for Opus 5.6."
  - q: "Can I turn off thinking on Opus 5.6 or Sonnet 5.6?"
    a: "No. Anthropic says thinking is always on for both models, and a request that turns it off returns an error. If you ran Sonnet 5.5 without thinking for speed, Anthropic's advice is to set effort to Low and raise max_tokens instead."
sources:
  - title: "Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
  - title: "Claude Platform Docs: What's new in Claude Opus 5.6"
    url: "https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6"
  - title: "AWS Machine Learning Blog: Introducing Claude Opus 5.6 and Claude Sonnet 5.6 on AWS"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-claude-opus-5-6-and-claude-sonnet-5-6-on-aws/"
  - title: "Simon Willison: Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you"
    url: "https://simonwillison.net/2026/Dec/21/claude-5-6/"
  - title: "Comentr: Not cool Claude, I'm just trying to audit the security of my own website"
    url: "https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27"
---

Anthropic released Claude Opus 5.6 and Sonnet 5.6 on 21 December 2026, at the same prices as the 5.5 models. For most companies the Opus 5.6 vs Sonnet 5.6 choice is now a routing question: Sonnet costs half as much per token and is close to Opus on many jobs. Both models also ship with new blocks on some biology, cryptography and AI research work, and Opus 5.6 changes enough in the API to break code written for Opus 5.5.

## What did Anthropic release on 21 December?

Two models, priced exactly like the ones they replace. [Anthropic's announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) lists Opus 5.6 at $4 per million input tokens and $20 per million output tokens, and Sonnet 5.6 at $2 and $10. A fast mode for Opus 5.6, live on Google Cloud first, runs up to 2.5 times faster for $8 and $40.

Anthropic describes Opus 5.6 as better at vision and spatial work: reading dense charts, front-end design, 3D models and simulations. Sonnet 5.6 is pitched as the dependable model for high-volume work. One external tester had it audit 540 pages of company documents, and it found 94% of the planted errors against 65% for Sonnet 5.5.

```stats
[ { "value": "$2 vs $4", "label": "Sonnet 5.6 and Opus 5.6 price per million input tokens" }, { "value": "+22.6 pts", "label": "Opus lead over Sonnet on the RoboDojo robotics test (82.2% vs 59.6%)" }, { "value": "+0.6 pts", "label": "Opus lead on HealthBench Professional (76.7% vs 76.1%)" }, { "value": "<0.1%", "label": "Anthropic's estimate of sessions hit by the new pretraining block" } ]
```

Two practical details for budgets. Thinking is now always on for both models, and a request that tries to switch it off returns an error. And Anthropic doubled usage limits on eligible paid Claude plans from 21 December to 3 January, which helps a team that wants to test before the new year.

## Opus 5.6 vs Sonnet 5.6: where does Opus earn double the price?

On Anthropic's own results, Opus 5.6 is worth paying for in robotics, computer-aided design (CAD) and business workflow automation, and hardly at all for healthcare questions. We set the two models' published scores side by side. The scores are Anthropic's runs at each model's highest effort setting, not independent tests.

| Test (from Anthropic's table) | Opus 5.6 | Sonnet 5.6 | Opus lead | Our read |
| --- | --- | --- | --- | --- |
| HealthBench Professional | 76.7% | 76.1% | 0.6 pts | Sonnet; the gap is noise at half the price |
| Terminal-Bench 4.1 (agentic coding) | 73.0% | 67.9% | 5.1 pts | Sonnet for routine coding, Opus for hard tickets |
| FrontierCode 2.0 (agentic coding) | 57.6% | 52.1% | 5.5 pts | Same as above |
| BenchCAD 2.1 (visual reasoning) | 91.4% | 82.0% | 9.4 pts | Opus for drawings, CAD and board layout |
| AutomationBench 1.5 (business workflows) | 63.0% | 50.0% | 13.0 pts | Opus, but Gemini 4 Neon scores 71.0% here |
| RoboDojo Sim (robotics) | 82.2% | 59.6% | 22.6 pts | Opus |

The AutomationBench row is the one to read twice. It is the closest test to the ticket, invoice and form work most mid-size companies automate, and Anthropic's own table puts Google's Gemini 4 Neon ahead of both Claude models. If that is your workload, test Gemini as well before you commit.

Cost per task moves even when the token price does not. Anthropic says Sonnet 5.6 costs around 10% more than Sonnet 5.5 at default settings in Claude Code, because it pulls more tools into its context. On FrontierCode at Medium effort, Sonnet 5.6 cost $0.59 a run against $0.37 for Sonnet 5.5, and Low effort brought that to $0.48 while still scoring 42% against 15% for Sonnet 5.5 at Medium.

## What does each model cost for a month of real work?

On our worked example, Sonnet 5.6 costs $900 a month and Opus 5.6 $1,800 for the same 10,000 jobs. The inputs are our assumptions, so put your own token counts in: 10,000 document jobs a month, each reading 30,000 tokens and writing 3,000 tokens of answer and reasoning.

```chart
{ "title": "Monthly cost for 10,000 document jobs", "unit": "$", "data": [ { "label": "Sonnet 5.6", "value": 900 }, { "label": "Opus 5.6", "value": 1800 }, { "label": "Opus 5.6 fast mode", "value": 3600 } ], "highlight": 0, "note": "Our calculation from Anthropic's list prices: 300M input and 30M output tokens a month" }
```

The working: 300 million input tokens at $2 is $600 and 30 million output tokens at $10 is $300 on Sonnet. Opus doubles both, to $1,200 and $600. Fast mode doubles Opus again. On Amazon Bedrock, batch jobs that do not need an instant answer run at a [50% discount to on-demand pricing](https://aws.amazon.com/blogs/machine-learning/introducing-claude-opus-5-6-and-claude-sonnet-5-6-on-aws/), so overnight document work is the cheapest place to start.

The decision rule we use: Opus costs an extra $900 a month here, so it has to save more than that in review time or avoided mistakes. If a person checks every answer anyway, take Sonnet. If one missed clause or wrong drawing costs more than $900, route those jobs to Opus. To set an agent's running cost against the work it replaces, see [AI agent cost vs employee](/blog/ai-agent-cost-vs-employee), and for the build itself our [AI integration cost calculator](/resources/ai-integration-cost-calculator).

## Which jobs will Opus 5.6 and Sonnet 5.6 refuse or reroute?

Four areas get blocked or handed to an older model: biology, cryptography and advanced mathematics, LLM pretraining research, and offensive security. In Claude's apps the switch happens automatically with a notice. On the API, developers turn it on themselves.

| Area | Opus 5.6 sends it to | Sonnet 5.6 sends it to | Who is likely to hit it |
| --- | --- | --- | --- |
| Biology | Opus 5 | Sonnet 5.5 | Biotech, life sciences, some clinical research |
| Cryptography, number theory, quantum algorithms | Opus 5.5 | Sonnet 5.5 | Security teams, payments, post-quantum planning |
| LLM pretraining (data, tokenizers, architectures) | Opus 5.5 | No block | Teams training their own models |
| Writing software exploits | Blocked, as on the 5.5 models | Blocked, as on the 5.5 models | Penetration testers, security auditors |

Anthropic says plainly that the blocks are strict for now and will catch some harmless work, including "seemingly unrelated" biology. Cryptography blocks also reach some algebraic geometry and combinatorics. If you were planning a post-quantum move with an AI assistant's help, expect some refusals; our [post on Anthropic's encryption findings](/blog/anthropic-encryption-post-quantum) covers what that research means for your plan.

Security work is where small teams feel it first. A solo developer [posted on Comentr](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27) that Claude would not finish a cross-site scripting (XSS) audit of their own website, and that the verification form read as if it were written for firms doing work for customers. The thread had 1,315 points on Hacker News when we checked on 22 December.

Anthropic's answer is its Cyber Verification Program: it says it simplified the application for the Defense Access tier and cut false positives on that tier by at least 60%. A company that runs security reviews on Claude should apply before it needs the access, not during an incident.

```flow
{ "title": "What happens to a request that hits a safeguard", "nodes": [ { "label": "Request sent", "note": "app or API" }, { "label": "Classifier screens it" }, { "label": "Rerouted to older model", "note": "notice in apps, fallback on API" }, { "label": "Or refusal", "note": "stop_reason refusal with a category" } ], "highlight": 2 }
```

On the API, a blocked request comes back as a normal response with `stop_reason: "refusal"` and a category such as `"bio"`, `"frontier_llm"` or `"cryptanalysis"`. [Anthropic's migration notes](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6) describe a server-side fallback, in beta, that can retry a refused request on Opus 5.5. Log those categories from day one, so you know how often your own work trips them.

## What breaks when you switch from Opus 5.5?

Several things return errors on Opus 5.6 that worked on Opus 5.5, so treat the switch as a small release with its own test run. The ones we would check first:

- Data retention. Opus 5.6 requires 30 day data retention unless your organization qualifies for zero data retention. Without it, the Claude API returns a 400 error.
- Edited history. If your code changes earlier turns, the system prompt or the tool list in a running conversation, Opus 5.6 can reject the request as "bound to a different conversation".
- Structured output. Responses can now end with a `schema_enforcement_failed` stop reason, and nonstandard schema keywords such as `nullable` return an error.
- Thinking. It cannot be turned off, and thinking summaries now arrive after the reasoning ends, so a streaming client with a short idle timeout can drop the call.

There is one gain for agent builders: a request can carry 256 strict tools, against 20 on Opus 5.5. Simon Willison's [first look at the models](https://simonwillison.net/2026/Dec/21/claude-5-6/) is a useful read on what they are like in daily use, alongside the criticism of the pretraining block.

## What should regulated, UK, EU and UAE companies check?

Check the retention terms before anything else. For self-serve customers on the Claude Platform, Anthropic stores Opus 5.6 data for 30 days, then deletes it except in limited cases. Enterprise customers can get zero data retention, and Anthropic's new Enterprise Frontier Safeguards let a customer encrypt and store its own data while automated systems watch it for abuse.

That matters in the US for healthcare and financial data, and in the UK, EU and UAE wherever a data processing agreement or a client contract promises that no vendor keeps the data. Read what you have promised, then pick the account type that keeps that promise. On Bedrock, AWS says customers without zero retention must set a data retention mode on the account or project before they can call Opus 5.6 at all.

## Move one workload first, and log the refusals

Pick one job that runs today on Opus 5.5 or Sonnet 5.5, ideally one with a known right answer, and run 50 past cases through Sonnet 5.6 at Low and Medium effort and through Opus 5.6 at Medium. Write down four numbers for each: cost per job, accuracy against the known answers, time per job, and how many requests came back as a refusal and in which category.

If Sonnet 5.6 at Low effort matches the old model's accuracy, switch that job and keep Opus for the cases where a mistake costs more than the price gap. If you want help setting up the test or routing jobs between models, that is the work our [AI and automation team](/services/artificial-intelligence-and-automation) does; the earlier [GPT-6.2 Astra vs Sol](/blog/gpt-6-2-astra-vs-sol) comparison uses the same approach for OpenAI's models.
