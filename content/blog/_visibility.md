# Search and AI visibility tracker

Purpose: see, every week, whether buyers who ask Google, Bing, Copilot, ChatGPT or Perplexity "who should I hire for this?" find Talavishiraaj Groups, and if not, which pages they are shown instead. Those pages are where we need to be. The weekly review updates the Log and the Baseline tables; the comeback adds Bing Webmaster and Perplexity readings. Started 6 December 2026.

## Why this matters (sources opened 6 December 2026)

- G2's 2026 AI Search Insight Report (1,076 B2B decision makers, March 2026): AI chatbots are the top source influencing vendor shortlists (54%), ahead of review sites (43%) and vendor sites (36%). 85% think more highly of a vendor an AI answer cites.
- Semrush, July 2026 (519 US B2B professionals who use AI at work): 92% say AI shaped their vendor shortlist. When AI names a vendor, 71% visit its website and 63% search for it on Google. 41% start with AI and check on Google; 75% still use search engines.
- Responsive, October 2025 (350 buyers): 48% of US buyers use generative AI to discover vendors, against 14% in other regions. That supports our US first order.
- What AI answers cite for "who should I hire" questions: Searchmaxxed (November 2026) found "best agencies" lists or directories in 78% of ChatGPT answers, all 80 Perplexity answers and 43% of Google AI Overviews. Google AI Overviews cited agencies' own pages in 95% of answers and YouTube in 62%. AEO Labs (October 2026, 450 prompts) found 47% of citations were lists that agencies publish on their own sites. SourceRank AI (October 2026, 514 answers) found LinkedIn, Reddit and YouTube together in 24.5% of answers.

What that means for us: three things get a firm named. Being on the lists and directories the answers quote. Having service pages that answer the hiring question with specifics. Being talked about on LinkedIn, Reddit and YouTube.

## Surfaces and how each is measured

Each assistant searches a different index, so being found on one does not mean being found on another. Semrush (150,000 citations, 2026) found 88% of cited pages appeared on only one platform, and only 2% of ChatGPT's cited pages were in Google's top 10.

| Surface | Index it draws on | How we check | Who checks | How often |
| --- | --- | --- | --- | --- |
| Google results | Google | SerpApi google, gl=us (and gb, ae), top 10 for each tracked question | Weekly review | 8 questions a week, rotating, so all 30 are checked every 4 weeks |
| Google AI Overview | Google | Same SerpApi call: is there an AI Overview, and does it cite us | Weekly review | Same 8 |
| Google AI Mode and Gemini | Google | Ask 1 tracked question in AI Mode in the owner's Chrome | Comeback | Every comeback |
| Bing results | Bing | Bing Webmaster Tools Search Performance in the owner's Chrome | Comeback | Every comeback |
| Microsoft Copilot | Bing | Bing Webmaster Tools AI Performance (Copilot citations) | Comeback | Every comeback |
| DuckDuckGo, Yahoo, Ecosia | Mostly Bing | Covered by Bing indexing; nothing extra to submit | None | None |
| ChatGPT search | Mostly Bing, plus its own crawler | Bing indexing, plus "How did you hear about us" on the form | Enquiry emails | Every enquiry |
| Perplexity | Its own index, plus Google and Bing | Ask 3 tracked questions at perplexity.ai in the owner's Chrome, no sign in; note who is named and which pages are cited | Comeback | Every comeback |
| Claude | Brave Search | Brave indexes us (site: search on 6 December showed the home page, 4 posts and the German post); re-check monthly | Comeback | Monthly |
| Real Google demand | Google | Search Console queries and pages (content/blog/_search-console.md) | Comeback | Every comeback |

SerpApi's Bing engine returned unrelated results ("Best Buy", dictionary pages) for a "best ... company" question on 6 December, so do not use it for these questions; use Bing Webmaster Tools. robots.txt allows every search and AI crawler (checked 6 December).

## What practitioners teach (YouTube, watched 6 December 2026)

- Lists get cited most. Evertune data shown on Marketing School (May 2026): listicles were 65% of Gemini citations, 62% of Google AI Mode, 60% of Perplexity, 55% of AI Overviews, 50% of ChatGPT and 40% of Copilot. Getting onto publisher lists matters more than any page we write.
- Third party mentions beat our own pages. Ahrefs found its own site missing from the top 10 pages AI Overviews used to mention Ahrefs; brand mentions on other sites correlate most with AI mentions. Exposure Ninja: only 12% of URLs ChatGPT cites are in Google's top 10.
- Fresh pages get cited more. Ahrefs (17 million citations): AI assistants cite content that is 27.5% fresher than average. Keep `updated:` honest and refresh posts with new facts.
- Cover the follow up questions. AI tools split one question into several (query fan out), so a page that also answers pricing, setup and risk sub-questions gets picked more often (Semrush).
- The search snippet is the pitch to the AI. SparkToro (January 2026): ChatGPT reads the title, meta description and URL to decide whether to open a page at all.
- Reddit and YouTube are the second and third most cited domains (Ahrefs). Answer in threads that already rank; publish short explainers with clear titles and timestamps.
- Aim for money prompts, not traffic. Sam Dunning: track the 3 to 5% of searches made in a buying window; informational traffic rarely becomes clients.
- Internal links lift service pages. Ben Alfrey: link every blog post to the matching service page with descriptive anchors, a few at a time.

## Tracked questions

Written the way buyers type or ask them. Market in brackets.

Software and web
1. best custom software development company for a mid-size business (US)
2. software development company for startups that builds an MVP (US)
3. web application development company with fixed scope (UK)
4. freelance developer or agency for a business web app (US)
5. how to choose a software development company (US)

AI and automation
6. company to build a custom AI agent for my business (US)
7. AI integration partner for a manufacturer (UK)
8. who can take an AI prototype to production (US)
9. AI automation agency for back office workflows (US)
10. AI consulting firm for small and mid-size companies (UAE)

Product engineering and hardware
11. hardware product development company for startups (US)
12. IoT product development company (US)
13. firm that builds a prototype with embedded software and an app (UK)
14. electronics prototype development cost and partner (US)

Business systems and ERP
15. ERP integration partner for NetSuite or Dynamics (US)
16. company to connect our ERP to ecommerce and warehouse systems (US)
17. ERP implementation consultant for a mid-size manufacturer (UK)
18. operations dashboard built on our existing tools (US)

Sector software
19. best healthcare software development company in the US (US)
20. HIPAA compliant app development company (US)
21. logistics software development company for a carrier (US)
22. fintech software development company (UK)
23. manufacturing software development company (US)
24. ecommerce development company for a growing brand (UAE)
25. healthcare software development company in the UAE (UAE)

Independent advice and cost
26. independent advice on build vs buy software (US)
27. how much does custom software cost in 2026 (US)
28. how much does an AI agent cost to build (US)
29. software development company in Dubai for international clients (UAE)
30. outsource software development to India, trusted firm (US)

## Baseline, 6 December 2026 (Google US, SerpApi)

| # | Question | AI Overview | Us in top 10 | What the top 10 is made of |
| --- | --- | --- | --- | --- |
| 19 | best healthcare software development company in the US | Yes | No | 9 of 9 results are "top N companies" lists: pi.tech, hyscaler, iplocation.net, a3logics, a LinkedIn Pulse article, a Reddit thread (r/AppBuilding), whatech, sdlccorp, scalevista |
| 6 | company to build a custom AI agent for my business | Yes | No | Agent builder tools (Gumloop list, MindStudio, Relevance AI, Make), a Reddit thread (r/AI_Agents), two YouTube videos, one agency service page (unlockingtech) |
| 11 | hardware product development company for startups | Yes | No | A Reddit thread (r/hwstartups), agency home and service pages (AJProTech, Softeq, Yalantis), long guides (MistyWest, Avantari), a YouTube talk, Clutch "Top Hardware Developers" ranking |

Patterns from the baseline: Reddit appears in all three. YouTube in two. Clutch's ranking page is on page one for hardware. Agency service pages rank when they name the exact service (Yalantis "Custom Hardware Development Services"). For "best X company in the US" the whole page is lists, most written by agencies about themselves.

## What moves each surface

| Surface | What we do | Who |
| --- | --- | --- |
| Lists and directories | A Clutch profile and reviews first (Clutch is cited by ChatGPT, Perplexity and Google), then GoodFirms and DesignRush. Pitch publisher lists (not competitor lists) to include us, with a factual blurb | Owner creates profiles and sends pitches; Claude finds targets and drafts |
| Agency own pages | Each service page answers the hiring question directly: what we build, for whom, how long, what it costs in the market, proof. Named service pages for the exact phrases above | Claude, using real project facts from the owner (outreach/case-study-intake.md) |
| Reddit | Genuine answers by Dhiraj in threads where buyers ask (r/hwstartups, r/AI_Agents, r/SaaS), linking only when the post answers the question | Owner only |
| YouTube | Short explainers of signature posts (cost models, teardowns), 5 to 8 minutes, linked from the post | Owner records; Claude writes the outline |
| LinkedIn | Signature posts republished as LinkedIn articles on Dhiraj's personal profile, which AI answers cite more than company pages | Owner posts; Claude prepares the text |
| Google and Bing results | Daily sourced posts on buyer questions, IndexNow on every change, fixes from Search Console queries | Routines and Claude |

## Log

| Week | Questions checked | AI Overview shown | Us named or in top 10 | New list or directory targets found |
| --- | --- | --- | --- | --- |
| 6 Dec 2026 (baseline) | 19, 6, 11 | 3 of 3 | 0 of 3 | Clutch hardware ranking; Reddit r/hwstartups, r/AI_Agents, r/AppBuilding threads |
