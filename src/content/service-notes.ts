/**
 * Copy that used to be one sentence repeated on every service page, written per service instead.
 * cost: the answer to "How much does X cost?". No prices here, only what moves them.
 * ask: what to put in the first message, shown beside the enquiry form.
 */
export const serviceNotes: Record<string, { cost?: string; ask: string }> = {
  'website-development': {
    cost: 'Page count and writing decide most of it. Ten pages with copy you already have is a small job; a page for every service and market, researched and written from scratch, is a much larger one. Send us your current site and the pages you think are missing, and we will say which are worth building.',
    ask: 'Send your current web address, the searches you want to be found for, and who will write or approve the copy.',
  },
  'web-application-development': {
    cost: 'The number of user roles and the number of systems it has to talk to move the cost more than the number of screens. Our software cost guides set out market ranges by industry, and the calculator linked on this page gives a first figure for your size of project.',
    ask: 'Tell us who will log in, what they need to get done, and which systems hold the data today.',
  },
  'mobile-app-development': {
    cost: 'Two things dominate: whether the app works offline or controls hardware, and how much back office has to be built behind it. An app on top of an existing API costs far less than one that needs its own. Our healthcare and hardware cost guides show how those parts are priced in the market.',
    ask: 'Tell us what a user does in the first minute, whether you need both iOS and Android at launch, and what the app has to connect to.',
  },
  'mvp-development': {
    cost: 'The assumption you are testing sets it. A first release that proves one thing stays small; one that tries to be version two does not. Our guide to freelancers and agencies compares what each route costs. Tell us what you need to prove and we will say what can be left out.',
    ask: 'Tell us the one thing you need to prove, who would use the first version, and any date you are working towards.',
  },
  'api-and-systems-integration': {
    cost: 'Count the connections, then ask how clean the data is on each side. A one way feed between two modern systems is small. Two way sync with an old ERP, with rules for conflicts and retries, is where budgets go. Our ERP integration cost guide breaks this down with sourced figures.',
    ask: 'List the systems, which one should win when they disagree, and what breaks today when the data is late.',
  },
  'crm-and-erp-implementation': {
    cost: 'Licenses are the visible part. Data cleaning, integrations, training and every customization you insist on are the rest, and customization also raises the cost of each later upgrade. Our ERP integration cost guide gives market figures for the connection work.',
    ask: 'Tell us the system you have or are considering, how many people will use it, and the process that hurts most today.',
  },
  'data-engineering': {
    cost: 'It follows the number of sources, how often the numbers must refresh and how badly the sources disagree. Daily reporting from three systems is modest. Near real time data from twenty, with history rebuilt, is not. Sometimes a reporting tool is enough, and we will tell you when it is.',
    ask: 'Name the report people argue about, where its numbers come from, and how often it needs to be right.',
  },
  'legacy-system-modernization': {
    cost: 'The age of the code matters less than how well anyone understands it. Missing tests, undocumented rules and data nobody has checked add more than the language it is written in. We start with a review so that you can approve one stage at a time instead of one large number.',
    ask: 'Tell us what the system does, what it is built on, who still understands it, and what you can no longer change safely.',
  },
  'application-security': {
    cost: 'It depends on how many applications, pipelines and suppliers are in scope, and whether you want findings only or the fixes as well. A single application with one cloud account is a contained piece of work; a product with many suppliers behind it is a longer one.',
    ask: 'Tell us what prompted this (a customer questionnaire, an incident, an audit) and roughly what is in scope. Leave out passwords and live vulnerability details.',
  },
  'ai-strategy-and-use-case-assessment': {
    ask: 'Tell us which AI ideas are already on the table, who is asking for them, and the decision you have to make.',
  },
  'ai-agent-development': {
    ask: 'Describe the task the agent would take over, which tools it would act in, and what must never happen without a person agreeing.',
  },
  'ai-chatbot-development': {
    cost: 'Building the conversation is the cheap part. Preparing your documents, testing against real questions and paying for usage every month are what add up. Our AI chatbot cost guide compares building with buying, using published prices.',
    ask: 'Tell us who will ask the questions, where the answers live today, and what should happen when the bot does not know.',
  },
  'workflow-automation': {
    ask: 'Describe the task step by step as someone does it today, how often it happens, and what a mistake costs.',
  },
  'document-processing-automation': {
    cost: 'The number of different layouts and the share of documents that need a person set the cost, more than volume does. Many invoices from five suppliers are easier than a few from two hundred. A sample of real documents tells us more than a specification.',
    ask: 'Tell us the document types, how many arrive each month, where the data goes next, and who checks it today.',
  },
  'machine-learning-and-forecasting': {
    cost: 'Most of the effort sits in the data and in proving the model keeps working; the model itself is a smaller share. If history is complete and labeled, the work is shorter. If it has to be collected, that comes first and the model can wait.',
    ask: 'Tell us what you want to predict, what you would do differently if you knew, and how far back your records go.',
  },
  'computer-vision': {
    cost: 'Lighting, camera position and how rare the defect is drive it. Something that appears often is far cheaper to detect than something that almost never does, because examples have to be gathered. A feasibility test on your own images comes first.',
    ask: 'Tell us what the camera should notice, how often it happens, and whether you already have images of it.',
  },
  'ai-prototype-to-production': {
    cost: 'It depends on what the prototype skipped. Evaluation on real cases, monitoring, access control and a fallback are often all missing, and each is real work. Where those exist already, production is a short step. The readiness checklist on this page shows which gaps you have.',
    ask: 'Tell us what the prototype does, who has used it on real cases, and what is stopping you from switching it on.',
  },
  'hardware-product-development': {
    cost: 'A looks-like model, a works-like prototype and a unit ready for manufacture are three different costs, and people often ask for one while picturing another. Electronics, tooling and certification then add their own. Our hardware prototype cost guide sets out market figures.',
    ask: 'Tell us what the product does, what exists so far (a sketch, CAD, a working unit), and how many you expect to make.',
  },
  'iot-and-embedded-development': {
    cost: 'Power, connectivity and the plan for updating devices in the field set the engineering effort, and the cloud side grows with the fleet. A trial on a development board is quick; a battery device that must last years is not. Our hardware prototype cost guide covers the physical side.',
    ask: 'Tell us what the device measures or controls, how it is powered and connected, and how many will be in the field.',
  },
  'research-and-feasibility-studies': {
    cost: 'The question sets it. Checking the literature and prior art is a desk study. Building a rig to test a claim is a project. We narrow the question with you first, so that you pay for the evidence you need to decide and nothing beyond it.',
    ask: 'Write down the question you need answered, the decision that waits on it, and what would count as a no.',
  },
  'process-redesign': {
    cost: 'It scales with the number of teams the process crosses, because each handoff has to be watched and agreed. One process inside one department is small. Order to cash across sales, operations and finance is not. Software, if it turns out to be needed at all, is a separate decision.',
    ask: 'Pick one process, name the teams it passes through, and tell us where work waits.',
  },
  'operations-dashboards': {
    cost: 'The screen is the small part. The work lies in getting trustworthy data out of each source and agreeing what each number means. It is lighter when your systems already have usable exports or an API.',
    ask: 'Tell us the questions you ask every morning, who answers them now, and which systems they look in.',
  },
  'governance-and-risk-frameworks': {
    cost: 'It depends on how many decisions need an owner and which outside rules you answer to. An AI use policy with an approval route is a contained piece of work. A framework that has to satisfy a regulator or an enterprise customer needs evidence behind it, and that takes longer.',
    ask: 'Tell us who is asking to see your controls, which rules apply to you, and what happens now when something goes wrong.',
  },
  'seo-and-aeo': {
    ask: 'Send your web address, the questions your buyers ask before they call you, and the companies you lose to.',
  },
  'social-media-marketing': {
    ask: 'Tell us who you want to reach, whose name the posts would go out under, and what you have tried so far.',
  },
  'demand-generation-and-outbound': {
    cost: 'It depends on how much already exists: a clear ideal customer, a clean contact list, a CRM that records what happened. With those in place the work is mostly process and measurement. Without them, we build those first, because outreach on top of a vague target wastes money.',
    ask: 'Tell us who bought from you most recently and why, how you find prospects today, and where conversations go quiet.',
  },
  'crm-and-revenue-operations': {
    cost: 'Designing the pipeline is the smaller share. Cleaning years of duplicate records and getting a sales team to use the stages is the larger one, and it grows with the number of people and tools involved. Fixing the CRM you have is often cheaper than moving to a new one.',
    ask: 'Tell us which CRM you use, how many people sell, and which number leadership does not trust.',
  },
  'market-entry-planning': {
    cost: 'One country and one segment, researched properly, is a contained piece of work. Comparing several countries, or adding partner search and operating setup, multiplies it. We suggest ruling markets out cheaply first and spending the detailed effort on the one that survives.',
    ask: 'Tell us what you sell, where it sells today, which market you are considering, and why that one.',
  },
  'dedicated-engineering-team': {
    cost: 'Seniority, the mix of skills and the length of the commitment set it. Two senior engineers with a defined goal can be better value than five people without one. Our guide comparing freelancers and agencies shows how the routes differ.',
    ask: 'Tell us what your roadmap needs that your team cannot cover, the stack you use, and who would lead the work day to day.',
  },
  'delivery-and-vendor-management': {
    cost: 'It follows the number of vendors and workstreams, and the state of the plan we inherit. Starting before contracts are signed takes less effort than recovering a project that is already late. For a rescue, we look at the current state first.',
    ask: 'Tell us what was promised, by when, who the vendors are, and what is late.',
  },
  'system-rollout-and-migration': {
    cost: 'The number of sites and users matters, and so does the quality of the data you are moving. Trial migrations and support after go-live are tempting places to save money, and they are the parts that stop a rollout failing, so we plan them in from the start.',
    ask: 'Tell us the old system, the new one, how many people and sites will switch, and the date you have in mind.',
  },
};
