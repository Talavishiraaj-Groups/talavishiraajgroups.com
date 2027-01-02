# Blog writing guide

This is the brief for every post on /blog, including the ones written by the daily scheduled routine. A post that does not pass `npm run blog:check` does not get published.

## Google's rules (checked 20 December 2026, they override everything else here and in the routine prompts)

1. **No automated rank checking on Google.** Google's spam policies name "scraping results for rank-checking purposes" as a violation. The weekly review therefore skips step 3's Google rankings and the Google searches in step 3b of its prompt: never look up our own position, or whether we appear, with SerpApi's Google engines or a `site:` search. Take positions, queries and countries from `content/blog/_search-console.md` (real Google data) and say its date. Bing, Exa and asking assistants are fine. Keep SerpApi for a small number of topic checks before writing a post, never for our own rankings. Two SerpApi connectors are attached (Serpapi and Serpapi1): try one, and if it is out of searches, rate limited or failing, use the other straight away. Report a check as "not measured" only when both fail, and say under NEEDS OWNER which one is empty.
2. **Value, not volume.** No post goes out only because a day is free. See the value test.
3. **No copying, ever.** Facts are restated in our own words with a link. A quote is short and marked as one. Pictures come from sources that allow reuse, with credit. Every post and every improvement must pass the originality check before it is committed (see "Originality and our own angle"). Copied text can block AdSense approval, stop payouts and bring copyright claims.
4. **Links.** Never buy, sell or swap links. A paid or sponsored link would need `rel="sponsored"`; we publish none.
5. **Honest authorship.** Never invent a person, an experience, a review or a client, and never state that a person wrote or checked something unless that happened.
6. **Natural wording.** Use the keyword where it reads naturally. If a sentence sounds odd read aloud, drop the keyword.
7. **One date only.** A post shows the day it was published and nothing else, also after it is improved (owner decision 21 Dec 2026). Never add `updated:` (the checker refuses it) and never change `date:`. Improve a post only with real changes a returning reader would notice: new or corrected facts, a new section, table or worked example.

8. **AdSense review points (owner's videos and Google's own policy text, 23 December 2026).** Google sets no minimum number of posts or visitors; what the reviewers check is in Google's AdSense and publisher policies. Keep all of these true at every comeback:
   - Every page has enough unique content that Google can tell what the site is about, and each post adds something the top results do not (our angle, our numbers, a worked example, a chart we built). A post that only repeats the steps every other site lists is low value, however long it is.
   - No page is empty, "coming soon" or under construction. A list page with only one or two posts (for example a new language) carries a short paragraph saying what the section covers. No category or tag list is ever empty.
   - Every calculator page has: numbered steps on how to use it, a worked example using the numbers it opens with, a written guide with common mistakes, and an FAQ (`toolHowTo` and `toolGuides` in `src/content/depth/tools.ts`). A new calculator does not go live without all four.
   - Ads never go on screens without our own content: contact, booking, thank you and error pages stay ad free.
   - Automatically generated content needs manual review or curation before ads run on it (Google publisher policy). Who does that review is the owner's decision (asked 23 December 2026, answer pending); until it is recorded here, ads are not switched on for posts no person has read.
   - Scaled content abuse is many pages made to rank rather than to help. Volume never decides publishing: one useful post a day at most, each passing the value test, the originality check and blog:check.
   - No broken links, no fake download or play buttons, every menu link works, pages work on phone, tablet and laptop and in every common browser. About, Contact, Privacy policy and Disclaimer pages exist and stay linked in the footer.
   - Pages must not look alike: sector, service and case study pages are checked for shared text at the monthly audit (23 December 2026: at most 21% shared, mostly the shared call to action). Apart from legal notes, the contact form and links to shared articles, no sentence appears word for word on more than two of these pages; each sector FAQ answer is written for that sector (fixed 23 December 2026, when one stock sentence sat on all 19).
   - Within one page, avoid templated rhythm: no phrase of four or more words used three times or more (names, product terms and calculator field labels excepted), no two sentences in a row opening the same way, and a mix of short and long sentences. An outside AdSense auditor flagged /blog/ai-chatbot-cost-for-business for repeated sentence structure on 23 December 2026; the post was rewritten the same day with a worked single-chat example, numbered demo questions and varied openings, and the whole site was scanned the same way.

## How to use these rules (owner, 23 December 2026)

The goal is to rank first for our buyer questions in the United States, United Kingdom, UAE, Europe and India, and to turn those readers into enquiries, without ever giving anyone a reason to report the site. Nobody can promise first place; we earn it with the most useful, most honest page on each question, improved week by week from our own Search Console data.

**Hard lines. Never bend these, whatever else happens:**

1. Never copy: our own words, our own order, short marked quotes only (see "Originality and our own angle").
2. Never invent: no made-up facts, figures, quotes, people, clients, results or experiences.
3. Dates never move: a post or page shows the day it was first published, also after an improvement. Never add `updated:`, never change `date:`, never move a page date.
4. No spam: no automated rank checks on Google, no doorway or near-duplicate pages, no keyword stuffing, no hidden text, no bought, sold or swapped links, no fake reviews, no asking anyone to click ads.
5. No client information anywhere public, and nothing that touches money, accounts, credentials or outreach without the owner.
6. Never force-push or rewrite history.

**Everything else is judgment.** Word counts, section counts, the day plan, lanes, picture rules and checker warnings exist to make good posts likely, not to win arguments with reality. When following one of them would make a post worse for the reader (a story that needs 900 words, not 1,200; a news day with nothing worth writing; a source that has no reusable picture; a checker warning on a fixed legal phrase), do the sensible thing, stay inside the hard lines, and say in the run report which rule you set aside and why, in one line. An official name, a law's title or a defined term that cannot be said another way goes in quotation marks rather than being forced into odd wording.

**Ask when it would help.** At the end of each week the Monday review may put up to three short questions or ideas for the owner ("Questions for Dhiraj"): something only the owner knows, a choice between two directions, or an idea that needs the owner's yes. Never questions that only check posts, and never more than three. The owner answers when there is time; the work does not wait for the answer. Every question is written as a small questionnaire the owner can relate to: the question in plain words, one line on why it is needed, two or three example answers (choices where possible), and "skip" always allowed. The owner replies by number, for example "1: B. 2: skip". Never ask about the founder's education, past jobs or employers. The owner has little time: the daily writer never asks anything, only the Monday review may ask (at most three, all optional), nothing ever waits for an answer, and an unanswered question is asked once more at most and then dropped; the work goes on from data and reader research.

**The rules improve too.** These rules are a working draft, not a law. When the data, a Google policy change or a repeated "rule set aside" shows a rule is wrong, too strict or missing, the Monday review writes it under "Rules set aside this week" as "Rule upgrade suggested: <rule>, <change>, <evidence>". The owner's assistant applies sensible upgrades to this guide, the checkers and the routines at the next comeback and notes the date here. Soft rules can change on evidence alone; a hard line changes only with the owner's yes. Owner, 23 December 2026: the assistant may invent freely on its own judgment: new post formats, angles, calculators, visuals, ways to measure, and upgrades to soft rules, applied without waiting to ask and reported afterwards. Inventing never extends to facts: figures, quotes, clients, results, experiences and dates always come from real sources. Rule upgrades never move a published date and never loosen the originality check.

## Owner answers (23 December 2026)

1. **Focus: all five areas equally.** AI agents and chatbots; custom software and apps; hardware and IoT prototypes; ERP and business systems; research. Over any two weeks, buyer posts should touch at least four of the five, and the Monday review reports the mix under Topic mix.
2. **Any project size is welcome.** Write for small firms and first-time buyers as well as large companies; a post should never suggest we only take big budgets. Prices stay unpublished.
3. **All five markets are served fully** (United States, United Kingdom, UAE, Europe, India), in the priority order above.
4. **Our views come from the data we collect.** A post may state the firm's own position when it rests on numbers we gathered or worked out, written as "our reading" or "our rule of thumb" with the working shown. It is never presented as Dhiraj's personal opinion or experience.
5. **Real lessons come from the owner, and the owner will not be asked about every post.** Use `content/blog/_owner-thinking.md` (how the owner decides, in the owner's own answers) wherever it fits. Otherwise base the post on data and on what real buyers say (see "Reader voices and psychology"), and when real experience is needed, the assistant writes two or three short scenarios and asks the owner what happens in practice (questionnaire format). Only what the owner answers is used, without client names or identifying details.
6. **Replies:** enquiries are answered within one business day and a team member takes the first call. Posts and pages may say "we reply within one business day"; never promise that Dhiraj personally takes the first call.
7. **No topic is off limits** inside our fields and the hard lines. Our sectors are many: rotate through every sector in src/content/generated/sectors.json so none goes more than a month without a post, and log which sectors were covered in _performance.md.

## Reader voices and psychology

The owner cannot answer a question for every post, so learn from the people we write for. Before writing a buyer or evergreen post:

1. **Find real voices.** Search Reddit (for example r/smallbusiness, r/startups, r/SaaS, r/Entrepreneur, r/hardware, r/ERP and the sector's own communities), Hacker News, Quora, review sites, forums and People also ask for how buyers describe this problem in their own words. Use the Exa search tool or WebSearch; if a site blocks automated reading, move on and never get around the block.
2. **Write down what they feel, not just what they ask.** The fear behind the question (overpaying, being locked in to a vendor, a project that never ends, looking foolish to a boss or board, losing data or customers), what they have already tried, and the words they use. Add useful phrases to "Phrases people use" in _performance.md.
3. **Answer the fear first.** Open with what removes the biggest worry, then the facts. Give the reader a way to judge for themselves (a checklist, a worked example, a question to ask a vendor), because people trust what they can check.
4. **Use psychology honestly.** Clarity, specific numbers, showing the working, naming the risks and saying when we are not the right choice all build trust. Never use pressure: no fake urgency or scarcity, no invented social proof, no fear stories that go beyond the evidence, no dark patterns in calls to action.
5. **Keep people private and words our own.** Never name or quote a Reddit or forum user, and never copy their posts. Describe patterns ("buyers often say...") and, where it helps, link a public thread as a source. These voices are evidence of concerns, not facts about costs or results.
6. **Scenarios for the owner.** When a recurring concern would be answered best by the owner's real approach and `_owner-thinking.md` has nothing on it, the Monday review adds a short scenario question (questionnaire format) to "Questions for Dhiraj".

**Weekend learning ("think like the owner").** Each Monday review rereads `_owner-thinking.md` and the owner's latest answers, checks whether last week's posts followed them, and notes under "Lessons from our posts" where a post decided differently from how the owner would. At each comeback the owner's assistant adds any new answers from the owner to `_owner-thinking.md`.

## Originality and our own angle

Owner rule, 23 December 2026: nothing on the site may read like the pages it was researched from. Facts cannot be owned, but the words, order and structure of someone else's page can, and Google's AdSense policies refuse ads on copied content and close accounts over copyright. So:

1. **Read, close, then write.** Read each source, note the facts (number, date, who said it, the link), close the page, and write the post from the notes in our own words and our own order. Never paste a sentence and edit it.
2. **Save every source you used.** While researching, save the text of each page or document you take a fact from as a file in `/tmp/sources/` (one `.txt` or `.html` per source). A PDF can be saved as text with `pdftotext`.
3. **Run the originality check before every commit:** `npm run blog:original -- <post file> /tmp/sources`. It fails on 10 or more words in a row taken from a source outside quotation marks, on any quote over 30 words, and on more than 60 quoted words in a post. Rewrite every flagged passage from your own understanding (not by swapping a few words) and run it again until it says "Original". Prices, names and job titles may match in short runs; whole sentences may not.
4. **Quotes are rare.** Quote only when the exact words matter (a law, a regulator's ruling, a company's own admission), mark them with quotation marks, name the source in the sentence and link it. At most three quotes in a post.
5. **Take a different angle from the top results.** Before writing, open the top results for the keyword and write down in one line what each one says. Our post must take a position or angle none of them takes, for example: the decision the buyer actually faces instead of a definition; the cost over three years instead of the sticker price; what goes wrong and who pays; the view from a regulator's or court's document; a worked example with our own numbers; the opposite conclusion when the evidence supports it. Name that angle in the run report as "Angle:", next to "Adds:".
6. **Our own structure.** Do not follow a source's headings or order. Headings come from the questions buyers type (Search Console, People also ask), and the order from what this reader needs first.
7. **Pictures and data.** Only pictures we make (our calculators, our charts drawn from public numbers) or official documents whose licence allows reuse (governments, the EU, regulators), always credited in the caption. Never stock photos, generated images or other companies' pictures. Tables and charts are built by us from the numbers, never copied as a screenshot of someone else's table unless it is an official document that allows reuse.
8. **If in doubt, leave it out.** If a fact cannot be said in our own words without losing its meaning, quote it briefly or drop it.

## Why the blog exists

To bring founders, operators and technology leaders to the site from search engines and AI assistants (Google, Bing, ChatGPT, Perplexity, Gemini), and to turn some of them into enquiries and booked calls. Every post should leave a reader thinking "these people understand my situation, I should talk to them."

## Who we are writing for

Founders, COOs, CTOs, heads of operations, engineering and product leaders at small and mid-sized companies, across the industries we serve (logistics, manufacturing, healthcare, financial services, SaaS, energy and utilities, and the others under `/sectors/`). They are smart and busy, not researchers. They want to know whether a development changes a decision they have to make about building, buying, modernizing or automating something.

## Markets, in priority order

We want reach and enquiries from these markets, in this order:

1. **United States** (first priority)
2. **United Kingdom**
3. **United Arab Emirates**
4. **Europe** (Germany, the Netherlands, France, Ireland and the Nordics first)
5. **India**

What that means for every post:

- **Write for a US reader by default.** US English, US dollars, US companies, US examples and US regulators first. If a figure only exists in another currency, give it and add the rough dollar value.
- **Then widen in order.** Where it changes the decision, add what is different for the UK, the UAE and Europe, in that order: for example UK GDPR and the ICO, the UAE PDPL and Dubai or Abu Dhabi programmes, the EU AI Act and GDPR. Mention India when it genuinely matters to the story, not by default.
- **Pick news by market.** When choosing between stories, prefer the one that matters most to the highest market on the list. A US or UK story beats an India-only story unless the India story is clearly bigger for our readers.
- **Check demand in that order.** Trend and keyword checks run for the US first, then the UK, the UAE, Europe and India.
- About one post in six can be written mainly for one of the later markets (for example "AI regulation in the UAE for mid-size companies"), so each market builds its own search presence over time.

## Picking the topic

The firm works across many industries, not only AI, so topics come from all of what we do:

- **Our services**: software and systems engineering, AI and automation, product engineering and R&D (hardware, embedded, prototyping, manufacturing), business and operating systems, growth and market systems, implementation and delivery.
- **Our sectors** (each has a page under `/sectors/`): supply chain and logistics, manufacturing, healthcare, financial services, insurance, IoT and connected devices, SaaS, ecommerce, agritech, agetech and care, research and development, biotechnology and life sciences, electric vehicles and charging, water utilities, chemical and process industries, real estate and proptech, education and edtech, construction and infrastructure, telecommunications.

Follow the Mix strategy below: it says which lane each day's topic comes from. AI is one strand, not the whole blog: no more than about a third of each month's posts should be led by AI.

1. Look at what happened in the last 72 hours in technology and in our sectors. Use primary sources first: official announcements from companies, cloud and software vendors, release notes, regulator and government publications, standards bodies, industry associations, earnings calls. Then reputable press (Reuters, The Verge, TechCrunch, Ars Technica, FT, WSJ, Bloomberg, trade publications for the sector such as Supply Chain Dive, Manufacturing Dive, Healthcare Dive, Payments Dive, Utility Dive, Construction Dive, Finextra, and Economic Times, Mint, Inc42 for India).
2. Pick the one development that changes a business decision for our readers. Examples: a regulation or compliance deadline in a sector (FDA, CMS, SEC, EU rules, UAE rules), a tariff or supply chain shift, a major outage or security incident, a vendor price or licensing change (cloud, ERP, CRM), a platform end of life, a new standard (for example in EV charging, healthcare data or payments), a big company's results showing where technology spend is going, a model price cut or new AI capability. Skip pure research results with no business consequence, rumours and funding gossip.
3. Check `content/blog` so you do not repeat a topic from the last 30 days. If the obvious news is already covered, find a different angle (for example, the cost side, the UK or EU side, the risk side) or pick the next story.
4. Follow "The week since 22 December 2026" below: a new post every day, improving an old post only when nothing clears the bar.

## Mix strategy: three engines

Set on 1 December 2026 from the supply and demand check in `outreach/market-analysis-2026-12-01.md`: US searches for our services stepped down from July 2026 because Google's AI answers and assistants now answer many of them; UK demand for AI consulting and automation is rising; custom software, AI integration and chatbot cost searches are crowded with agencies' own "top 10" lists, while hardware and product development searches are thin; our sector cost posts reached page one within days. The blog therefore runs three engines at once, each with its own job and measure.

| Engine | Job | Posts | Ads | Measured by |
| --- | --- | --- | --- | --- |
| Client engine | Enquiries and booked calls | Buyer posts (Mon, Wed, Fri) and cost calculators | Never | Positions and clicks on buyer phrases, enquiries whose first page is the post |
| Traffic engine | Readers, links and AdSense income | Trending (Tue, Thu), evergreen (Saturdays), business calculators under /tools | Yes, once AdSense is approved (positions in outreach/adsense-plan.md) | Impressions, page views, ad earnings, bounce |
| Citation engine | Being the source Google's AI answers and assistants such as ChatGPT, Gemini and Perplexity quote and name | Sunday signature posts with original numbers, calculators, and every post's short answer | Signature posts may carry ads only if they are not buyer topics | Whether assistants name or cite us (weekly check) |

### The week since 22 December 2026: a new post every day

The owner decided on 21 December 2026: a new post every day, at least until the AdSense resubmission on 21 January 2027 (moved from 11 January by the owner on 29 December); the owner then decides whether daily stays. Google has no rule against posting daily; its spam policy is about many pages that add nothing. So every post must still pass the value test, and on a day when nothing clears the bar the routine improves an existing post instead of publishing a weak one. **This table overrides any other day plan in this guide.**

| Day (India time) | Job |
| --- | --- |
| Monday | **New buyer post**: one buying decision (see "Lanes by day") |
| Tuesday | **New trending post**: technology and AI news from the last 72 hours |
| Wednesday | **New buyer post**: product engineering and hardware one week, business systems the next |
| Thursday | **New trending post**: non-AI news in our sectors (security, regulation, supply chain, energy, manufacturing, finance) |
| Friday | **New buyer post**: a decision post, every other Friday UK first |
| Saturday | German on days 8 to 14 and 29 to 31, Spanish on days 15 to 21, English evergreen on the other Saturdays |
| Sunday | **New signature post** (kind by week of the month) |

A trending day without a story that buyers will still search in three months becomes an evergreen post, or else an improvement. Improving old posts is mainly the Monday weekly review's job (one post a week). Dated jobs listed under "Improvement days" are done on their day as a separate `Improve:` commit, in addition to the new post. Never improve more than one post in a day.

### One page for each question

Two of our pages must never compete for the same search. Before choosing a topic, list the titles and keywords in `content/blog`, the guides in `src/content/generated/insights.json`, and the names in `src/content/service-catalog.ts` and `src/content/generated/sectors.json`, and ask whether a reader searching the new keyword would be just as well served by one of them.

- If yes, improve that page instead. Do not publish a second one with a new angle, a new year or a swapped industry name.
- A service page owns the name of the service ("legacy system modernization"). A sector page owns "software for <sector>". A guide or post owns a question, a price, a number or an event, and its title says which. Never title a post with a bare service or sector name.
- No more "<industry> software development cost" posts: construction, healthcare, insurance and logistics are enough, and a fifth would be a copy with the noun changed. The same goes for any series where only one word changes.
- Link the new page to the page that owns the wider topic, in the text.

### Page layouts follow the tags

Since 20 December 2026 a post's page layout comes from its tags and slug (`src/lib/post-kind.ts`), so choose tags that describe what the reader came for: `Statistics` or `Benchmark` gives the data page (sources and citation up front, wide), `Security`, `Outage`, `Regulation` or `AI models` gives the news page (narrow, sources straight after the story), `cost` in the slug or `Cost` as first tag gives the cost page (answer beside the calculator), anything else the guide page. Do not add a tag only to change the look. Vary the structure inside the post as well: two posts in a row should not use the same blocks in the same order.

### Improvement days

Pick one post, in this order: a fact that has changed or a date that has passed; the posts `_performance.md` lists as close to page one; posts with no picture from `public/blog-images`; posts with many impressions and few clicks. Skip a post improved in the last 14 days unless a fact changed.

Dated job: on 23 December 2026 update `/es/blog/verifactu-2028` with the result of the vote in the Spanish parliament on Real Decreto-ley 43/2026 (expected 22 December), from the BOE, the Congreso or the Agencia Tributaria. If there is no result yet, do it on the next improvement day.

Read the whole post as a customer would, on a phone. Then make changes a returning reader would notice, at least two of these:

1. Add a real picture that proves a point (see "Real pictures").
2. Add something new: a worked example, a calculation, a comparison, an answer to a real question from Search Console.
3. Rebuild the order so it starts with what this reader needs first. Cut sections that repeat another post and link to that post instead.
4. Replace weak or second-hand sources with the original document, and recheck every figure against it.

Never add `updated:` and never change `date:`, even after a real improvement. Never change the URL or title without ranking data. Commit as `Improve: <title>`.

### Publishing time

The owner wants posts to go out at a different time each day. The routine starts at 9:40 PM IST, so when the post is finished and checked, and before `git commit` (so the commit time varies too, not only the push):

1. Pick the wait once: `echo $((RANDOM % 91))` gives 0 to 90 minutes.
2. Wait in separate steps of at most 9 minutes each (`sleep 540`), because one command may not run longer than 10 minutes.
3. Never push later than 11:40 PM IST, so the date on the post is still today. If that time is near, or a wait fails, push at once. A post that is published on time matters more than the random wait.
4. Then commit, run `git fetch` and, if main has moved, `git pull --rebase origin main`, and push.

Fixes to a broken post or page never wait. Say the publishing time in the report.

### Dhiraj's part

The owner does not want to be asked to check posts (decided 20 December 2026). **Leave "Dhiraj, please check" out of every report and notification, even where the routine prompt asks for it.** Do the checking yourself: before publishing, open the source of every figure again and compare it with the sentence. Put only things the owner alone can fix under NEEDS OWNER. Never write a personal experience, an opinion or an "I" sentence for Dhiraj that Dhiraj did not give, and never say a person reviewed a post.

### Lanes by day (topic ideas for each kind of post)

| Day | Lane | Rule |
| --- | --- | --- |
| Monday, buyer | One buying decision, taken from a question real buyers typed (Search Console, `_search-console.md`): what to put in the contract, how to accept the work, what to check before signing, how long it takes, what happens when it goes wrong | Each post answers a question no page of ours answers yet. Until 20 December 2026 this lane rotated "[sector] software development cost" through our sectors. That series is closed: see "One page for each question" |
| Wednesday, buyer | Product engineering and hardware one week, business systems (ERP, CRM, operations) the next | Product and hardware is where competition is thinnest and where our one team (hardware, software and AI) is a real difference |
| Friday, buyer | Decision posts: X vs Y, how to choose, pricing models, in-house vs agency vs offshore, India vs nearshore, timelines | Every other Friday written UK first (pounds, UK rules, UK examples), because UK demand is rising |
| Tuesday, trending | Technology and AI news | The one AI news slot of the week |
| Thursday, trending | Non-AI news in our sectors: security incidents, regulation and deadlines, supply chain, energy, manufacturing, finance | No AI-led story on Thursdays unless nothing else clears the bar |
| Saturday | English evergreen, German or Spanish (see The month at a glance) | Evergreen topics with large steady monthly searches inside our fields (how something works, common mistakes, checklists), so they bring readers and ad income, and each links to a buyer post |
| Sunday, signature | Teardown, cost model or benchmark with our own numbers | The citation engine's main fuel: original numbers are what assistants and other sites quote |

AI may lead at most one buyer post a week, and about a third of all posts in a month.

### Every buyer post gives a reason to contact us

A reader should leave a buyer post knowing what it costs, what to do first, and why we are a sensible firm to do it with. So every buyer post carries: real ranges from named sources, a worked example, a compare or flow visual with our pick, the matching free calculator where one exists, the questions to ask any vendor (which shows we are not hiding anything), and a closing section, with its own heading, naming the first concrete step (buyer rule 7). One clear next step, never several.

### What makes assistants name the firm

Assistants name a firm when they can tie its name to a topic from several independent places. On the site we do our part in every post and page: the name and the author on every post, the same one sentence description everywhere, answer first paragraphs with specific numbers and named sources, question headings in the words people ask, original numbers in signature posts and calculators, and `llms.txt` stating plainly when the firm is and is not a fit. Off the site, the owner's part matters as much: directory profiles (Clutch, GoodFirms and the rest in `outreach/TRACKER.md`), published trade articles under Dhiraj's name, LinkedIn posts that link the matching blog post, and genuinely helpful answers on Reddit or Quora that mention the firm only where it is relevant. Never post fake reviews, never pay for mentions presented as independent, never invent clients.

The weekly review checks this every Monday by asking assistant-style questions (for example "which firm can build a hardware prototype with its software and AI", "logistics software development company for a mid-size US carrier", "who can review a build versus buy decision") and recording whether the firm is named or cited.

## Weekly rhythm: buyer, evergreen and trending

Research on firms whose blogs actually win clients (River Pools, Yalantis, Coding Sphere, Modeso and others, researched in November 2026) found the same thing every time: clients come from posts a buyer reads just before hiring, such as cost guides, comparisons and "how to choose" pages. News posts build freshness and authority but rarely bring clients on their own. So the week is weighted toward buyer posts:

| Day (India time) | Post type | Why |
| --- | --- | --- |
| Monday, Wednesday, Friday | **Buyer** | Answers a question someone asks right before they hire: what it costs, which option to pick, how to choose a vendor, how long it takes. These are the posts that bring enquiries. |
| Tuesday and Thursday | **Trending** | Catches a story while it is new, earns links and AI assistant citations, and shows the firm is current. |
| Sunday | **Signature** | The week's flagship: a deep teardown or cost model with numbers nobody else has published, built from public sources we open and our own calculation. It earns links, gets shared and is the piece Dhiraj pitches to trade outlets. Every trending post that week links to it. |
| Saturday | **Evergreen**, rotating by language through the month (see "The month at a glance") | Answers a question people search for every month a step earlier in the journey (how something works for a business, common mistakes, what good looks like). Builds authority and feeds readers toward the buyer posts. |

## The month at a glance

The weekly rhythm above repeats every week. On top of it, each month carries a few fixed pieces, so the work is the same every month and nobody has to plan it from scratch:

| When | What | Who does it |
| --- | --- | --- |
| Every Sunday | Signature post, rotating by week of the month: week 1 (day 1 to 7) a teardown of a recent public failure from its official reports; week 2 (day 8 to 14) a full cost model for a Buyer backlog item; week 3 (day 15 to 21) a benchmark or research piece built from public data; week 4 and 5 whichever of the three the weekly review's Signature ideas rate strongest | Daily routine |
| Saturdays, by day of the month | 1st (day 1 to 7): English evergreen. 2nd (day 8 to 14): German. 3rd (day 15 to 21): Spanish. 4th (day 22 to 28): English evergreen. 5th (day 29 to 31): German. So each month has two English evergreen posts, one or two German and one Spanish (see "Local-language posts") | Daily routine |
| Every week | One new business calculator under /tools | Owner's assistant at comeback |
| Once a month | One cost calculator under /resources that leads to an enquiry | Owner's assistant at comeback |
| Once a month | One trade outlet pitch built from the month's best signature post, sent only by Dhiraj | Drafted on request; Dhiraj sends |
| After each post about a vendor outage, breach or critical flaw | Add one line to `src/content/incidents.ts` in the same commit. The guide at /resources/vendor-outage-and-breach-response then lists the post, and the post links back to it | Daily routine |
| Every Monday | Weekly review: rankings by market (now including German posts in Germany, Austria and Switzerland), backlogs, one post improved | Weekly routine |

## Local-language posts

We publish in other languages only where our English pages already show demand and the market is on our list. Search Console decides, not taste. On 30 November 2026 the language groups with the most impressions on our English pages were German (Germany, Switzerland, Austria: 65), Arabic speaking countries (Egypt, Saudi Arabia, Morocco: about 95, with the UAE searching mostly in English) and French (France, Belgium, Switzerland, Morocco: about 70). Spanish was smaller (Spain and Mexico about 22), Italian and Portuguese too small, and Dutch and Nordic readers search in English, so our English pages already serve them.

Order: German and Spanish now (both from 30 November 2026). German has the stronger evidence; Spanish runs as a test at the owner's request, one post a month, covering Spain (Europe) and Mexico and Latin America. Both are checked at 60 days on 29 January 2027 on impressions and clicks from their countries. A language that shows growth keeps its Saturday; one that shows nothing hands its Saturday back to English evergreen. Arabic is the next candidate (it needs right to left layout work first), then French, by the same test. Local blogs live under `/<lang>/blog` and share one template (`src/components/LocalBlog.tsx`); a new language needs its labels there, an entry in `LOCAL_LANGS` in `src/lib/blog.ts`, a route folder `src/app/<lang>/blog`, a `content/blog-<lang>` folder and its rules in `scripts/blog-check.mjs`.

### German words and how people search

From Google autocomplete for Germany on 30 November 2026 (the full list and the German backlog are in `content/blog/_german-keywords.md`). Use the words German buyers type, not translations of our English keywords.

| Use | Not | Why |
| --- | --- | --- |
| KI, KI-System, KI-Agent, KI-Chatbot | AI (except in quoted names such as "AI Act" when needed once) | Searches are "ki im unternehmen", "ki agenten", "ki chatbot für unternehmen" |
| KI-Verordnung | AI Act | "ki verordnung artikel 50", "ki verordnung schulungspflicht" |
| Software entwickeln lassen, App entwickeln lassen | Softwareentwicklung beauftragen, Software outsourcen | The buyer phrase is "… entwickeln lassen", usually with "kosten" |
| Individualsoftware versus Standardsoftware | Custom Software | "individualsoftware vs standardsoftware", "individualsoftware kosten" |
| Kosten, was kostet, pro Monat, pro User, Tagessatz, Festpreis | Preisgestaltung, Investition (as the main word) | "chatbot kosten pro monat", "erp kosten pro user", "tagessatz entwickler" |
| für Unternehmen, für den Mittelstand, für KMU, für kleine Unternehmen | for SMB, für Firmen | These audience words follow most buyer searches |
| Einführung (ERP-Einführung, KI einführen), Phasen, Checkliste | Implementierung (as the headline word) | "erp einführung phasen", "erp einführung checkliste" |
| Datenschutz, DSGVO, Betriebsrat, Schulung, Förderung, Abschreibung | (no English equivalent needed) | German buyers ask these before buying; answer them where they apply |
| Make-or-Buy-Entscheidung | build vs buy | "make or buy entscheidung software" |
| Produkthaftungsgesetz, Haftung | Liability | "produkthaftungsgesetz 2026", "ki haftung" |

How the words are used:

- Order varies ("kosten softwareentwicklung" and "softwareentwicklung kosten" are both common). Put the noun first in the title and use the other order once in the text.
- German compounds are one word or hyphenated: KI-Chatbot, ERP-Einführung, Make-or-Buy-Entscheidung. A hyphen inside a word is correct German and is not the dash the house rules ban.
- Money: "25.000 Euro" in running text, "25.000 €" in tables (full stop for thousands, comma for decimals, space before €). Dates: "9. Dezember 2026". Percent: "30 %".
- Address the reader with "Sie". Short sentences; one idea per sentence. Prefer plain verbs ("einführen", "prüfen", "kosten") over noun chains ("die Durchführung der Einführung").
- Avoid the German empty phrases the checker lists (nahtlos, ganzheitlich, Mehrwert schaffen, von entscheidender Bedeutung, darüber hinaus, in der heutigen Zeit and others).
- Do not target phrases where autocomplete is led by "kostenlos": those searchers want free tools.

### Spanish words and how people search

From Google autocomplete for Spain and Mexico on 30 November 2026 (the full list and the Spanish backlog are in `content/blog/_spanish-keywords.md`).

| Use | Not | Why |
| --- | --- | --- |
| IA, inteligencia artificial, agentes de IA, chatbot para empresas | AI | "ia para empresas", "agentes de ia", "inteligencia artificial para empresas" |
| cuánto cuesta + the task + en + country (en México, en España) | precio de, presupuesto (as the main phrase) | "cuánto cuesta desarrollar una app en méxico", "cuánto cuesta implementar un erp" |
| coste (Spain), costo (Mexico and Latin America), precio por hora | the other country's word | Spain and Mexico use different words; pick by the post's target country |
| a medida (software a medida, ERP a medida) | personalizado, custom | "desarrollo de software a medida para empresas" |
| para empresas, para pymes, para mi negocio, para pequeñas empresas | para SMB | Audience words that follow most buyer searches |
| implementar, implementación, fases, pasos | desplegar | "pasos para implementar ia en una empresa", "fases implementación erp" |
| WhatsApp (chatbot whatsapp para empresas) | web chat only | WhatsApp is how Spanish speaking customers message businesses |
| facturación electrónica, Kit Digital, reglamento de IA, responsabilidad civil | | Local concerns buyers search: e-invoicing, Spain's Kit Digital funding, the AI Act, liability |
| IA para empresas de logística, construcción, transporte | generic "IA para empresas" only | Sector phrases are common and fit our sector pages |

How the words are used:

- Write for one target country per post (Spain or Mexico) and say so in the title or first line when cost matters; use euros for Spain and dollars (with pesos where a source gives them) for Mexico and Latin America.
- Address the reader as "usted", short sentences, plain verbs. Money: "25.000 euros" or "25.000 €" in Spain; "25,000 dólares" in Mexico (Mexico uses a comma for thousands). Dates: "9 de diciembre de 2026".
- Accents are part of the keyword people read, even when they type without them; write "cuánto", "implementación" correctly. Slugs drop accents (á to a, ñ to n).
- Avoid phrases led by "gratis", "curso", "pdf" or "tesis": free tool seekers and students.
- Avoid the Spanish filler the checker lists (hoy en día, de vanguardia, sin fisuras, valor añadido, cabe destacar, en conclusión and others).

How a Spanish post is written: the same seven steps as a German post below, with these differences: pick from `content/blog/_spanish-keywords.md` and the weekly review's Spanish ideas; Spanish sources first (BOE, ministries, red.es, INE, Mexico's SAT and INEGI, Spanish and Mexican trade press); say once near the end that "Nuestras reuniones son en inglés"; file `content/blog-es/<ascii-slug>.md`; it goes live at `/es/blog/<slug>`.

How a German post is written:

1. Pick the source from `content/blog/_german-keywords.md` and the weekly review's German ideas. Prefer a local version of an English post that already earns impressions or enquiries (`_search-console.md`, `_performance.md`). Or, when a German or EU rule, court decision or market fact makes a timely German angle, write that instead (the first post covered the new Produkthaftungsgesetz in force from 9 December 2026). Never translate word for word.
2. Write it for a German buyer: formal "Sie", short sentences (the checker allows an average of 20 words), euros, German and EU rules, German sources first (Bundesgesetzblatt, ministries, Destatis, Bitkom, IHK, German trade press), and the German search phrase as people actually type it.
3. Same rules as English: answer first, sourced facts only, at least one table or visual, FAQ, at least two internal links (service pages and `/contact` are fine; link the English twin if there is one), Dhiraj T H as author, no client names, no dashes.
4. Say once near the end that "Unsere Gespräche führen wir auf Englisch". The German page template says it too.
5. File: `content/blog-de/<ascii-slug>.md` (ä to ae, ö to oe, ü to ue, ß to ss). Set `translationOf: <english-slug>` only when it is a true local version of that English post; this pairs the two for search engines. A German-only topic has no `translationOf`.
6. Check with `npm run blog:check -- content/blog-de/<slug>.md`. It applies German banned phrases instead of the English list and skips the English reading ease score.
7. It goes live at `/de/blog/<slug>`; ping IndexNow with that path.

### What each post is for, and how it is judged

Every post has one job, set by its type. Write toward that job, and the weekly review judges it against the same measure.

| Post type | Its job | How the weekly review judges it |
| --- | --- | --- |
| **Buyer** | Enquiries and booked calls from people about to hire or budget | Google position and clicks for its keyword; clicks onward to its service page, /contact or /book; enquiries whose first page (shown in every enquiry email) is the post |
| **Trending** | Reach: new searches we appear for, AI assistant citations, links from other sites, and a pitch idea for a trade outlet | Impressions and new queries in Search Console, Exa and Bing citations, new referring domains |
| **Evergreen** | Steady rankings over months, and readers passed on to buyer posts | Position over 3 to 6 months, and links from it to buyer posts |
| **Signature** | Links from other sites, shares, trade outlet pitches, and enquiries from readers who see the depth of the work | New referring domains, impressions, time on page, and enquiries whose first page is the post |

While traffic is small (13 Google clicks in the 28 days to 23 November 2026), judge posts on the early signals: impressions, positions reaching page one, and click rate. Enquiries become the main measure once clicks grow.

### Naming the firm in posts

Keep Talavishiraaj Groups out of the body of trending and evergreen posts. The byline and the page's closing box already say who wrote it, and readers, Google and AI assistants all trust a post that answers the question without selling. Writing as "we" (see Voice) is fine; "at Talavishiraaj Groups we..." is not.

Buyer posts end with a short first-step section under a heading written for that post (rule 7 below).

If a trending day has no story that clears the bar, write a buyer post instead. Never skip a buyer day for news unless the story is exceptional for US buyers (and then say so in the report).

**Buyer posts.** Rules on top of everything else in this guide:

1. Start from the "Buyer backlog" in `_performance.md`; if it is missing or used up, use the seed list below, then find new phrases the same way.
2. The question is one a buyer asks at the point of choosing or budgeting: cost and pricing ("cost to build an AI agent"), "X vs Y", "how to choose" or "how to evaluate", "how long does it take", pricing models, build vs buy, in-house vs agency vs freelancer, proof of concept cost.
3. Answer it with real numbers. For cost posts, put the dollar range in the title or description when sources support one ("$20,000 to $150,000"), show what drives the number in a table, and give a worked example. Cite where every range comes from.
4. Write for someone about to spend money: a clear recommendation, the trade offs, red flags, and the questions to ask a vendor.
5. Check the site first so we do not compete with ourselves: `/what-it-costs`, `/build-vs-buy`, `/in-house-vs-agency`, `/insights/what-ai-integration-costs`, `/insights/how-to-choose-a-software-development-partner`, `/insights/how-to-evaluate-an-ai-consulting-firm` and earlier blog posts. Pick a narrower phrase than any of them and link to them.
6. Link to the one service page a reader would want next (`/services/technology-and-engineering`, `/services/artificial-intelligence-and-automation`, `/services/product-engineering-and-rd`, `/services/business-and-operating-systems` and so on), the matching `/sectors/...` page when the post is about an industry, and `/products` (Prism) when the reader is still deciding whether to build at all.
7. End with the first practical step for this exact decision, under a heading that could only belong to this post (for example "Price one hour of your own downtime"). Two short paragraphs: what the reader should do or write down first, using the post's own numbers, then one sentence linking the service page for readers who want help. Never reuse a heading, a sentence or a list of facts about us from another post: until 20 December 2026 seventeen posts ended with the same section, and Google AdSense rejected the site for low value content. The checker refuses the old heading and the old stock lines. No "best", "leading" or "trusted", no client names, no results we cannot point to, no rule of thumb without a source.

Seed buyer backlog (US first; skip anything already covered; mix AI and non-AI):

- cost to build an AI agent
- AI chatbot cost for a business
- how to choose an AI development company
- cost to build a RAG system (retrieval augmented generation)
- AI automation cost for small business
- how long does it take to build an AI agent
- AI proof of concept cost
- AI development agency vs freelancer vs in-house team
- AI development pricing models: fixed price vs time and materials
- ERP integration cost
- legacy system modernization cost
- hardware prototype cost / product development cost
- IoT platform development cost
- custom software vs off the shelf for a specific sector

**Choosing an evergreen topic.**

1. Start from the "Evergreen backlog" in `_performance.md`. Take the top item that is not yet covered.
2. If the backlog is empty, find one: a buyer phrase with steady interest over 12 months (SerpApi `google_trends` with `date=today 12-m`, US first, then UK). The interest line should be flat or rising, not one spike.
3. Prefer phrases that show buying intent: cost and pricing, "X vs Y", how to choose or evaluate, checklists and templates, "for small business" or "for <industry>", "in-house vs outsourced", "how long does it take".
4. Check that the top 10 can be beaten: forum threads, thin listicles, out of date pages or vendor pages that dodge the actual question are good signs. Ten strong, current, direct answers from big brands mean you should pick a narrower phrase.
5. Tie it to a service. Every evergreen post links to the service or tool page a reader would want next, and answers the question better than anything on page one: real numbers with sources, a table or chart, a clear recommendation and the trade offs.
6. Do not hang it on a news hook. Use the year in the title only when people search with it ("in 2026"); keep its publish date when you refresh it.

**Signature posts (Sunday).** Rules on top of everything else in this guide:

1. Pick a subject with real stakes for our buyers: a public failure worth taking apart (a botched migration, an outage, a project that ran years late, with official reports to read), a full cost model for a decision in the buyer backlog, or a benchmark built from public price lists and published data.
2. Do original work and show it: a cost model, a timeline reconstruction from official documents, or a comparison table we built ourselves. Label our own calculations as ours and show the inputs, each traced to a source we opened. Never invent figures and never use client information.
3. 1,800 to 2,600 words, at least two visuals with real numbers, and at least five sources.
4. Say what the reader should do differently, then end with a first-step section under its own heading (buyer rule 7).
5. Link to the week's other posts where they genuinely help, and make the week's two trending posts link back to it.
6. In the report, add one line suggesting which trade outlet the piece fits, for the tracker.

**Give every trending post an evergreen core.** The news is the hook in the first paragraph. The H2 sections should answer questions that still matter after the story fades ("what to ask your AI vendors", "how to secure an AI agent"), so the page keeps ranking for those once the news traffic stops.

## What the biggest B2B sites do, and what we copy

Researched 7 December 2026. IBM, McKinsey, HubSpot, Atlassian, SAP, AWS and Google Cloud get most of their search traffic from a few page types. What we learned, and how we use it:

1. Match the page to the search. Google gives "what is X" searches to plain explainer pages (IBM's /think/topics, AWS "What is", McKinsey Explainers), not to service pages. HubSpot never reached first place for "crm" with a product page, and did with an explainer (Ahrefs, 2024). IBM plans every topic by the question words people add to it (what is, how to, cost, vs, best) and builds one page type per kind of question (Bryan Casey, IBM, 2022).
2. Do not fight IBM for the head term. In December 2026 "what is predictive maintenance" and "what is an AI agent" were owned by IBM, SAP, AWS, Google Cloud and McKinsey. Practical and narrower phrases ("legacy system modernization", "erp implementation statistics", "technical debt statistics") still rank small firms on page one. Pick those.
3. Statistics pages earn the most links. Foundation's 2026 study of 24 B2B brands found statistics pages earn 4.25 times their share of referring domains, and glossary pages 1.47 times; many winners are roundups of other people's data. Our version: every figure linked to the original study, what it measures, the year, and a "often misquoted" table. Tag the post `Statistics` (the page then shows a "Cite this page" box), put the year in the title, keep the same URL and refresh it each year (HubSpot keeps its annual report at one address, which earned 88,892 backlinks).
4. Hubs help other pages rank. Atlassian's agile hub draws about 597,000 visitors a month; HubSpot found its hub pages rarely rank themselves but lift the posts under them. Link every post up to its service page and across to the posts in the same cluster.
5. Free tools are traffic. HubSpot's email signature generator brings about 134,000 visits a month (Ahrefs). Keep the weekly calculator.
6. Show who wrote it and when it was published. IBM and McKinsey pages carry named authors and a date at the top.

Statistics pages so far: /blog/technical-debt-statistics, /blog/erp-implementation-statistics (both 7 December 2026). Next in line: software project failure statistics (open the Standish and PMI sources themselves), predictive maintenance and downtime statistics (US Department of Energy, NIST, Siemens), AI adoption statistics (US Census Bureau Business Trends and Outlook Survey, McKinsey State of AI).

## Trend radar: what people are reading right now

Before choosing a topic, spend a few minutes seeing what buyers are actually reading, sharing and searching. Look for a story that is both new (last 72 hours) and likely to be searched for in the weeks after.

| Where | How | What it tells you |
| --- | --- | --- |
| Google Trends | SerpApi engine `google_trends_trending_now` in market order: `geo=US`, `GB`, `AE`, then `DE` and `IN`; `google_trends` for interest in a candidate phrase over 7 days in the US and UK | What is spiking in search, and whether a phrase is rising |
| Google News | SerpApi engine `google_news`, queries across our services and sectors, rotating through them: "AI agents", "AI regulation", "supply chain technology", "manufacturing technology", "healthcare IT", "fintech regulation", "EV charging", "ERP", "cybersecurity breach", "cloud pricing", "SaaS", "proptech", "utilities technology" | Which stories the press is running with in each industry |
| Hacker News | `https://hn.algolia.com/api/v1/search?tags=front_page` (and `search_by_date?query=AI`) | What technical decision makers are reading and arguing about |
| Reddit | `https://www.reddit.com/r/<sub>/top.json?t=week` for r/artificial, r/OpenAI, r/LocalLLaMA, r/smallbusiness, r/Entrepreneur, r/startups, r/UKBusiness, r/dubai, r/IndianStartups (skip if blocked) | The real questions and frustrations people have, in their words |
| YouTube | SerpApi engine `youtube` with the candidate phrase | Whether people want this explained, and which angles get views |
| Google results | SerpApi `google` search for the phrase: "People also ask", related searches, top 10 | How people phrase the question, and how hard it is to rank |

Score each candidate quickly: is it new, is search interest rising, does it change a decision for our readers, and can we say something the top results do not? Pick the one that scores best on all four. Use the exact words people use on Reddit and in "People also ask" for headings and FAQs.

If nothing clears the bar today, do not publish a thin post. Instead, refresh the post that `_performance.md` lists as closest to page one (better title, clearer answer, new facts; the publish date stays), or skip the day and say so. Google treats lots of low-value pages as spam; one strong post beats three weak ones.

## Search, trends and what is working

Every post targets one search phrase (`keyword` in the frontmatter) that a buyer would actually type. Pick it like this:

1. **Read `content/blog/_performance.md` first** if it exists. The weekly SEO review writes it: which posts rank on Google and for what, which phrases are close to page one, and which topics to do next. Follow its "Next topics" and "Do not repeat" lists unless today's news is clearly bigger.
2. **Check demand.** Use the SerpApi connector: the `google_trends` engine for interest over the last 7 days in the US first, then the UK, and a normal Google search (`gl=us`) for the candidate phrase. Prefer a phrase with rising interest and buyer intent ("cost", "vs", "how to", "for small business", "pricing", "best way to") over a broad head term you cannot win ("artificial intelligence").
3. **Check the competition.** Look at the top 10 results. If they are all huge brands answering the exact phrase well, choose a more specific phrase (add the audience, the use case, a market such as "UK" or "UAE", or the year).
4. **Use the questions people ask.** The Google results include "People also ask" questions. Use the best two or three as FAQ questions, and phrase one H2 the way people search.
5. **Place it.** The keyword words must be in the title (near the start), the description, the first paragraph and ideally one H2 and the slug. The checker enforces the first three. Write naturally; never repeat the phrase just to repeat it.

Good post titles promise a specific answer: "What an AI chatbot costs a 50 person company in 2026", not "The future of AI chatbots".

### The snippet test (owner, 28 December 2026)

A searcher sees ten links that promise the same thing and picks one in about a second, from the title, the address and the description. Our posts usually hold something the others do not; the snippet must show it. Before publishing, the title and description together must pass all four:

1. **Their words.** The keyword phrase as people type it, near the start of the title.
2. **One specific number** from the post: a range, a count, a deadline or a share ("$40K to $180K", "814 entries", "3 days").
3. **What only we have.** Name the thing the top results lack, from the angle line you wrote while reading them: our own count, a worked example, a table, a checklist, a country.
4. **Who it is for or what they take away.** "for a 50 person company", "UK", "5 questions to ask your vendor".

Never promise more than the post gives; a title that wins the click and loses the reader hurts rankings and the AdSense review. Use Search Console's real queries for the page when they exist: if people search a post for a side question (Fireworks: data retention, GDPR, subprocessors), say in the snippet that the post answers it. For an existing post, change the title and description only when Search Console shows many impressions with a click rate under 1%, never twice inside 14 days, and never the date.

### Demand-led priorities (set 10 December 2026, from real data)

Search Console, 28 days to 7 December 2026: 53 clicks and 7,470 impressions, and only 75 of 145 pages earned any impressions. The blog carries the site. News posts spike and fade within about a week: the GPT-6.2 comparison had 3,165 impressions and 14 clicks, then interest moved on. Buyer posts hold steady impressions week after week: AI chatbot cost 237, healthcare cost 259, logistics cost 117. Daily visitors fall whenever a spike ends and nothing steady replaces it, so the mix leans toward steady demand:

1. **Trending days (Tuesday, Thursday) need an evergreen core.** Publish a news post only if a buyer will still search its core question in three months, for example breach notice duties or vendor contract terms. Otherwise write a buyer post from the list below. A story that only feeds a short spike is not worth the slot.
2. **Regional cost posts for our markets.** Google US autocomplete on 10 December 2026 suggests: "software development cost in dubai", "software development cost in uk", "app development cost in dubai", "app development cost in uae", "app development cost in uk", "app development cost in usa" and "app development cost in 2026". Each needs local rates and sources from that market (UAE, UK or US), never figures carried over from another country. One post per market at most, and only when the local rates, rules or taxes change the answer; a page with only the city changed is not published. These match our markets in priority order, which a general cost post cannot.
3. **Software cost accounting.** "software development costs capitalized or expensed", "software development costs tax treatment" and the 2025 US tax law changes rank high in autocomplete. Finance leads type these before they approve a build. Write from primary sources only (IRS guidance, the statute, FASB), say plainly that it is not tax advice, and link to the cost calculators.
4. **AI agent cost.** "ai agent cost per month", "ai agent cost comparison" and "ai agent cost vs salary" are buyer phrases. Use one as the week's single AI buyer post.
5. **Refresh before adding.** When a buyer post drops off page two for its head phrase, refreshing it with what the new page one has is worth more than a new post on a fresh phrase.

The weekly review should check these phrases with Trends and the US top 10, add the winnable ones to the backlogs, and say under NEEDS OWNER that directory listings (Clutch, GoodFirms) remain the biggest missing piece: AI answers and buyer searches quote those lists, and we are on none of them.

## When a post stalls or drops: risks and what to do

Rankings move every week. Treat each pattern below as a known risk with a set response, so nobody guesses. The weekly review names the pattern in `Close to page one` or `Post goals`, and the improvement it makes follows the matching row.

| What we see | Likely cause | What to do |
| --- | --- | --- |
| Position falls for the head keyword, but impressions keep rising | Google has filled the top 10 with a different kind of source (law firms, journals, official sites) for the short phrase, while it still shows our page for longer questions | Do not fight for the head term. Read the page's queries in `_search-console.md` under "Queries by page" and answer the four to six most frequent real questions as H3 questions, each with a direct first sentence and a named source. This is what we did for `ai-agent-liability` on 30 Nov 2026 |
| Many impressions, click rate under 1% | The title does not promise a verdict, or an AI Overview already answers the short query | Rewrite the title and description to promise the specific answer or number the searcher wants, then wait 14 days before judging. Never change the same title twice inside 14 days, because each change restarts Google's test |
| Ranks in the UK but not in the US | The US results reward US specifics | Add US figures, US rules and US examples where they are true and sourced. Do not add a US section padded with generic text |
| New post not ranking after 7 days | Too early, or not indexed | Do not run `site:` searches or ask for manual indexing (owner decision; Search Console data comes from the owner's assistant). Link to the post from two related posts that already get impressions. Judge rankings after 21 days, not before |
| Trending post fades after a week | News phrases die | Expected. Leave it, link it from the next post on the same theme, and refresh only if the story returns |
| Post loses ground to a newer competitor page | Fresher figures or a better table | Refresh the numbers from primary sources (publish date stays), add the missing table or worked example. Never copy their structure line by line |
| Thin or generic draft | No primary source, no worked example, no opinion | Do not publish it. A post needs at least one thing a reader cannot get from the first three results: our own model, a worked example, a primary document read in full, or a clear judgement with reasons |
| Measurement tool fails (SerpApi rate limit, Exa off topic, Bing off topic) | Plan limits or a bad query | There are two SerpApi connectors, Serpapi and SerpApi1, with the same tools: when one answers with a rate limit or an invalid key, repeat that search and the rest of the run on the other one, and say in the report which one you used. Run SerpApi searches in batches of about 10 with a short pause, put US and UK first so they are measured before any limit, and mark anything not measured as "not measured" rather than guessing. Search Console figures in `_search-console.md` outrank SerpApi checks when they disagree |

The same loop (real questions from Search Console, diagnose, fix with something original, publish and ping, wait, judge) runs for every post, but the fix and the waiting time depend on the type:

| Type | What to fix first when it stalls | What original thing it must carry | Judge after |
| --- | --- | --- | --- |
| Buyer (Mon, Wed, Fri) | Title promising the number or verdict; the buyer's exact questions as H3s; US figures if it ranks only in the UK; a first-step ending written for this post, and the matching calculator link | Real price ranges from named sources, a worked example, the questions to ask a vendor | 21 days, then every 14 days |
| Trending (Tue, Thu) | Nothing for the head news phrase; answer the follow up questions people still search a week later; link it from the next post on the theme | The primary document behind the news (filing, terms, official report) and what a business should do about it | 7 days for impressions; then leave it unless the story returns |
| Evergreen (Sat) | Missing subtopic or People also ask question; links out to the buyer posts it feeds | A checklist, mistakes list or method drawn from documented cases | 3 months |
| Signature (Sun) | Fresh numbers, a clearer chart or table, and a pitch to the trade outlet it names | Our own model or teardown that nobody else has published | 30 days for links and impressions |
| Calculators (/resources, /tools) | Title and FAQ around the exact phrase people search ("... calculator"), links from related posts | Working arithmetic with sourced figures; cost calculators end in a prefilled enquiry | 30 days |

Across all types, the Mix strategy lanes decide the topic, markets run in the order US, UK, UAE, Europe, India, Dhiraj T H is the only author, and no client names appear.

What makes Google and AI assistants choose our page over a generic one, in order of weight: it answers the exact question in the first sentence under the heading, it names and links the primary document (a regulation, a contract, a price page, an official report), it adds something original (our cost model, a worked example, a judgement with reasons), and it reads like one experienced person wrote it. Use the real questions from Search Console as headings, in the searcher's own words, before inventing any.

## Shape of a post

- **Angle**: what happened, whether it matters for the reader, and what we would do about it. Have an opinion. Say when the honest answer is "ignore this for now".
- **Length**: 1,000 to 1,600 words of body.
- **Opening paragraph**: the news and why the reader should care, in under 70 words. No scene setting.
- **Sections**: 4 to 7 H2 headings. Phrase at least two as the question a reader would type into a search box ("What does this cost a 50 person company?"). Open each section with a one or two sentence direct answer, then the detail. That is what AI answer engines quote.
- **Something concrete**: a worked example, a rough cost calculation, a short checklist, a comparison table, or a decision rule. Every post needs at least one.
- **Internal links**: at least two, written into sentences, to pages that genuinely help: the six `/services/...` pages (technology and engineering, AI and automation, product engineering and R&D, business and operating systems, growth and market enablement, implementation and delivery), the matching `/sectors/...` page for an industry post, `/what-it-costs`, `/build-vs-buy`, `/in-house-vs-agency`, `/products` (Prism, an independent read on a build or buy decision), `/resources/ai-production-readiness-checklist`, `/resources/ai-integration-cost-calculator` (link it from any post about AI cost or budgets), `/resources/software-development-cost-calculator` (any post about software cost, timelines or vendors), `/resources/roi-payback-calculator` (any post about ROI, business cases or automation savings), `/tools/break-even-calculator` (pricing, margins, when a product pays), `/tools/saas-metrics-calculator` (SaaS, subscriptions, churn, customer acquisition cost), `/tools/hourly-to-salary-calculator` (pay, wages, hiring, staffing), `/tools/contractor-vs-employee-cost-calculator` (hiring, freelancers, contractors, in-house vs outsourced teams), relevant `/insights/...` and earlier `/blog/...` posts.
- **Service and sector links (set 10 December 2026)**: the first `/services/...` link stays one of the six area pages, because it sets the closing box. After it, link the specific service page the post is about where one exists (the full list is on `/services`, for example `/services/ai-agent-development` or `/services/crm-and-erp-implementation`). For an industry post, link the sector page once, on a phrase that names that industry's buyers (for example "carriers, distributors and shippers" to `/sectors/supply-chain-logistics`), and add the post's slug to that sector's `posts` list in `src/content/sector-links.ts` so the sector page links back. Do not list sectors anywhere else: no sector lists in footers, boxes or general posts.
- **Sources**: link at least one source inline where the fact is used, and list 3 to 6 in the frontmatter. Only cite pages you actually opened.
- **Ending**: end on the practical next step for the reader. Do not add a summary section and do not write a sales pitch; the page template adds an enquiry box matched to the first `/services/...` page the post links to, so make that first service link the one the reader needs. Buyer posts finish with the first-step section from buyer rule 7.

## Easy to read, easy to act on

Write so a busy founder can skim it in two minutes and still get the point. No jargon, no heavy thinking required.

- One idea per paragraph, three or four sentences at most. The checker rejects paragraphs over 95 words.
- Average sentence under 22 words, and almost none over 38. Mix short and long.
- Everyday words: "use" not "utilize", "help" not "facilitate", "cost" not "total cost of ownership" unless you explain it.
- Spell out any acronym a non-engineer might not know the first time, for example "retrieval augmented generation (RAG)".
- Explain one technical idea with a concrete comparison from ordinary business life.
- Reading ease (Flesch) of 50 or more. The checker reports it.

## Visuals inside the post

Every post needs at least one visual so the main point lands at a glance. Use whichever fits the content, and never invent numbers for it:

- A Markdown table for comparisons.
- A `chart` block for a handful of numbers (horizontal bars, highlight the one that matters):

  ````
  ```chart
  { "title": "Monthly cost at 40% automation", "unit": "$", "data": [ { "label": "600 requests", "value": 188 }, { "label": "1,500 requests", "value": 545 } ], "highlight": 1, "note": "Our calculation from Zendesk's published pricing" }
  ```
  ````
- A `stats` block for two to four headline numbers, each with what it means:

  ````
  ```stats
  [ { "value": "$0.99", "label": "Zendesk's price per extra automated resolution" } ]
  ```
  ````
- A `steps` block for a short process or plan: `["First step", "Second step", "Third step"]`.
- A `flow` block for how something works or gets decided, as boxes joined by arrows (a row on desktop, a column on phones). Highlight the step that matters:

  ````
  ```flow
  { "title": "How a payment by an AI agent gets approved", "nodes": [ { "label": "Agent proposes payment", "note": "within its limit" }, { "label": "Rule check" }, { "label": "Person approves", "note": "above the set amount" } ], "highlight": 2 }
  ```
  ````
- A `compare` block for two to four options side by side, marking our pick and ending with a verdict (the format buyers act on):

  ````
  ```compare
  { "title": "Build, buy or hybrid", "options": [ { "name": "Buy", "tag": "Common jobs", "points": ["Live in weeks"] }, { "name": "Hybrid", "best": true, "points": ["Your logic stays yours"] } ], "verdict": "Hybrid for most mid-size teams" }
  ```
  ````
- A `timeline` block for dated events, mainly in teardowns: `{ "title": "How the outage unfolded", "items": [ { "when": "25 Nov, 09:10", "what": "Update pushed" } ], "highlight": 0, "note": "Source: the official incident report" }`.

All of these are drawn in code inside the page, not as image files: they load instantly, stay sharp, cost no downloads and are ours.

**Real pictures.** Add an image file when it shows something the reader cannot get from the text: one of our own calculators filled in with the post's example, a screen or a file you opened while researching, a chart from a public government report (with the source in the caption). Put the file in `public/blog-images/` and write `![what the picture shows, in plain words](/blog-images/name.png "Short label | Caption with the source")`. The label says what the picture is ("From the report: NISTA", "Worked example in our calculator") and the caption says what to notice. The page frames it like our charts. Crop to the part the reader needs, with no menus, footers or half lines. Place it right after the sentence it proves. Never use a stock photo or an AI-made picture as decoration, never copy an image from another company's site, and never show client data. Aim for one real picture in every new post. `scripts/blog-shot.mjs` takes both kinds (see the notes at its top; set CHROME to the browser path). The most useful picture is the exact official sentence a post relies on, highlighted, with "Highlight ours" in the caption. Reuse is allowed for US federal documents, GOV.UK and NCSC pages (say "Contains public sector information licensed under the Open Government Licence v3.0.") and European Commission pages ("© European Union, CC BY 4.0"). If no browser is available in the run, publish without the picture and write "Picture wanted: <page and sentence>" in the run report; the next catch up adds it.

**Value test before publishing.** Google's spam policy names "many pages without adding value" however they are made, and its AI guidance asks for manual fact checking. So each post must contain at least one thing none of its sources has: our own calculation, our own reading of a public data set, a decision rule with the working shown, or a comparison nobody has published. Name that thing in the run report as "Adds:". If there is no such thing, improve an existing post instead.

**Vary the shape.** Two posts in the same week must not share the same order of sections or the same section headings ("Questions to ask", "How much does"). Start from what this reader needs first: sometimes the number, sometimes the mistake, sometimes a worked example.

Which visuals each post type should carry:

| Post type | At least |
| --- | --- |
| Buyer | One `compare` (the options and our pick) or one `flow` (how the process runs), plus a table or chart of the real numbers |
| Signature | Two different kinds; a teardown includes a `timeline` from the official reports; a cost model includes a `chart` |
| Trending | One `flow`, `timeline` or `stats` that explains the news at a glance |
| Evergreen | One `steps` or `flow`, plus a table where things are compared |
| German and Spanish | The same as their type, with labels in that language |

Put the first visual within the first third of the post.

## Facts

- Never invent numbers, quotes, customers, case studies or results. Every figure must come from a source you opened, and say whose figure it is.
- Do not claim Talavishiraaj Groups did specific work for a named client. You may refer to the published case studies at `/case-studies`.
- If sources disagree, say so. If something is unconfirmed, say it is unconfirmed or leave it out.
- Dates: write "on 12 November" rather than "yesterday" or "this week", because the post will be read later.

## Persuasion and trust

What wins readers' trust, from the books in the owner's library (Sheridan's *They Ask You Answer*, Miller's *Building a StoryBrand*, Handley's *Everybody Writes*, Maslen's *Seductive Web Copy*, Krug and Ash on conversion) and from the pages that rank first for our buyers. Persuasion here means making a true case clearly, never inventing one.

1. **Answer the five things buyers want and firms avoid** (Sheridan): what it costs, what goes wrong (including the downsides of what we sell and when not to hire anyone), how options compare, what independent reviews and data say, and who is good at this, competitors included. Being open about weaknesses is the fastest way to be believed.
2. **The reader is the hero, we are the guide** (Miller): open with the reader's situation and what is at stake for them, in their words. Keep "we" for opinions and for the one sentence on how we can help; never boast.
3. **Specific beats impressive** (Handley, Maslen): a named source, a dollar figure, a date, a worked example or a real public case does more than any adjective. If a sentence could appear on any agency's blog, rewrite it with something only this post contains.
4. **Answer first, then earn the scroll**: the short answer settles the question; each section opens with its answer; tables and worked examples reward readers who keep going.
5. **Show the cost of getting it wrong, honestly**: overruns, failed go-lives and fines, from sources we opened. Stakes make a reader act; invented fear destroys trust.
6. **Proof without client names**: independent surveys, public filings, official reports, price lists and our own clearly labelled calculations. Never a testimonial, client or result we cannot point to.
7. **One small next step at a time** (Krug, Ash): the page offers a calculator and a one-line question before it asks for a call. Do not add extra calls to action inside the text; the page template places them where readers are.
8. **It should feel true because it is true**: confident where the evidence is strong, plain about what is uncertain, and every number traceable to its source.

## Voice

Write as the firm, in the first person plural, like a senior engineer who has shipped these systems explaining it to a smart client over coffee. Plain, specific, a little dry, confident about what we know and honest about what we do not.

Apply the humanizer rules (github.com/blader/humanizer, based on Wikipedia's "Signs of AI writing"). Draft first, then go through the draft and remove every one of these:

1. "Not X, but Y" contrasts and their variants ("It's not about X. It's about Y."). One per post at most.
2. One-line dramatic closers and fragments ("Let that sink in." "The result? Chaos.").
3. Aphorisms that sound deep and say nothing ("At its core, AI is about trust.").
4. Run-ups before the point ("Let's dive in", "Here's the thing", "Honestly?").
5. Arguing with an objection nobody raised.
6. Lists of three by reflex. Use two or four when that is what the content has.
7. Several sentences in a row starting the same way.
8. Em dashes and en dashes. Never use them. Use a full stop, comma, colon or brackets.
9. Stacked hedges ("may potentially", "could possibly").
10. The AI vocabulary: delve, tapestry, testament, landscape, realm, pivotal, crucial, robust, seamless, cutting-edge, game-changer, unlock, harness, elevate, empower, transformative, showcase, underscore, navigate, embark, myriad, moreover, furthermore. The checker lists the full set.
11. Inflated significance and stock closers ("This marks a new era", "The future looks bright", "Only time will tell").
12. Vague "-ing" tails ("..., highlighting the importance of...", "..., reflecting broader trends").
13. Borrowed authority ("experts say", "many believe") without naming who.
14. "Serves as", "stands as", "boasts" where "is" or "has" works.
15. Bold used for decoration, and bold labels at the start of list items.
16. Title Case Headings, emojis, and arrows. Use sentence case headings.
17. Chatbot residue ("Great question", "I hope this helps", "In conclusion").
18. A heading repeated in the first sentence under it.

Then read it aloud in your head. Vary sentence length: some short, some long. Keep the odd specific detail, aside or mild opinion that makes it sound like a person. Spelling: US English, "organization".

### What newsrooms do that we copy (measured 28 December 2026)

The owner asked us to learn from large newsrooms and from fameweb.in. We measured articles from December 2026: the BBC (2), Reuters, the Times of India (2), Hindustan Times (3) and fameweb's blog (5), and compared them with our 43 English posts. No tool can prove a text was written by a person, so we copy habits, not a label.

| Habit | Newsrooms | fameweb blog | Our posts (median) |
| --- | --- | --- | --- |
| Sentence length varies (spread against the average) | 0.37 to 0.68 | 0.34 to 0.51 | 0.48 |
| Sentences of 8 words or fewer | 0 to 14% | 6 to 27% | 15% |
| Named sources ("said", "according to") per article | 0 to 14 (BBC 7 and 14) | 0 | 3 |
| "You" per 1,000 words | 0 to 16 | 14 to 49 | 15 |
| Numbers per 100 words | 0.2 to 7.2 | 0 to 0.5 | 3.4 |
| Words per paragraph (web layout) | 21 to 24 on the BBC | 19 to 75 | 48 |

Our rhythm already matches the newsrooms. The gap is attribution: BBC and Reuters reports name who said or found almost every fact, and ours often state a figure with only a link. So:

1. **Lead with the news.** The first sentence says who did what, when, and the number that matters. The Times of India and Reuters open with a place or date and the actor; the BBC opens with the human effect.
2. **Name the source in the sentence.** "CISA added 22 entries on Wednesday, according to its catalog", not a bare figure with a link. A link proves it; the name in the sentence tells the reader why to trust it. The checker warns below 3.
3. **Quote people only from what they said in a source we opened**, word for word, short, with their name and role. Never invent or tidy a quote.
4. **Let a short sentence land after a big number or a turn.** The BBC does it often. The checker warns when under 5% of sentences are 8 words or fewer.
5. **Give the other side.** Hindustan Times and the Times of India add the company's response or the limit of the data ("Meta did not respond", "those percentages track capacity, not revenue"). Our version: say what a figure does not show.
6. **Describe the facts more than the reader.** Sales pages say "you" constantly; news says it almost never. Buyer guides may use "you", but over 30 per 1,000 words the checker warns.
7. **End on what happens next**, not a summary. Newsrooms end on the next date, ruling or step.

What fameweb shows, honestly: its newer posts open with a quick answer, admit when a figure is only a planning range and tell readers to mention a contact's post only if they read it. Copy those. Its older posts use "In today's digital age", "game changer" and "Unveiling", and one has a case study about an "XYZ Company". The checker now blocks placeholder cases and those phrases.

## Cover image

Every post gets a unique, animated cover automatically. It is drawn from the post's slug, title and first tag in the brand colors, and the same artwork is used on the blog cards, at the top of the post and as the social share image. There is nothing to design or upload.

The first tag is printed large on the cover, so make it a short topic word or two ("AI agents", "Cost", "Security", "Regulation").

You can steer the cover with an optional `cover` line in the frontmatter. Pick the motif that matches the story:

| motif | use for |
| --- | --- |
| network | agents, assistants, copilots, orchestration |
| bars | cost, pricing, spend, market numbers, earnings |
| shield | security, risk, privacy, safety, governance |
| grid | regulation, policy, standards, audits |
| flow | automation, workflows, integrations, operations |
| layers | data, RAG, knowledge, cloud, infrastructure |
| chip | chips, GPUs, compute, devices, inference |
| wave | models, LLM releases, voice, multimodal |
| orbit | strategy, market shifts, anything else |

Palettes: signal, ink, paper, ember, mint, night, sky, sand. Avoid using the same palette as the previous day's post, so the blog grid stays varied.

Covers are now specific to each post (since 2 December 2026). The cover code picks one of three layouts per post: a scene for the post's subject (taken from the title first: logistics, healthcare, factory, hardware board, law, security breach, data migration, chatbots, a comparison, ERP modules, a checklist, growth), the post's headline number set large (the first item of its first `stats` block), or bars drawn from its own numbers (its first `chart` block). So write a strong first `stats` item (a short value of 16 characters or fewer, such as "$35K to $550K+") and a real `chart`; they become the cover. To force one layout, add `layout: scene`, `layout: number` or `layout: data` inside `cover: { }`, for example when two recent posts would otherwise look alike.

## File format

File: `content/blog/<slug>.md`. The slug is the main search phrase, lowercase with hyphens, under 60 characters, no date in it.

```markdown
---
title: "60 characters or fewer, main search phrase near the start"
description: "110 to 160 characters. What the reader will learn, in plain words. Used as the search snippet."
date: 2026-11-14
author: Dhiraj T H
keyword: prebuilt ai agents vs custom
tags: [AI agents, Cost, Build vs buy]
cover: { motif: network, palette: signal }
answer: "35 to 75 words. The direct answer to the question the post is about, written so an AI assistant could quote it on its own."
faq:
  - q: "A question a buyer would actually ask?"
    a: "Two to four sentences that answer it directly."
  - q: "..."
    a: "..."
  - q: "..."
    a: "..."
sources:
  - title: "Publisher: page title"
    url: "https://..."
  - title: "..."
    url: "https://..."
  - title: "..."
    url: "https://..."
---

Opening paragraph...

## First section heading

...
```

Do not put an H1 in the body. Use `##` and `###` only.

## Publishing checklist (the daily routine follows this)

1. `git pull` on `main`, then `npm ci` if `node_modules` is missing.
2. Check the day in India time (`TZ=Asia/Kolkata date +%A`): Monday, Wednesday and Friday are buyer days, Tuesday and Thursday are trending, Saturday is evergreen and Sunday is the signature post (see the weekly rhythm). Read `content/blog/_performance.md` if it exists, then pick the topic and keyword and read the sources, following the rules above.
3. Write the post to `content/blog/<slug>.md` with today's date (India time).

   Catch-up and extra posts: when a missed day is made up later by hand, or an extra page such as a statistics page is added outside the daily slot, the post carries `catchup: true` in its frontmatter and the date it was actually published. A post with `catchup: true` does not count when the daily run checks whether today's post is already out, so the regular post for that day still goes out. Do not repeat a catch-up post's topic.
4. Fact check before anything else. Go through the post line by line, including the title, description, short answer, FAQ answers, chart and stats numbers. For every fact, number, date and name, confirm it against the source page you opened. Remove anything you cannot confirm. Check that every link opens, and use the final address: if a link redirects (`curl -s -o /dev/null -w "%{http_code} %{redirect_url}" <url>` shows 301 or 302), replace it with the address it redirects to.
5. Run `npm run blog:original -- content/blog/<slug>.md /tmp/sources` and rewrite every flagged passage until it says "Original" (see "Originality and our own angle"). Then run `npm run blog:check -- content/blog/<slug>.md`. Fix every ERROR and look at every warning. Repeat until both pass. Then reread the whole post once more against the voice rules; the checker cannot catch everything.
6. Commit only that file with the message `Blog: <title>` and push to `main`. Vercel publishes it in about two minutes.
7. Wait three minutes, check that `https://www.talavishiraajgroups.com/blog/<slug>` returns 200, then run `npm run blog:ping -- /blog/<slug>`.
8. If the Vercel build fails, revert the commit so the site stays up, and report why.
