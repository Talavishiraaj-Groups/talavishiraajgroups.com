import type { ServiceDepth } from './types';

export const growthDeliveryDepth: Record<string, ServiceDepth> = {
  'seo-and-aeo': {
    scope: [
      { title: 'How many buyer questions to cover', text: 'A business with five services in one country needs fewer pages than one serving several sectors and regions. The list of tracked buyer questions sets the content plan.' },
      { title: 'The state of the current site', text: 'A site with crawl errors, slow pages or missing structured data needs technical work before content can perform.' },
      { title: 'How competitive the searches are', text: 'Some buyer questions are contested by large publishers and vendors. Those take longer and need stronger pages and outside mentions.' },
    ],
    steps: [
      { title: 'Where you stand today', text: 'We record where you appear today across Google, AI Overviews, Bing, Copilot, Perplexity and ChatGPT for the questions your buyers ask.' },
      { title: 'Technical fixes', text: 'Crawl errors, speed, structured data, sitemaps, IndexNow and crawler access for AI assistants are fixed first.' },
      { title: 'Answer pages', text: 'Service and article pages are written or rewritten to answer buyer questions directly, with sources for any figures.' },
      { title: 'Mentions and reporting', text: 'We target the lists, directories and communities AI answers cite, and report monthly from Search Console and Bing Webmaster Tools.' },
    ],
    deliverables: [
      'A tracked list of buyer questions with your position on each surface',
      'Technical SEO fixes, structured data and AI crawler access',
      'New and improved pages written as direct answers',
      'A target list of directories and publications to appear in',
      'Monthly reporting from Search Console and Bing Webmaster Tools',
    ],
    mistakes: [
      { title: 'Chasing traffic instead of buyers', text: 'Broad informational traffic looks good in reports but rarely becomes enquiries. Target the questions buyers ask before they hire.' },
      { title: 'Ignoring Bing', text: 'Bing results feed Copilot and other AI assistants. Skipping Bing Webmaster Tools leaves those surfaces to chance.' },
      { title: 'Expecting results in weeks', text: 'Search results settle over months. Plan for steady work rather than a single push.' },
    ],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Technical fixes can show within weeks. New pages usually take a few months to settle in rankings, and competitive searches take longer. We report progress monthly so you can see movement before it turns into enquiries.' },
      { q: 'Do you write the content or do we?', a: 'Either. We can draft from interviews with your experts, or edit and structure what your team writes. Content built on real expertise performs better than generic articles.' },
    ],
  },

  'social-media-marketing': {
    scope: [
      { title: 'Company page, people or both', text: 'Company pages build a record. Posts from founders and experts reach further and are cited more often. Most B2B plans need both.' },
      { title: 'How much expert time is available', text: 'The best B2B content comes from what your people know. The time they can give for short interviews shapes how much can be published.' },
      { title: 'Which channels matter', text: 'LinkedIn leads for most B2B buyers. YouTube, X or industry communities may matter depending on your sector.' },
    ],
    steps: [
      { title: 'Audience and channel plan', text: 'We define who you want to reach, where they spend time and which channels to focus on.' },
      { title: 'Content calendar', text: 'Topics are planned around your services, your experts and current news in your sector.' },
      { title: 'Drafting and publishing', text: 'We interview your experts, draft posts and articles, get approval and publish consistently.' },
      { title: 'Measure what matters', text: 'Tracked links show visits and enquiries from social, reported monthly alongside reach.' },
    ],
    deliverables: [
      'A channel and audience plan',
      'A content calendar tied to your services',
      'Posts and articles drafted from your team\'s expertise',
      'Improved founder and leadership profiles',
      'Monthly reporting on visits and enquiries from social',
    ],
    mistakes: [
      { title: 'Posting without a point of view', text: 'Generic industry posts blend in. Specific opinions and experience from your people stand out.' },
      { title: 'Measuring likes', text: 'Likes do not pay invoices. Track visits to your site and enquiries.' },
      { title: 'Inconsistent publishing', text: 'Bursts followed by silence lose the audience. A steady rhythm works better than occasional effort.' },
    ],
    faqs: [
      { q: 'Do you post on our behalf?', a: 'We can schedule and publish on company pages. For personal profiles, we draft and your people approve and post, so their voice stays their own.' },
      { q: 'Do you run paid social ads?', a: 'Our focus is organic content and the systems that measure it. Where paid promotion makes sense, we advise on targeting and measurement.' },
    ],
  },

  'demand-generation-and-outbound': {
    scope: [
      { title: 'How clear the ideal customer is', text: 'If the target customer is not written down and agreed, that comes first. Everything else depends on it.' },
      { title: 'Channels in use', text: 'Email, LinkedIn, events, partners and inbound each need their own setup and tracking.' },
      { title: 'State of the CRM', text: 'Demand systems depend on clean CRM data. A messy CRM may need work before anything is measured.' },
    ],
    steps: [
      { title: 'Define the customer', text: 'We write down the ideal customer, the buying roles and the signals that mark a good account.' },
      { title: 'Qualification rules', text: 'We agree what makes a lead qualified and how leads move from first touch to conversation.' },
      { title: 'Build sequences and routing', text: 'Outbound and inbound sequences are built with tracking, and leads are routed to the right person quickly.' },
      { title: 'Report and adjust', text: 'Numbers on every stage, from the first reply to a qualified conversation, decide which channels get more effort and which are cut.' },
    ],
    deliverables: [
      'An ideal customer definition and qualification rules',
      'Tracked outbound and inbound sequences',
      'Lead routing and follow up rules in your CRM',
      'Reporting from first touch to qualified conversation',
      'A regular review that moves effort to the channels producing conversations',
    ],
    mistakes: [
      { title: 'Volume before targeting', text: 'Sending more messages to the wrong accounts damages your sender reputation and brand.' },
      { title: 'No follow up rules', text: 'Leads that wait days for a reply go cold. Routing and response rules matter as much as generating leads.' },
      { title: 'Measuring opens and clicks only', text: 'Track qualified conversations, which is what the business actually needs.' },
    ],
    faqs: [
      { q: 'Do you send outreach for us?', a: 'We build the system, the targeting and the sequences, and can run them with your approval. Messages go from your accounts and follow the email and privacy rules of each market you sell into.' },
      { q: 'Does cold outreach still work?', a: 'Well targeted, relevant outreach still opens conversations. Mass generic sending works less every year, as inbox filters and buyers grow stricter.' },
    ],
  },

  'crm-and-revenue-operations': {
    scope: [
      { title: 'Current CRM state', text: 'Setting up a new CRM is different from cleaning one with years of inconsistent data and unused fields.' },
      { title: 'How many teams use it', text: 'Sales alone is simpler than sales, marketing, customer success and finance working from one system.' },
      { title: 'Integrations', text: 'Connections to marketing tools, billing, support and your website forms each add setup and testing.' },
    ],
    steps: [
      { title: 'Agree stages', text: 'With sales we define pipeline stages and the exit criteria for each, so a deal\'s stage means the same thing to everyone.' },
      { title: 'Configure', text: 'Fields, automation and views are configured for each role, removing what nobody uses.' },
      { title: 'Track sources', text: 'Lead source is captured from first website visit through to closed deal.' },
      { title: 'Reports and integrations', text: 'Forecast and pipeline reports are built, and marketing, billing and support tools are connected.' },
    ],
    deliverables: [
      'Pipeline stages with clear exit criteria',
      'A configured CRM with automation for each role',
      'Lead source tracking from first visit to closed deal',
      'Forecast and pipeline reports',
      'Integrations with marketing, billing and support tools',
    ],
    mistakes: [
      { title: 'Too many fields', text: 'Every required field slows sales down. Keep only what drives decisions or reports.' },
      { title: 'Stages without criteria', text: 'If stages are not defined by what has happened, forecasts are guesses.' },
      { title: 'Losing the lead source', text: 'Without source tracking, you cannot tell which marketing works.' },
    ],
    faqs: [
      { q: 'Can you move us from one CRM to another?', a: 'Yes. We clean the data first, map fields and stages, run trial imports and reconcile counts before switching over.' },
      { q: 'How do we get sales to use the CRM?', a: 'Make it useful to them: fewer fields, automatic logging, and views that help them sell rather than only report upward.' },
    ],
  },

  'market-entry-planning': {
    scope: [
      { title: 'How many markets', text: 'Planning entry into one country is narrower than comparing several. We agree the shortlist first.' },
      { title: 'Depth of buyer research', text: 'Desk research gives direction. Interviews with buyers and partners in the market give evidence, and take longer.' },
      { title: 'Regulatory complexity', text: 'Data protection, sector licences and tax rules vary by country and can change the operating model.' },
    ],
    steps: [
      { title: 'Market and buyer research', text: 'We research the target market, buyers, competitors and how purchasing decisions are made.' },
      { title: 'Operating structure', text: 'We set out options for how to sell and deliver: remotely, through partners, or with a local presence.' },
      { title: 'Compliance readiness', text: 'We list the data protection and sector rules that apply, and what must be in place before selling.' },
      { title: 'Entry plan with decision points', text: 'You receive a staged plan with the evidence needed to move from each step to the next.' },
    ],
    deliverables: [
      'Market and buyer research for the target country or segment',
      'Operating structure and delivery options',
      'A compliance and data protection checklist',
      'Partner and channel model options',
      'A staged entry plan with decision points',
    ],
    mistakes: [
      { title: 'Copying the home market playbook', text: 'Buying habits, channels and expectations differ by country. Test assumptions locally.' },
      { title: 'Committing too early', text: 'Setting up an entity and hiring before demand is proven raises cost and risk. Stage the commitment.' },
      { title: 'Treating compliance as paperwork', text: 'Data protection and sector rules can shape product and contracts. Review them early.' },
    ],
    faqs: [
      { q: 'Which markets do you know best?', a: 'Our focus markets are the United States, the United Kingdom, the United Arab Emirates, Europe and India, and we plan entry between them in either direction.' },
      { q: 'Do you help with company registration?', a: 'We plan the structure and tell you what is needed. Registration, tax and legal filings are done with qualified local advisers, whom we can work alongside.' },
    ],
  },

  'dedicated-engineering-team': {
    scope: [
      { title: 'Skills and seniority', text: 'The mix of front end, back end, data, AI or embedded skills, and the seniority needed, shape the team.' },
      { title: 'How long and how stable', text: 'A short push before a launch and a long term extension of your team are set up differently.' },
      { title: 'How much leadership you provide', text: 'If you have a strong product and engineering lead, we fit into your process. If not, we add a delivery lead.' },
    ],
    steps: [
      { title: 'Match the team', text: 'We agree the skills needed and introduce the engineers and delivery lead before work starts.' },
      { title: 'Onboard into your tools', text: 'The team works in your repositories, tickets, chat and code review, following your conventions.' },
      { title: 'Deliver with clear milestones', text: 'Work is planned in milestones with owners, and progress is visible in your tools.' },
      { title: 'Document and hand over', text: 'Documentation and runbooks are part of every piece of work, so handover or scale down is planned, not rushed.' },
    ],
    deliverables: [
      'Engineers and a delivery lead matched to your stack',
      'Work delivered in your tools and process',
      'Milestones with owners and visible progress',
      'Documentation and runbooks for everything built',
      'A planned handover or scale down',
    ],
    mistakes: [
      { title: 'No one on your side owns the product', text: 'An outside team needs someone inside the business to set priorities and make decisions.' },
      { title: 'Knowledge locked in the vendor', text: 'If only the outside team understands the system, you depend on them. Require documentation from the start.' },
      { title: 'Separate processes', text: 'Outside teams working in their own tools create a parallel world. Bring them into yours.' },
    ],
    faqs: [
      { q: 'Which time zones does the team work in?', a: 'Working hours, overlap with your team and the meeting and response rhythm are agreed before work starts, whether you are in the US, UK, UAE, Europe or India.' },
      { q: 'Can we hire the engineers later?', a: 'Talk to us about it at the start. Where a long term transition to your own team is the goal, we plan for it in the contract.' },
    ],
  },

  'delivery-and-vendor-management': {
    scope: [
      { title: 'Number of vendors and workstreams', text: 'Coordinating one supplier is simpler than several vendors whose work depends on each other.' },
      { title: 'State of the project', text: 'Starting a project well is different from recovering one that is already late or over budget.' },
      { title: 'Decision access', text: 'Delivery management works when decisions are made quickly. Clear access to the decision makers shapes the setup.' },
    ],
    steps: [
      { title: 'Understand the plan', text: 'We review the roadmap, contracts and current status with each vendor and internal team.' },
      { title: 'Set milestones and owners', text: 'The roadmap becomes milestones, each with an owner and a clear definition of done.' },
      { title: 'Run the rhythm', text: 'A weekly risk and decision log, vendor checkpoints and honest status reports keep work moving.' },
      { title: 'Recover where needed', text: 'For late projects, we write a recovery plan: what to cut, what to change and what is realistic.' },
    ],
    deliverables: [
      'Milestones with owners and definitions of done',
      'A weekly risk and decision log',
      'Vendor coordination and contract checkpoints',
      'Status reporting leadership can trust',
      'A recovery plan where the project is off track',
    ],
    mistakes: [
      { title: 'Green status until it is red', text: 'Reports that show everything fine until the deadline hides problems. Report risks early.' },
      { title: 'Vendors managing themselves', text: 'Each vendor optimizes for its own scope. Someone must own the whole.' },
      { title: 'Adding people to a late project', text: 'More people often slow a late project further. Cutting scope usually works better.' },
    ],
    faqs: [
      { q: 'Do you also build, or only manage?', a: 'Either. We can coordinate vendors while our own engineers take on parts of the work, or stay purely in the coordinating role. We agree which at the start so roles are clear.' },
      { q: 'Do you replace our project manager?', a: 'Not necessarily. We can support an existing project manager, or take the role where there is none.' },
    ],
  },

  'system-rollout-and-migration': {
    scope: [
      { title: 'Data volume and quality', text: 'Large or messy data sets need more trial migrations before the counts reconcile.' },
      { title: 'Number of users and sites', text: 'Training and support grow with the number of users, roles and locations.' },
      { title: 'Tolerance for downtime', text: 'A system that can stop for a weekend is simpler to switch than one that must run without interruption.' },
    ],
    steps: [
      { title: 'Migration rehearsals', text: 'Data is migrated in rehearsal repeatedly until counts and totals reconcile with the old system.' },
      { title: 'Cutover plan', text: 'A written plan sets each step, its owner, its timing and the rollback point if something fails.' },
      { title: 'Training in rounds', text: 'Users are trained in short rounds from the first configured screens, not once before go-live.' },
      { title: 'Hypercare and reviews', text: 'After go-live, a support period fixes issues quickly, and reviews check results against the original goals.' },
    ],
    deliverables: [
      'Reconciled trial migrations signed off by data owners',
      'A cutover plan with owners and rollback points',
      'Trained users and role based guides',
      'A hypercare support period after go-live',
      'Post go-live reviews against the original goals',
    ],
    mistakes: [
      { title: 'One migration rehearsal', text: 'A single trial run rarely catches every problem. Rehearse until results match.' },
      { title: 'Ending support at go-live', text: 'Most issues appear in the first weeks of real use. Plan support for that period.' },
      { title: 'No rollback point', text: 'Without a way back, a failed cutover becomes a crisis.' },
    ],
    faqs: [
      { q: 'Can you run a rollout for a system another firm implemented?', a: 'Yes. We review the configuration and data first, then plan migration, training and cutover around what we find.' },
      { q: 'What does hypercare mean?', a: 'A defined period after go-live when support is faster and more hands on, so issues are fixed before they become habits or workarounds.' },
    ],
  },
};
