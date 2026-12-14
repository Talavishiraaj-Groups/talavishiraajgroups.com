# Blog performance review: 2026-12-14

Weekly search and AI visibility review. Positions are what SerpApi (Google) and Exa returned on 14 December 2026 (India time). Search Console figures come from `_search-console.md` (last 28 days, 14 November to 11 December, read 13 December); they outrank SerpApi where the two disagree.

How to read the positions: Google returned 9 to 10 organic results per page through SerpApi's `google_light` engine. "Not in top 30" means we saw about 30 organic results over three pages and none was ours. "Not measured" means no result came back, almost always because SerpApi refused the call with "Rate limit exceeded" this week (see Tool notes).

## Summary

United States and United Kingdom first: none of the nine buyer, statistics and news posts we checked is in Google's US or UK top 19 to 30 for its head phrase, including this week's CRM cost model, the UK app cost post and the insurance cost post. Search Console still grows: 9,070 impressions and 58 clicks in 28 days (from 6,350 and 46), US impressions 3,149 (from 2,077) but only 8 US clicks, UK 527 impressions and 5 clicks. The click rate keeps falling (0.6%) because our impressions come from long questions that Google's AI answer handles first. The one bright signal on a buyer post: Exa returned /blog/pcb-design-cost first of ten for "pcb design cost" five days after it went live. AI visibility: Google showed an AI Overview for all 8 tracked questions checked (20 to 27) and named us in none; Exa named us for none of 3. SerpApi hit its rate limit after about 65 successful calls, so UAE, Germany, India, Bing, the German posts, the `site:` check, People also ask and most Trends checks are not measured this week. Improved this run: /blog/logistics-software-development-cost (US cost per mile figures from ATRI, Onfleet price recheck).

## Evening update: checks filled in on 14 December

SerpApi's first account stayed rate limited all day. These checks were run at about 21:30 IST on the second account (connector Serpapi1), with the same engines and settings. Where this section and the tables below disagree, this section is newer.

- UAE, Germany (English) and India, first page for the newest 4 (crm development cost, app development cost uk, nemesiis vulnerability, pcb design cost): we are not on page one in any of the 12 checks.
- Bing US, first 10 for the newest 6 (adds hashicorp breach, insurance software development cost): not in the top 10 for any.
- German posts: "ki schulungspflicht" not in the Google top 10 in Germany (top: banert-stb.de, ber-it.de, steuertutor.de), Austria (ots.at, kanzlei-neuendorff.de, digitalisierungsrecht.eu) or Switzerland (YouTube, artificialintelligenceact.ch, connective-digital.ch). "produkthaftungsgesetz 2026 software" and "produkthaftung ki software" (Germany): not in the top 10; LinkedIn posts and ResearchGate fill it. The Produkthaftung post earns its clicks on longer questions (Search Console position 8.9), not on these head phrases.
- `site:talavishiraajgroups.com/blog`: the first page returned 10 of our blog URLs (google_light returns one page only), so the blog is in Google's index; Search Console's 97 indexed pages remains the count to trust.
- Google Trends, 12 months, average weekly interest (weeks with any interest of 53):
  - Spain: verifactu 12.5 (53), kit digital 18.8 (53), factura electronica obligatoria 0.0 (1), desarrollo de software a medida 0.0 (0), cuanto cuesta un erp 0.0 (0).
  - Mexico: cfdi 4.0 66.9 (53), factura electronica 46.1 (53), desarrollo de software a medida 0.4 (3), cuanto cuesta una app 0.1 (2), erp para pymes 0.0 (1).
  - Germany: e-rechnung pflicht 33.9 (46), last four weeks 38, 87, 100, 74 (peaking ahead of 1 January); ki agentur 38.8 (50); software abschreibung 3.5 (12); individualsoftware kosten 0.0; erp einfuehrung kosten 0.0.
- People also ask and the US top 10 for the top 3 Monday buyer phrases (all show a Google AI Overview; we are not in the top 9 for any):
  - construction software development cost: "How much does construction software cost?", "How much does software development typically cost?". Top: scnsoft.com, reddit.com, planradar.com, yusmpgroup.com, constructioncoverage.com.
  - saas development cost: "How much does a SaaS cost?", "Is SaaS pricing dead?", "What is replacing SaaS?". Top: seedium.io, nustechnology.com, reddit.com, rorixtech.com, blackthorn-vision.com.
  - manufacturing software development cost: "How much does an ERP cost?", "What is the best ERP for manufacturing?". Top: intuites.com, codesclue.com, vegam.ai, yusmpgroup.com, trudosys.com.

What this changes for the writer:
- Saturday 19 December (Spanish): write Spanish idea 1, Verifactu for Spain. It has steady search interest every week; "desarrollo de software a medida" shows almost none in Spain or Mexico, so drop Spanish idea 2. A Mexico post on CFDI 4.0 is the strongest Spanish backup.
- E-Rechnung: German interest is at its yearly peak now. If a Thursday slot fits before 1 January, the English post on Germany's e-invoicing deadline (German idea 1) is timely.
- Monday buyer posts: answer the People also ask questions above as headings; Reddit ranks in two of the three top 5s, so add a short "what buyers on forums get wrong" section.

## Engines

- Client engine: off track on rankings, unchanged from last week. 0 of 9 head phrases on US or UK page one to three. The only buyer phrase Google shows on page one is "chatbot software quote" (293 impressions, position 9.5, 0 clicks) for /blog/ai-chatbot-cost-for-business. Healthcare cost earned 4 clicks. No enquiry data was available to this review.
- Traffic engine: growing. Impressions up 43% in a week (6,350 to 9,070), clicks 46 to 58, led by the GPT-6.2 comparison (3,674) and AI agent liability (1,243). The evergreen gap closed on 7 December with four catch-up pages (two statistics pages, technical debt, predictive maintenance); too early to judge them. No AdSense data was available to this review.
- Citation engine: one first. Exa returned our PCB design cost post first for its keyword (the first buyer post Exa has cited). Tracked questions: 0 of 8 in Google's AI Overview or top 10, 0 of 3 on Exa. AI answers keep quoting Clutch's $132,480 average and lists we are not on.

## Post goals

Type comes from the post's day (India time) and its content. "SC" is Search Console, 28 days to 11 December; page figures exist only for its top pages and the pages under "Queries by page". Buyer posts are judged after 21 days, trending after 7 days, evergreen after 3 months, signature after 30 days.

| Post | Date | Type | Lane | Its job | Verdict | Evidence, and fix for off track posts |
| --- | --- | --- | --- | --- | --- | --- |
| /blog/crm-development-cost | 13 Dec | Signature (cost model) | Sunday | Links, impressions, enquiries | Too early | One day old. Not in US or UK top 30. US page one is agency guides with ranges in the snippet (nextolive $24K to $360K, cisin, merehead); six new competitor pages since 11 Nov. Not returned by Exa. Judge 12 Jan |
| /de/blog/ki-schulungspflicht-artikel-4 | 12 Dec | German | Saturday (German) | Reach in DE, AT, CH | Too early | Two days old. Google DE, AT, CH not measured (rate limit) |
| /blog/app-development-cost-uk | 11 Dec | Buyer (decision, UK first) | Friday | Enquiries; position and clicks | Too early | Not in UK or US top 30. UK page one: teaminindia.co.uk, nexadevelopment.co.uk (14 Nov), weboook.co.uk (2 Oct), apponward, abbacus; nearly every snippet shows a pound range. Judge 1 Jan |
| /blog/nemesiis-cve-2026-142748 | 10 Dec | Trending | Thursday | Reach, citations | Too early | Not in US top 19 or UK top 20 (news, MSPs, Facebook, Reddit, all 3 to 5 days old). Not returned by Exa (Searchlight, Tenable, Sophos were). SC data ends 11 Dec. Judge on SC next week |
| /blog/pcb-design-cost | 9 Dec | Buyer (hardware) | Wednesday | Enquiries; position and clicks | Too early, on track for citations | Exa 1st of 10. Google: not in US or UK top 29 (board makers and price calculators: mainpcba, tech-sparks, ladyada, eazypcb, Quora). Judge 30 Dec |
| /blog/hashicorp-breach | 8 Dec | Trending | Tuesday | Reach, citations | Too early | Not in US or UK top 19 (Reddit, gbhackers, YouTube, MSSP Alert). Not returned by Exa (HashiCorp status page, BleepingComputer were). No SC page figures yet |
| /blog/insurance-software-development-cost | 7 Dec | Buyer (sector cost) | Monday | Enquiries; position and clicks | Too early | Not in US or UK top 30. Google has drifted the phrase to healthcare and HIPAA pages (stssoftware first in both); insurance pages sit 3 to 25. Exa returns insurance pricing pages (scnsoft, plus8soft), not ours. Judge 28 Dec |
| /blog/erp-implementation-statistics | 7 Dec | Statistics (catch-up) | Evergreen | Links, steady rankings | Too early | Not in US or UK top 28. US page one is roundups refreshed July to December 2026 (ERP Research 1 Nov, Prosci 3 Dec). Judge March 2027 |
| /blog/technical-debt-statistics | 7 Dec | Statistics (catch-up) | Evergreen | Links, steady rankings | Too early | Not in US top 10 or UK top 9; pages 2 and 3 not measured |
| /blog/technical-debt-cost | 7 Dec | Evergreen (catch-up) | Evergreen | Steady rankings | Too early | Not measured this week |
| /blog/predictive-maintenance-cost-savings | 7 Dec | Evergreen (catch-up) | Evergreen | Steady rankings | Too early | Not measured this week |
| /blog/microsoft-365-outage-teardown | 6 Dec | Signature (teardown) | Sunday | Links, trade pitch | Too early | No SC page figures. Not rechecked. Judge 5 Jan. A new Azure Storage outage on 13 to 14 Dec gives it a fresh hook: link it from Tuesday's post if that is the topic |
| /blog/freelance-developer-vs-agency | 4 Dec | Buyer (decision) | Friday | Enquiries | Too early | Not rechecked. Judge 25 Dec |
| /blog/bazaarvoice-third-party-data-breach | 3 Dec | Trending | Thursday | Reach, citations | Off track (expected) | No SC page figures. Row "Trending post fades after a week": leave it; Exa cited it on 7 Dec |
| /blog/erp-integration-cost | 2 Dec | Buyer (business systems) | Wednesday | Enquiries | Too early | Not rechecked. Judge 23 Dec |
| /blog/anthropic-encryption-post-quantum | 1 Dec | Trending (AI) | Tuesday | Reach | On track, fading | SC 814 impressions, 3 clicks, position 13.4; "anthropic encryption" 41 at 11.0. Fading as expected |
| /de/blog/produkthaftung-ki-software | 30 Nov | German | Monday slot | Reach in DE, AT, CH | On track | SC 289 impressions, 7 clicks (2.4%, the best click rate on the site), position 8.9. Germany 304 impressions, 7 clicks. SerpApi ranking not measured |
| /blog/ai-chatbot-cost-for-business | 29 Nov | Signature (cost model) | Sunday | Impressions, enquiries | On track for impressions, off track for clicks | SC 696 impressions, 0 clicks, 16.1; "chatbot software quote" 293 at 9.5. Row "Many impressions, click rate under 1%": the title was changed on 10 Dec, so judge it on 24 Dec and do not touch the title before then |
| /blog/logistics-software-development-cost | 27 Nov | Buyer (sector cost) | Friday | Enquiries | Off track | Not on US page one (cisin, octalsoftware 28 Apr, admiral-studios, a FlutterFlow forum thread); pages 2 and 3 and UK not measured. Was US 8 on 30 Nov. Row "Post loses ground to a newer competitor page". Improved this run |
| /blog/1password-breach | 26 Nov | Trending | Thursday | Reach | Off track (expected) | Row "Trending post fades after a week". Leave it |
| /blog/healthcare-software-development-cost | 25 Nov | Buyer (sector cost) | Wednesday | Enquiries | On track for impressions | SC 259 impressions, 4 clicks, 12.5. Retitled 6 Dec: judge 20 Dec, no changes before |
| /blog/data-migration-risks | 24 Nov | Trending | Tuesday | Reach | Off track (expected) | No SC page figures. Leave it; a UK public sector pensions spike (Capita, Guardian 13 Dec) could revive it, so link it from any pensions or Capita post |
| /blog/how-to-choose-a-product-development-firm | 23 Nov | Buyer (decision) | Monday | Enquiries | Off track | No SC page figures three weeks in. Row "New post not ranking after 7 days": one internal link added 7 Dec (hardware prototype); add a second from /blog/pcb-design-cost, and the owner should run URL Inspection |
| /blog/hardware-prototype-cost | 22 Nov | Buyer and signature | Sunday | Enquiries, links | Too early after the fix | SC 55 impressions, 2 clicks, 8.3. Improved 7 Dec; judge from 21 Dec. Not rechecked on SerpApi |
| /blog/erp-implementation-mistakes | 21 Nov | Evergreen | Saturday | Position over months | Too early | Improved 6 Dec. Judge from 21 Feb 2027 |
| /blog/how-to-measure-ai-roi | 20 Nov | Buyer | Friday | Enquiries | Off track | No SC page figures. Improved 6 Dec; judge 20 Dec |
| /blog/ai-agent-liability | 19 Nov | Trending | Thursday | Reach, citations | On track | SC 1,243 impressions, 5 clicks, 9.0; questions rank 2.2 to 8.2, head term 18.4. Row "Position falls for the head keyword, but impressions keep rising": add H3 answers for voice agent harm, third-party agent brand risk, a payment or journal entry released by an agent, and AI shopping agent fraud. Next free improvement slot |
| /blog/gpt-6-2-astra-vs-sol | 18 Nov | Comparison | Wednesday | Clicks | On track for impressions | SC 3,674 impressions, 15 clicks (0.4%). Consumer traffic; title changed 29 Nov did not lift clicks. Low priority |
| /blog/ai-agent-security-risks | 17 Nov | Trending | Tuesday | Reach | Off track | No SC page figures. Link it from the next AI security post |
| /blog/qwen4-max-for-business | 16 Nov | Trending | Monday | Reach | Off track (expected) | No SC page figures. Leave it |

## Rankings

| Post | Keyword | US | UK | UAE | Germany (English) | India | Bing (US) | Exa | Change since last week |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| crm-development-cost | crm development cost | not in top 30 | not in top 30 | not measured | not measured | not measured | not measured | not in top 10 | first check |
| app-development-cost-uk | app development cost uk | not in top 30 | not in top 30 | not measured | not measured | not measured | not measured | not in top 10 | first check |
| nemesiis-cve-2026-142748 | nemesiis vulnerability | not in top 19 | not in top 20 | not measured | not measured | not measured | not measured | not in top 10 | first check |
| pcb-design-cost | pcb design cost | not in top 29 | not in top 29 | not measured | not measured | not measured | not measured | 1st | first check |
| hashicorp-breach | hashicorp breach | not in top 19 | not in top 19 | not measured | not measured | not measured | not measured | not in top 10 | first check |
| insurance-software-development-cost | insurance software development cost | not in top 30 | not in top 30 | not measured | not measured | not measured | not measured | not in top 10 | first check |
| erp-implementation-statistics | erp implementation statistics | not in top 28 | not in top 28 | not measured | not measured | not measured | not measured | not measured | first check |
| technical-debt-statistics | technical debt statistics | not in top 10 | not in top 9 | not measured | not measured | not measured | not measured | not measured | first check |
| logistics-software-development-cost | logistics software development cost | not in top 9 | not measured | not measured | not measured | not measured | not measured | not measured | was outside US top 29 on 7 Dec |

German posts: "ki schulungspflicht" (DE, AT, CH) and "produkthaftungsgesetz 2026 software" (DE) not measured (rate limit). Search Console: the Produkthaftung post holds position 8.9 with 7 clicks. Spanish posts: none published yet.

Notes:
- Google's `google_light` results carry no AI Overview data, so AI Overviews on ranking queries are not measured this week.
- News phrases (NemesIIS, HashiCorp) are owned by pages 1 to 7 days old from MSPs, security vendors, news sites, Reddit, Facebook and YouTube; UK results favour .co.uk MSPs.
- "erp implementation statistics" in the UK is mostly market size reports (Acumen, KD Market Insights), a mismatch with what our page offers.

## By market

- United States: 0 of 9 head phrases in the US top 9 to 30. Search Console: 3,149 impressions (from 2,077), 8 clicks (from 9), position 11.3. US impressions come from long questions and the GPT-6.2 comparison. Best next move: US specifics in buyer posts (done for logistics today with ATRI cost per mile) and the US decision phrases in the Buyer backlog.
- United Kingdom: 0 of 8 in the UK top 9 to 30, including the UK-first app cost post (three days old). Search Console: 527 impressions (from 362), 5 clicks. UK page one for cost phrases is .co.uk agencies with pound ranges dated October and November 2026. Next UK-first Friday is 25 December: "software development cost uk".
- United Arab Emirates: rankings not measured (rate limit). The UAE is not in Search Console's top 10 countries. Visibility questions 24 and 25 (UAE) are agency pages plus two directories (DesignRush, SuperbCompanies). The Azure Storage outage of 13 to 14 December hit UAE North and UAE Central, a Gulf angle for Tuesday.
- Europe, including German posts: German rankings not measured. Search Console: Germany 304 impressions and 7 clicks (from 186), almost all from the Produkthaftung post; Netherlands 260 impressions, 3 clicks. The KI-Schulungspflicht post went live 12 December.
- Latin America and Spain (Spanish posts): no Spanish post exists yet; the first is due Saturday 19 December. Spain and Mexico Trends not measured this week.
- India: rankings not measured. Search Console: 756 impressions, 15 clicks, position 10.2 (clicks include the team's brand searches). No action.

## Visibility check

Questions 20 to 27 of `_visibility.md` (next in rotation after last week's 12 to 19; the 13 December comeback row checked question 28 in AI Mode only), one Google search each (US, UK for 22, UAE for 24 and 25), plus Exa for 21, 26 and 27.

- AI Overview shown: 8 of 8 (full references loaded for 22, 23 and 27 only).
- Us in the AI Overview or top 10: 0 of 8. Exa: 0 of 3.
- Who is named instead: manufacturing software (23) AI Overview names RoviSys, Flexware, Itransition, Orases, Bits Orchestra, Tech.us and Teamvoy; fintech UK (22) names SDK.finance, Andersen and DeepInspire; custom software cost (27) says $15K to $500K+ and quotes Clutch's average of about $132K, citing elearningevolve, GainHQ, Shimira IT, Vortex, BD Emerson and a LinkedIn Pulse post. Exa for "independent advice on build vs buy" named Scrums.com, Alvoris, Two Clouds, Umbrex, Avasant and others that state "no reseller agreements" outright.
- Worth noting: for "independent advice on build vs buy software" (26) Google's top 10 has no advisory firm at all (Reddit r/EnterpriseArchitect first, then guides from Medium, Splunk, Thoughtworks, CIO.com). That is exactly what Prism and /build-vs-buy offer.
- Best new list or directory target: SuperbCompanies' "Top 30 Healthcare Software Development Companies in the UAE" (https://superbcompanies.com/categories/healthcare-software-development-companies-in-the-uae/), an independent directory on Google UAE page one, with categories for other services too. Then DesignRush UAE ecommerce agencies (https://www.designrush.com/agency/ecommerce/ae) and the Umbrex consultant marketplace for build vs buy assessments.

## Close to page one

No post is within reach of page one on SerpApi this week. By Search Console position, buyer posts first:

1. /blog/hardware-prototype-cost: SC 8.3 (55 impressions, 2 clicks). Improved 7 Dec; wait until 21 Dec.
2. /blog/ai-chatbot-cost-for-business: "chatbot software quote" at 9.5 (293 impressions, 0 clicks). Title changed 10 Dec; judge 24 Dec (row "Many impressions, click rate under 1%").
3. /blog/prebuilt-ai-agents-vs-custom: SC 10.1 (275 impressions, 2 clicks). Improved 6 Dec; wait.
4. /blog/healthcare-software-development-cost: SC 12.5. Retitled 6 Dec; judge 20 Dec.
5. /blog/logistics-software-development-cost: was US 8 on 30 Nov; not on US page one today. Its planned refresh date was 14 Dec, so it is the one post improved this run.
6. Trending: /blog/ai-agent-liability at 9.0 with questions at 2 to 8; next in line for the H3 question fix.

## Not indexed yet

The `site:talavishiraajgroups.com/blog` search was refused twice (rate limit), so it is not measured. Search Console (13 December): 97 pages indexed (from 79 on 30 November), 26 not indexed, "discovered but not indexed" 0; the 19 "crawled but not indexed" are mostly .md copies, images and the RSS feed, which carry noindex. Posts with no Search Console page figures yet: /blog/how-to-choose-a-product-development-firm (three weeks old; owner should run URL Inspection) and everything from 7 December onward (Search Console data ends 11 December).

## Market patterns

Google top 10 and AI Overviews for the pattern phrases could not be pulled (rate limit). These come from Exa, Google autocomplete and the pages we opened, plus the ranking pages above.

1. Year stamped agency guides with a range in the first sentence are universal. Of 8 "custom software development cost" pages Exa returned, 7 carry "2026" in the title; all 8 "AI agent development cost" pages do. Ranges run from $15K to $6M+. Google's AI Overview for custom software cost quotes Clutch's $132,480 average, and nearly every page recycles it with GoodFirms' $30K to $100K.
2. The new bar is showing your sources and admitting vendor bias. BD Emerson's custom software cost guide (11 October 2026, about 3,000 words, 6 tables, named author with a bio) cites 16 sources, 11 of them primary (BLS, Federal Register, FAR, DORA), and works seven examples, including an insurer portal at $1.32M to build and $1.91M to $2.31M over three years. Goodtaco titles its page "7 sources compared". Hristov says its own ranges are "not neutral benchmarks". Our posts already cite primary sources; adding a named, worked total cost over three years is the gap to close.
3. Run cost sits next to build cost on every strong AI agent page: 15% to 30% of the build a year (Solulab), year one at 1.4 to 1.8 times the build quote (Tenfold), $500 to $15K+ a month (DestiLabs). Apptycoons (about 4,500 words, 10 tables) works token costs at list prices.
4. New agency pages keep arriving: six new CRM cost pages since 11 November, three new UK app cost pages since October. A buyer post needs a standing reason to be chosen: a calculator, primary numbers nobody else has, an honest date.
5. Regional variants are live demand: autocomplete suggests "custom software development cost in india / usa / dubai / australia" and "ai agent development cost in usa".

## Lessons from our posts

- Exa (and the assistants built on similar indexes) can cite a buyer post within days even when Google keeps it off page three: PCB design cost is first on Exa and outside Google's top 29. Specific, sourced cost pages serve the citation engine before the client engine.
- Google drifts short cost phrases to adjacent intents: "insurance software development cost" now shows healthcare and HIPAA pages, "pcb design cost" shows board fabrication, "erp implementation statistics" in the UK shows market size reports. Our posts answer the literal phrase; Search Console questions will show which longer phrases we can actually win.
- German posts keep the best click rate (2.4%) on the fewest impressions.
- Long questions keep ranking 2 to 8 (liability) while head terms sit at 18 to 26.

## Topic mix

Last 14 days (30 November to 13 December): 18 posts. By lane: Monday buyer 1 (insurance; 30 Nov was the German Produkthaftung post), Wednesday buyer 2 (ERP integration cost, PCB design cost), Friday buyer 2 (freelance vs agency, app development cost UK), Tuesday trending 2 (Anthropic encryption, HashiCorp), Thursday trending 2 (Bazaarvoice, NemesIIS), Sunday signature 2 (Microsoft 365 teardown, CRM cost model), German 2 (Produkthaftung, KI-Schulungspflicht), evergreen and statistics catch-ups 4 (7 Dec), Saturday 5 Dec missed.

AI-led: 2 to 3 of 18 (Anthropic encryption, KI-Schulungspflicht; the Produkthaftung post covers AI and software), 11% to 17%, well inside the one-third limit. Next week can carry two AI-led posts: Tuesday (EU AI Act enforcement, if not the Azure outage) and one AI buyer post (AI agent cost per month vs salary). Lean toward: Monday construction cost (new sector), Wednesday business systems (16 Dec, after the PCB hardware week), Friday 18 Dec US decision post (11 Dec was UK first), Saturday 19 Dec the first Spanish post, Sunday 20 Dec a benchmark from public data.

## Buyer backlog

Interest is Google Trends, 12 months to 14 December 2026, average weekly interest (0 to 100, relative within each call of five phrases), then weeks with any interest out of 53. Top 10 and People also ask were not measured this week (rate limit); "why winnable" comes from Exa results (not Google positions) or last week's Google check where stated. Search Console has no buyer query that maps to an uncovered topic; its buyer queries ("chatbot software quote", "ai chatbot cost") belong to the chatbot post.

Monday (sector cost or choice):

1. construction software development cost
   - Sector: construction and infrastructure. Market: United States.
   - Interest: US 21.9 (18 of 53 weeks); UK 0.
   - Why winnable (Exa): agency pages only with contradictory ranges and almost no sources: YuSMP (21 Sep 2026, $50K to $500K+), Digital Heroes ($80K to $500K+, cites one 2022 MIT CISR study), GMTA, an Appinventiv page first published 2024, IMG Global ($8K to $15K). A sourced worked example with real construction accounting integrations (Sage 300 CRE, Viewpoint) would stand out.
   - People also ask: not measured; check before writing.
   - Leads to: /sectors/construction-infrastructure, /what-it-costs, /resources/software-development-cost-calculator.
2. saas development cost (kept)
   - Sector: SaaS. Market: United States.
   - Interest: US 19.8 (30 of 53); UK 1.9 (1 of 53).
   - Why winnable: last week every result was an agency with a range; check the top 10 before writing.
   - Leads to: /sectors/saas, /tools/saas-metrics-calculator.
3. manufacturing software development cost (kept)
   - Sector: manufacturing. Market: United States.
   - Interest: US 6.0 (6 of 53, with 14 and 15 in the two weeks before this one); UK 0.
   - Why winnable: agencies only; Vegam's ranking page shows no figures (7 Dec check).
   - Leads to: /sectors/manufacturing, /services/technology-and-engineering.
4. real estate app development cost (kept)
   - Sector: real estate and proptech. Market: United States.
   - Interest: US 8.9 (7 of 53, none in the last 8 weeks); UK 0. Weakest; check the top 10 first.
   - Leads to: /sectors/real-estate-proptech.

Wednesday (product engineering and hardware, or business systems; 16 Dec is a business systems week):

5. software maintenance cost (kept; the strongest buyer phrase measured)
   - Business systems. Market: United States, then United Kingdom.
   - Interest: US 46.1 (51 of 53); UK 19.6 (15 of 53).
   - Why winnable: Eltex's guide is strong (7 Dec check), but most rivals have neither tables nor sources; our technical debt pages give a natural cluster.
   - People also ask (7 Dec): "How much should a maintenance cost?", "What is the typical yearly maintenance fee for software?"
   - Leads to: /services/legacy-system-modernization, /what-it-costs; link /blog/technical-debt-cost.
6. erp implementation cost
   - Business systems. Market: United States.
   - Interest: US 9.4 (34 of 53); UK 1.2 (1 of 53).
   - Why winnable: on 7 Dec Google read "erp integration cost" as this phrase (NetSuite, ERP Focus, Itransition); our ERP statistics and mistakes pages give a cluster. Check the top 10 first.
   - Leads to: /services/crm-and-erp-implementation; link /blog/erp-implementation-mistakes.
7. medical device development cost
   - Product engineering and healthcare. Market: United States.
   - Interest: US 1.8 (11 of 53); UK 0.
   - Why winnable: harder. Exa shows strong pages (OVA Solutions calculator, Complizen citing the 2010 Stanford survey). Our angle: engineering plus IEC 62304 software for a connected Class II device, with FDA FY2027 510(k) fees ($28,653, or $7,163 for a small business; open the FDA MDUFA page to confirm).
   - Leads to: /services/product-engineering-and-rd, /sectors/healthcare.

Friday (decision posts; 18 Dec US, 25 Dec UK first):

8. outsourcing software development (in-house vs agency vs offshore)
   - Market: United States.
   - Interest: US 51.0 (49 of 53); UK 3.5 (4 of 53).
   - Why winnable: not checked on Google this week; Exa results are vendor pages. Narrow it ("outsourcing software development cost vs in-house") and check the top 10 first.
   - Leads to: /in-house-vs-agency, /tools/contractor-vs-employee-cost-calculator.
9. ai agent cost per month vs salary (the week's one AI buyer post)
   - Market: United States and United Kingdom.
   - Interest: "ai agent cost" US 41.4 (53 of 53), UK 48.3 (48 of 53); "ai agent cost per month" US 3.2 (12 of 53), UK 2.0.
   - Why winnable (Exa): every result is a vendor selling its own agent (SPIRITT 13 Oct, Bushe, BeAWhale, Founderr), all reusing the BLS figure of $46.89 per hour worked; nobody shows a neutral build plus run plus review cost against loaded salary.
   - Leads to: /services/ai-agent-development, /resources/ai-integration-cost-calculator; link /blog/prebuilt-ai-agents-vs-custom.
10. software development cost uk (UK first, 25 Dec)
    - Market: United Kingdom.
    - Interest: UK 2.7 (8 of 53); US 0.8 (23 of 53). A demand-led priority from Google autocomplete.
    - Why winnable: keep it apart from /blog/app-development-cost-uk; use UK day rates and pounds. Top 10 not checked.
    - Leads to: /what-it-costs, /resources/software-development-cost-calculator.
11. offshore software development, India vs nearshore (UK first)
    - Market: United Kingdom, then United States.
    - Interest: "offshore software development" US 18.2 (39 of 53), UK 2.9 (3 of 53).
    - Why winnable: on 7 Dec Reddit was first and every other result was a vendor pitching nearshore; nobody compares India and nearshore from a neutral seat.
    - Leads to: /in-house-vs-agency, /services/implementation-and-delivery.
12. software development costs capitalized or expensed
    - Market: United States.
    - Interest: US 0.1 (2 of 53); the case rests on autocomplete, not Trends volume.
    - Why winnable: Exa returns accounting firms (PwC, KPMG, Crowe) and FASB ASU 2025-06; nobody writes the buyer's budget view (Section 174A: domestic development deductible, foreign development amortized over 15 years). Primary sources only; say it is not tax advice.
    - Leads to: /what-it-costs, /build-vs-buy.

Dropped after Trends: fintech app development cost (US 1.3), ecommerce website development cost (US 1.2), iot development cost (US 0.2), embedded software development cost (0), fixed price vs time and materials (0), bespoke software development cost (0), mvp development cost (US 0.7). Edtech, EV charging and property management not measured.

## Evergreen backlog

One Trends call, 12 months, so these compare directly; each had interest in 53 of 53 weeks in the US. All five fell to single digits in the last 8 weeks, in line with the US step down the guide describes. Top 10 not checked.

1. data governance: US 31.3, UK 21.9. A checklist for a mid-size company. Links /blog/data-migration-risks.
2. api integration: US 31.3, UK 13.3. How it works and common mistakes. Links /blog/erp-integration-cost.
3. software testing: US 30.8, UK 14.2. What testing a buyer should demand in a contract. Links /blog/technical-debt-cost and the software maintenance cost post when it exists.
4. digital twin: US 25.2, UK 11.1. Manufacturing angle. Links /blog/predictive-maintenance-cost-savings, /sectors/manufacturing.
5. edge computing: US 8.4, UK 3.2. Weakest. Links /sectors/iot-connected-devices.

## Signature ideas

Sunday 20 December is week 3: a benchmark or research piece built from public data.

1. UK government major projects: how ICT and transformation projects are rated (strongest; UK first). Data opened: the NISTA Major Projects Annual Report 2025 to 2026 (https://www.gov.uk/government/publications/nista-major-projects-annual-report-2025-26) and its CSV (https://assets.publishing.service.gov.uk/media/6a4fb28da6586e258d371bfd/NISTA_Major_Projects_Annual_Report_2025-2026_Data.csv): 189 projects, 22 ICT and 61 transformation; delivery confidence Amber 51, Red 24, Green 6, 91 blank. Compute the rating mix by category, planned durations, in-year variance and whole life cost. Find out why 91 ratings are blank before writing. Trade outlet: Computer Weekly or UKAuthority.
2. FDA 510(k) review times for software and AI devices. Data: the openFDA 510(k) API (https://api.fda.gov/device/510k.json, last updated 30 Nov 2026), with date received and decision date. Compute median and 90th percentile days by panel and for software heavy product codes, 2021 to 2026. Feeds buyer item 7. Trade outlet: MedTech Dive or MD+DI.
3. US federal IT investments: cost and schedule variance by agency, from the IT Dashboard data feeds (https://itdashboard.gov/data-feeds; not yet downloaded). Trade outlet: FedScoop or CIO Dive.

## German ideas

The next German Saturday is 9 January (the 5th Saturday rule gives none in December after the 12th). Google Trends for Germany: see the evening update (e-rechnung pflicht at its yearly peak).

1. E-Rechnung Pflicht 2027: what changes on 1 January and what your ERP must do. From the Federal Finance Ministry FAQ (page dated 30 November 2026, read through Exa; the direct fetch returned 503): from 1 January 2027 businesses can no longer choose paper or PDF over an e-invoice, except issuers with prior year turnover of 800,000 euros or less, who may continue until the end of 2027. Open the BMF letter of 15 October 2026 before writing. Because 9 January falls after the deadline, consider an English Thursday post on it before 1 January. Twin: erp-integration-cost.
2. Individualsoftware Kosten und Abschreibung (_german-keywords.md item 4), with the official BMF guidance on software useful life. Alternative: KI-Agentur beauftragen (Trends Germany 49.0, 52 of 53 weeks on 7 Dec).

## Spanish ideas

The first Spanish Saturday is 19 December. Trends for Spain and Mexico: see the evening update (verifactu steady; desarrollo de software a medida near zero).

1. Factura electrónica obligatoria y Verifactu: qué software necesita su empresa y cuándo (Spain). Real Decreto-ley 43/2026 (BOE, 25 November 2026) moves the deadline for adapting invoicing software (Verifactu) to 6 October 2028 for all taxpayers; mandatory B2B e-invoicing under RD 238/2026 starts 6 October 2027 for businesses above 8 million euros turnover and 6 October 2028 for the rest; the decree-law still awaits ratification. Sources: the AEAT note (https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html, updated 10 Dec 2026); open both BOE texts before writing. Timely and practical; links /blog/erp-integration-cost.
2. Desarrollo de software a medida: precio para empresas en España (kept). Trends Spain spiked to 100 in late November (12 month average 3.0); Mexico 0.3. Sources: published Spanish rate surveys, opened at write time.

## Next topics

Tuesday (AI or technology), Thursday (non-AI sector news). Check every fact on the primary source before writing. Trends and People also ask for these were not measured (rate limit); the phrases come from Google autocomplete.

1. Tuesday 15 Dec: the Azure Storage outage of 13 to 14 December, and how to choose regions and failover for a mid-size workload (US, UK and UAE).
   - Keyword: "azure outage" (autocomplete: "azure outage today", "azure outage status", "azure outage history").
   - Why now: trending in the US ("microsoft outage", 5K searches) and GB ("microsoft azure outage", up 700%). Azure's status page (last updated 02:40 UTC 14 Dec) says it began about 17:30 UTC on 13 Dec across several regions including UAE North and Central, UK South and West and US regions, traced to failing host agents after a possible software or configuration change, with no sign of a cyberattack.
   - Primary source: https://azure.status.microsoft/en-us/status (and the post-incident review at /status/history/ when published).
   - Angle: architecture (paired regions, failover that can lose data), not SLA credits, which the 6 Dec Microsoft 365 teardown covered; link that post.
   - Leads to: /services/technology-and-engineering. Alternative (the week's AI slot): EU AI Act enforcement against model providers (Commission enforcement page https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act; Reuters 11 Dec), linking /blog/ai-agent-liability.
2. Thursday 17 Dec: EU Cyber Resilience Act, one year to the main deadline (Europe first, then US makers who sell in the EU; non-AI).
   - Keyword: "cyber resilience act requirements" (autocomplete: "cyber resilience act timeline", "24 hour deadline", "certification").
   - Why now: main obligations apply 11 December 2027; reporting duties (24 hour early warning, 72 hour notification) have applied since 11 September 2026. IoT Insider (11 Dec) reports a ONEKEY survey of 200 German industrial firms: 30.7% have taken no action.
   - Primary sources: https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act and https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
   - Leads to: /sectors/iot-connected-devices, /services/product-engineering-and-rd; link /blog/pcb-design-cost and /blog/hardware-prototype-cost. Alternative: HIPAA Privacy Rule final rule (Federal Register 19 Nov 2026, compliance by 19 July 2027), keyword "hipaa changes 2027".

## Do not repeat

Covered in the last 30 days:
- CRM development cost (13 December 2026).
- KI-Schulungspflicht nach Artikel 4, German (12 December).
- App development cost UK (11 December).
- NemesIIS vulnerability and old ASP.NET apps (10 December).
- PCB design cost (9 December).
- HashiCorp breach (8 December).
- Insurance software development cost (7 December).
- ERP implementation statistics, technical debt statistics, technical debt cost, predictive maintenance (7 December, catch-ups).
- Microsoft 365 outage teardown (6 December).
- Freelance developer vs agency (4 December).
- Bazaarvoice third party data breach (3 December).
- ERP integration cost (2 December).
- Anthropic encryption and post-quantum (1 December).
- Produkthaftungsgesetz for AI and software, German (30 November).
- AI chatbot cost for business (29 November).
- Logistics software development cost (27 November).
- 1Password breach (26 November).
- Healthcare app development cost (25 November).
- Data migration risks and Capita (24 November).
- How to choose a product development firm (23 November).
- Hardware prototype cost (22 November).
- ERP implementation mistakes (21 November).
- How to measure AI ROI (20 November).
- AI agent liability (19 November).
- GPT-6.2 Astra vs Sol (18 November).
- AI agent security risks (17 November).
- Qwen4-Max for business (16 November).

## Phrases people use

Reddit returned HTTP 403 again and People also ask failed (rate limit). Wording below is from Google autocomplete (US), Search Console and Hacker News.

- "azure outage today" / "azure outage status" / "azure outage history" / "azure outage reddit"
- "cyber resilience act timeline" / "cyber resilience act 24 hour deadline" / "cyber resilience act certification"
- "hipaa updates 2027" / "hipaa privacy rule changes 2027" / "hipaa security rule changes 2027"
- "eu ai act high risk ai systems" / "eu ai act annex iii" / "eu ai act summary"
- "custom software development cost in dubai" / "custom software development cost in usa" / "custom ai software development cost"
- "ai agent development cost in usa" / "ai voice agent development cost" / "ai sales agent development cost"
- "deloitte data breach 2026" / "cyber incident response plan template uk"
- Search Console: "chatbot software quote", "chatbot agency pricing", "who provides agent liability consulting for businesses launching autonomous payment agents"
- Hacker News: "Companies got workers to use AI. Now they're wondering where the return is"; "Who's Liable for AI?"; "AI agent cracks HDMI's HDCP 2.x encryption with keys from 303 monitors" (466 points)

## Post improved this week

/blog/logistics-software-development-cost: was US 8 on 30 November, outside the US top 29 on 7 December and not on US page one today; its refresh was scheduled for 14 December (title last changed 30 November). Row followed: "Post loses ground to a newer competitor page" (refresh numbers from primary sources, add the missing worked table). Changes:
- New section "What is logistics software worth to a US carrier?" with ATRI's 2025 figures (15 July 2026 release: $2.336 a mile on average, a record; truckload and refrigerated operating margins below 1 percent) and our labelled table of what cutting 1 percent of miles saves at 1, 5 and 10 million miles a year ($23,360, $116,800, $233,600), linked to the ROI and payback calculator. This adds US specifics and a primary source the new agency pages lack.
- Onfleet pricing rechecked on 14 December: Scale still starts at $1,349 a month, now described as 5,000 completed deliveries; text messages billed at $0.013 per US segment. Wording updated in the text and FAQ.
- Trimmed elsewhere to stay inside the word limit. ATRI added to sources; `updated: 2026-12-14`. Title, slug, date and author unchanged. Judge from 28 December.

## Tool notes

- SerpApi: about 97 calls attempted across all steps, about 65 succeeded: rankings 40 of 48, visibility 9 of 10, trend radar 3 of 14 (trending now US, GB, AE), backlogs 12 of 23 (all Trends), plus 1 of 2 extra rechecks. From roughly the 40th ranking call onward SerpApi answered "Rate limit exceeded" and kept doing so after waits of up to 5 minutes, across google, google_light and google_trends. Steps 3 and 3b used 59 attempts, under the 80 limit.
- Not measured: UAE, Germany (English) and India first pages; all Bing checks; German posts in DE, AT and CH; the `site:` check; logistics US pages 2 and 3 and all UK; technical debt statistics pages 2 and 3; AI Overview references for visibility questions 20, 21, 24, 25 and 26; all People also ask; Trends for the six trend radar topics, for fintech, edtech, EV charging and property management, and for Germany, Spain and Mexico; Google top 10 for the backlog and pattern phrases.
- Substitutes used and labelled: Exa (about 21 searches), Google autocomplete, Google News RSS, Hacker News Algolia, WebFetch. Reddit 403. Direct Google Trends 429.
