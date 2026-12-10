import type { ServiceDepth } from './types';

export const techDepth: Record<string, ServiceDepth> = {
  'website-development': {
    scope: [
      { title: 'How many pages need to exist', text: 'A site with a homepage, five services and a contact page is a different job from one with a page for every service, sector and region your buyers search for. The page plan comes from search demand and from how your buyers compare suppliers, not from a template.' },
      { title: 'Who writes the content', text: 'Design and code are rarely the slow part. Writing pages that answer real buyer questions takes the most time, so we agree early whether your team drafts, we draft from interviews, or both.' },
      { title: 'What the site must connect to', text: 'A booking tool, a CRM, a newsletter platform, an applicant tracking system or a product database each add work. We list every connection before quoting so nothing appears halfway through.' },
    ],
    steps: [
      { title: 'Search and buyer research', text: 'We collect the questions buyers type into Google and AI assistants about your services, look at who ranks for them today and decide which pages the site needs to answer them.' },
      { title: 'Structure and wireframes', text: 'Every page gets a purpose, a target question and a place in the navigation. You approve the structure before any visual design starts, because moving pages later costs more than moving boxes now.' },
      { title: 'Design, content and build', text: 'Pages are designed and built together with the copy, so layouts fit real text. Structured data, sitemaps and analytics are part of the build, not a later SEO project.' },
      { title: 'Launch and the first months', text: 'Old URLs are redirected, the site is submitted to Google and Bing, and we watch Search Console for errors. After launch we review which pages earn impressions and which need work.' },
    ],
    deliverables: [
      'A live website on your domain, fast on phones and readable by search engines and AI assistants',
      'A page plan that maps each page to the buyer question it answers',
      'Enquiry and booking forms that record the page and source of every lead',
      'Search Console, Bing Webmaster Tools and analytics set up and verified',
      'Documentation so your team can add pages without breaking the structure',
    ],
    mistakes: [
      { title: 'Redesigning without redirecting', text: 'Changing URLs without permanent redirects throws away the rankings the old site earned. Every existing URL should either stay or point to its closest new page.' },
      { title: 'Writing for the company instead of the buyer', text: 'Pages that describe the company rather than answering what the buyer needs to know rarely rank and rarely convert. Each page should open with the direct answer.' },
      { title: 'Treating launch as the finish line', text: 'Search results take weeks to settle. Sites improve most in the months after launch, when real search data shows which pages work.' },
    ],
    faqs: [
      { q: 'Which platform do you build websites on?', a: 'Usually a modern framework such as Next.js hosted on a platform like Vercel, because it is fast and gives full control over structure and data. Where your team needs to edit pages without a developer, we add a content management system or keep content in simple files your team can change.' },
      { q: 'Will we be able to update the site ourselves?', a: 'Yes. We document how pages, posts and forms work, and set up the editing workflow your team will actually use, whether that is a CMS or editing content files with review.' },
    ],
  },

  'web-application-development': {
    scope: [
      { title: 'Who uses it and how many roles there are', text: 'An internal tool for one team is far simpler than a portal used by customers, partners and staff, each seeing different data. Roles and permissions drive much of the design and testing effort.' },
      { title: 'Which systems it reads from and writes to', text: 'Most business applications are only as useful as their connections. Each integration with a CRM, ERP, payment provider or data source adds design, testing and failure handling.' },
      { title: 'What must be true on day one', text: 'Separating the features users need at launch from the ones that can follow keeps the first release small enough to ship and learn from.' },
    ],
    steps: [
      { title: 'Discovery and build or buy check', text: 'We talk to the people who will use the application and check whether an existing product already does most of the job. If it does, we say so before anything is built.' },
      { title: 'Design and prototype', text: 'Key screens and flows are designed and clicked through with real users. Changing a prototype costs hours; changing a built feature costs weeks.' },
      { title: 'Build in short increments', text: 'The application is built in small pieces you can see working, with automated tests and code review on every change, and with integrations tested against real data early.' },
      { title: 'Rollout and handover', text: 'We release to a small group first, watch errors and usage, then widen access. Documentation and a handover session make sure your team can run and change it.' },
    ],
    deliverables: [
      'A working application in production with monitoring and error alerts',
      'Source code in your own repository, with tests and deployment pipeline',
      'Documentation of architecture, integrations and how to deploy changes',
      'User roles, access control and audit trails configured',
      'A list of next features ranked by value, based on real usage',
    ],
    mistakes: [
      { title: 'Building what could be bought', text: 'Custom software makes sense where your process is genuinely different. For common needs such as ticketing or scheduling, a configured product is usually cheaper to own.' },
      { title: 'Leaving integrations to the end', text: 'Integrations are where hidden data problems appear. Testing them late is the most common reason a launch slips.' },
      { title: 'No owner after launch', text: 'Applications need someone to fix bugs, update dependencies and decide on changes. Plan who that is before launch, inside your team or with a partner.' },
    ],
    faqs: [
      { q: 'Who owns the code?', a: 'Under our intellectual property policy, deliverables created for you become your property on full payment, unless the contract says otherwise. Our own reusable components and internal tools stay ours. We can keep the code in your own repository from the start.' },
      { q: 'Can you work on an application another team built?', a: 'Yes. We start with a review of the code, hosting and documentation so we know what we are taking on, and we tell you plainly what needs fixing before new features are added.' },
    ],
  },

  'mobile-app-development': {
    scope: [
      { title: 'Native or cross platform', text: 'Cross platform frameworks cover most business apps with one codebase. Native development is worth it when the app depends heavily on device features, performance or close hardware integration.' },
      { title: 'What lives behind the app', text: 'An app is usually the front of a system: accounts, data, payments, notifications and an admin panel. The back end and integrations are often the larger part of the work.' },
      { title: 'Offline use and devices', text: 'Apps used in warehouses, fields or vehicles may need to work without a connection or talk to sensors over Bluetooth. Both add design and testing effort.' },
    ],
    steps: [
      { title: 'User flows and prototype', text: 'We map what each type of user must do in the app and test a clickable prototype with them before development starts.' },
      { title: 'Architecture and back end', text: 'We decide the framework, the APIs and how the app connects to your systems, then build the back end and the app in parallel.' },
      { title: 'Testing on real devices', text: 'Apps are tested on a range of phones and operating system versions, including poor connections and edge cases such as interrupted payments.' },
      { title: 'Store release and updates', text: 'We prepare the App Store and Google Play listings, handle review requirements and set up crash reporting and a release process for updates.' },
    ],
    deliverables: [
      'iOS and Android apps published under your developer accounts',
      'Back end services and admin tools the app depends on',
      'Crash reporting, analytics and a release pipeline for updates',
      'Source code and documentation in your repositories',
      'Store listings and the account setup needed to keep publishing',
    ],
    mistakes: [
      { title: 'Building an app when a web app would do', text: 'If users visit rarely and need no device features, a responsive web application is cheaper and avoids store reviews entirely.' },
      { title: 'Ignoring store rules until submission', text: 'Apple and Google have rules on payments, accounts and privacy that can force design changes. They should shape the design, not surprise you at release.' },
      { title: 'No plan for updates', text: 'Operating systems change every year. An app without someone maintaining it slowly stops working on new phones.' },
    ],
    faqs: [
      { q: 'Do you publish the app under our name?', a: 'Yes. The app is published in your own Apple and Google developer accounts, so you keep control of the listing, the reviews and the users.' },
      { q: 'Can the app work offline?', a: 'It can, if the design plans for it. We decide which data is stored on the device, how changes sync when the connection returns, and what happens when two people edit the same record.' },
    ],
  },

  'api-and-systems-integration': {
    scope: [
      { title: 'Number of systems and flows', text: 'Connecting two systems in one direction is a small job. Keeping five systems in agreement with data moving both ways is a design problem, and needs rules about which system is the source of truth for each field.' },
      { title: 'Quality of the data already there', text: 'Duplicates, missing codes and different naming between departments must be resolved before data moves, or the integration spreads the mess faster.' },
      { title: 'What the systems allow', text: 'Some products have good APIs, some only export files, and some charge for API access. What each system supports decides the approach.' },
    ],
    steps: [
      { title: 'Map systems and owners', text: 'We list every system, the data it holds, who owns it and which flows exist today, including the manual ones done by spreadsheet or email.' },
      { title: 'Agree the rules', text: 'For each shared record we agree which system is the master, how fields map, and what happens when data conflicts or is missing.' },
      { title: 'Build and test with real data', text: 'Connections are built using native connectors, middleware or custom code, whichever fits, and tested against copies of real records, including the awkward ones.' },
      { title: 'Monitor and hand over', text: 'Every connection gets logging, retries and an alert when it fails, plus a named owner and a short runbook.' },
    ],
    deliverables: [
      'Working integrations with logging, retries and failure alerts',
      'A system and data flow map your team can keep current',
      'Field mappings and master data rules signed off by each department',
      'Runbooks that explain what to do when a connection fails',
      'API documentation for anything custom we built',
    ],
    mistakes: [
      { title: 'Treating it as a technical task only', text: 'The hard decisions are about data ownership and definitions, which need finance, sales and operations in the room, not just developers.' },
      { title: 'Silent failures', text: 'An integration that fails without alerting anyone is worse than none, because people trust data that has quietly stopped updating.' },
      { title: 'Point to point everywhere', text: 'Connecting every system directly to every other one becomes hard to change. Past a few systems, a central integration layer is easier to own.' },
    ],
    faqs: [
      { q: 'Do you use integration platforms or write custom code?', a: 'Both. Native connectors and integration platforms are cheaper to run when they fit. Custom code is worth it when volumes are high, logic is complex or the platform cost grows with usage.' },
      { q: 'What happens when a connected system changes its API?', a: 'Monitoring catches the failure, and the runbook names who fixes it. We also track announced API changes from the vendors you rely on, where you keep us on support.' },
    ],
  },

  'crm-and-erp-implementation': {
    scope: [
      { title: 'How far you differ from standard', text: 'Modern CRM and ERP products cover most common processes. Every customization adds cost now and at every upgrade, so we look for where you truly differ and configure the rest.' },
      { title: 'Data to migrate', text: 'Years of customers, products, open orders and balances must be cleaned and moved. Migration and reconciliation are often a large share of the effort.' },
      { title: 'Sites, entities and currencies', text: 'Several legal entities, warehouses, currencies or tax regimes multiply configuration and testing.' },
    ],
    steps: [
      { title: 'Fit check', text: 'We compare your processes with the product\'s standard workflows and list the real gaps, and check whether the current system could be fixed instead.' },
      { title: 'Configuration and data cleanup', text: 'The system is configured close to standard while data is cleaned in parallel, with trial loads to find problems early.' },
      { title: 'Integration and testing', text: 'Connections to ecommerce, warehouse, finance and reporting tools are built and tested by the people who run each process, using real scenarios.' },
      { title: 'Go-live and support', text: 'Cutover follows a written plan with rollback points, and we stay through the first closing periods when most issues appear.' },
    ],
    deliverables: [
      'A configured CRM or ERP in production with migrated, reconciled data',
      'A gap list showing what was configured, customized or left out, and why',
      'Integrations with the rest of your stack, monitored',
      'Trained users and short process guides for each role',
      'Post go-live support through the first closing periods',
    ],
    mistakes: [
      { title: 'Customizing to copy the old system', text: 'Rebuilding old habits inside a new product removes most of the reason for changing. Question each customization request.' },
      { title: 'Migrating dirty data', text: 'Moving duplicates and outdated records into a new system makes it untrusted from day one. Clean before you move.' },
      { title: 'Training too late', text: 'Training a week before go-live leaves people unready. Short training rounds from the first configured screens work far better.' },
    ],
    faqs: [
      { q: 'Which CRM or ERP products do you work with?', a: 'We help you choose based on your size, industry, budget and existing stack, then implement it. Where fixing how you use the current system beats replacing it, we say so.' },
      { q: 'Can you fix an implementation that went wrong?', a: 'Yes. We start with a review of configuration, data and how people actually use the system, then fix the issues that matter most before suggesting anything larger.' },
    ],
  },

  'data-engineering': {
    scope: [
      { title: 'How many sources feed the numbers', text: 'Reporting from one system needs little engineering. Combining sales, finance, operations and marketing data into consistent numbers is where pipelines and a warehouse earn their cost.' },
      { title: 'How fresh the data must be', text: 'Daily reporting is far simpler than near real time. We ask what decision needs the data and how quickly, before designing for speed.' },
      { title: 'Whether definitions are agreed', text: 'If two teams calculate revenue or active customers differently, the first task is agreeing definitions. Code cannot settle an argument about meaning.' },
    ],
    steps: [
      { title: 'Trace the numbers', text: 'We follow each important number from report back to source, noting who owns it, how it is calculated and where it breaks.' },
      { title: 'Design the model', text: 'We design a warehouse model and definitions with the people who use the numbers, starting with the reports that matter most.' },
      { title: 'Build pipelines', text: 'Pipelines move data from operational systems into the warehouse with tests for completeness and freshness at every step.' },
      { title: 'Reports and monitoring', text: 'Dashboards and scheduled reports are built on the warehouse, and alerts fire when data is late or fails a check.' },
    ],
    deliverables: [
      'Pipelines from your operational systems into a warehouse',
      'A documented data model with agreed metric definitions',
      'Dashboards and reports built on trusted data',
      'Data quality and freshness checks with alerts',
      'Documentation so your team can add sources and reports',
    ],
    mistakes: [
      { title: 'Buying a warehouse before agreeing definitions', text: 'A modern data stack does not fix numbers that teams define differently. Agree definitions first, then automate them.' },
      { title: 'Building every report at once', text: 'Start with the few numbers that drive decisions. A smaller set of trusted reports beats a large set nobody believes.' },
      { title: 'No one owns data quality', text: 'Pipelines need an owner who responds when checks fail. Without one, trust in the data fades quietly.' },
    ],
    faqs: [
      { q: 'Which warehouse and tools do you use?', a: 'We choose by your size, budget and existing cloud. Common choices include managed warehouses such as BigQuery, Snowflake or Postgres for smaller volumes, with transformation in code your team can read.' },
      { q: 'Can our analysts maintain it after you leave?', a: 'That is the aim. Models and transformations are written in plain SQL where possible, documented, and handed over with a session for the people who will own them.' },
    ],
  },

  'legacy-system-modernization': {
    scope: [
      { title: 'How much of the old system still works well', text: 'Many legacy systems hold business rules that work. Keeping a stable core and wrapping it with an API is often cheaper and safer than rewriting it.' },
      { title: 'How well the system is understood', text: 'Undocumented code and departed authors mean time spent recovering how it really behaves before anything changes.' },
      { title: 'How much downtime the business accepts', text: 'If the system cannot stop, the migration needs parallel running and staged cutover, which adds effort but removes the riskiest moment.' },
    ],
    steps: [
      { title: 'Architecture review', text: 'We study the code, data, integrations and the people who depend on the system, then write a keep, wrap or replace view for each part.' },
      { title: 'Staged plan', text: 'The modernization is broken into stages that each deliver something usable and can be rolled back.' },
      { title: 'Trial migrations', text: 'Data is migrated repeatedly in rehearsal, with counts and totals reconciled until the results match.' },
      { title: 'Cutover and decommission', text: 'Each stage goes live with a rollback point. The old system is switched off only after the new one has proven itself in real use.' },
    ],
    deliverables: [
      'A written architecture review with keep, wrap or replace decisions',
      'A staged migration plan with rollback points',
      'Reconciled data in the new system',
      'Documentation of business rules recovered from the old code',
      'A decommissioning plan for the legacy system',
    ],
    mistakes: [
      { title: 'The big bang rewrite', text: 'Rewriting everything and switching over on one date concentrates all the risk in one weekend. Staged replacement spreads it out.' },
      { title: 'Losing hidden business rules', text: 'Old systems often contain rules nobody wrote down. Rewrites that miss them break processes in ways that surface months later.' },
      { title: 'Never switching the old system off', text: 'Running old and new systems indefinitely doubles cost and confusion. Agree the switch off criteria before starting.' },
    ],
    faqs: [
      { q: 'Should we rewrite or refactor?', a: 'It depends on how much of the current system still works and how well it is understood. Our review answers that per component, and the most common answer is a mix: keep the stable core, wrap it, and replace the parts that block change.' },
      { q: 'Can the business keep running during the migration?', a: 'Yes, that is the purpose of staging the work. Parallel running and rollback points let each stage go live without stopping operations.' },
    ],
  },

  'application-security': {
    scope: [
      { title: 'How many applications and environments', text: 'One web application with a single cloud account is a contained review. Several products, environments and inherited systems take longer to map before they can be hardened.' },
      { title: 'Who else touches your data', text: 'Every vendor, AI tool and contractor with access is part of your attack surface. The number of third parties drives much of the review work.' },
      { title: 'What customers and auditors expect', text: 'Enterprise buyers and regulators may ask for specific evidence. Knowing which questionnaires you face shapes what we document.' },
    ],
    steps: [
      { title: 'Map access and secrets', text: 'We list who and what can access each system, where credentials and keys are stored, and how code reaches production.' },
      { title: 'Fix the highest risks first', text: 'Unused accounts, broad permissions, exposed secrets and unprotected pipelines are fixed in order of how much damage they could do.' },
      { title: 'Review vendors and AI tools', text: 'We check what data each vendor and AI tool receives, how they store it and what their contracts say about training and breach notice.' },
      { title: 'Plan for incidents', text: 'Logging and alerts are set on the events that matter, and a written plan covers what to rotate and who to tell if a supplier is breached.' },
    ],
    deliverables: [
      'An access and secrets map with least privilege roles in place',
      'Hardened build and deployment pipelines',
      'A vendor and AI tool risk register',
      'Alerting on the security events that matter',
      'An incident response plan for supplier breaches',
    ],
    mistakes: [
      { title: 'Long lived keys everywhere', text: 'API keys and tokens that never expire and sit in many places turn any leak into a long exposure. Rotate and centralize them.' },
      { title: 'Trusting vendors by default', text: 'A supplier breach can expose your data even when your own systems are sound. Know what each vendor holds.' },
      { title: 'Logging everything and watching nothing', text: 'Logs only help if someone is alerted to the events that matter. Choose those events deliberately.' },
    ],
    faqs: [
      { q: 'Is this a penetration test?', a: 'Not on its own. It is a review and hardening of access, secrets, pipelines and vendors, which removes the common causes of breaches. Where you need a formal penetration test, we help scope it and fix what it finds.' },
      { q: 'Will this help with security questionnaires from customers?', a: 'Yes. The access map, vendor register and incident plan answer many of the questions enterprise buyers ask, and we can help you write the responses.' },
    ],
  },
};
