import type { SectorDepth } from './types';

export const sectorDepth: Record<string, SectorDepth> = {
  'supply-chain-logistics': {
    landscape: 'A typical logistics operation runs a transport management system for loads and carriers, a warehouse management system for stock and picking, an ERP for orders and invoicing, and a long tail of carrier portals, EDI feeds, spreadsheets and email. Each was chosen for its own job, so each keeps its own version of a shipment.\n\nThe practical problem is rarely a missing system. It is that the same movement is recorded three times with three different statuses, and a planner has to decide which one to believe before anything can happen.',
    uses: [
      { title: 'One status per shipment', text: 'Integrating TMS, WMS and carrier data so a shipment has one agreed status, with rules for which source wins when they disagree.' },
      { title: 'Exception alerts', text: 'Flagging late pickups, missed scans and stock mismatches as they happen, so the team acts before the customer calls.' },
      { title: 'Document automation', text: 'Reading bills of lading, delivery notes, invoices and customs paperwork into the right system, with review for uncertain values.' },
      { title: 'Demand and capacity forecasting', text: 'Forecasting volumes by lane, site or customer where enough history exists, to plan labor and capacity earlier.' },
    ],
    rules: 'Logistics data touches customs and trade compliance, driver working time rules, and contracts with carriers and customers that govern how shipment data may be shared. Cross border flows add data protection rules for personal data in delivery records, such as names, addresses and signatures. These shape what can be automated and where data may be stored.',
    questions: [
      'Which system should be the source of truth for shipment status, and who decides when sources disagree?',
      'Which exceptions cost the most today: late deliveries, wrong stock, billing errors or something else?',
      'Do carriers and partners send data by API, EDI, files or email, and who owns each mapping?',
      'Who will act on an alert at two in the morning, and what are they allowed to do?',
    ],
    faqs: [
      { q: 'Do we need a new TMS or WMS?', a: 'Often not. Many logistics problems come from systems that do not agree rather than from a weak system. We check whether integration and better data rules solve the problem before recommending a replacement.' },
    ],
  },

  manufacturing: {
    landscape: 'Manufacturers usually run an ERP for orders, inventory and costing, a manufacturing execution system or spreadsheets on the floor, a quality management system, maintenance software, and machine controllers producing data that often never leaves the line. Operational technology and office IT are frequently separate worlds with separate owners.\n\nThe gap that matters is time: data exists on the floor, but reaches the people deciding what to run next after the moment has passed.',
    uses: [
      { title: 'Line visibility', text: 'Bringing machine and line data into a view that schedulers and supervisors can use during the shift, not after it.' },
      { title: 'Quality traceability', text: 'Linking quality checks to batches, materials and machine settings so issues are traced in hours rather than days.' },
      { title: 'Predictive maintenance', text: 'Combining maintenance history with sensor telemetry to find failure patterns, where enough failure history exists.' },
      { title: 'Visual inspection', text: 'Computer vision for defect detection where lighting and camera position can be controlled and defects are visible.' },
    ],
    rules: 'Quality management standards such as ISO 9001 shape how processes and records are kept. Regulated products such as medical devices, pharmaceuticals and food carry stricter traceability and electronic record rules, including FDA 21 CFR Part 11 in the US for electronic records. Connecting machines to networks raises operational technology security concerns, for which standards such as IEC 62443 are widely used.',
    questions: [
      'Which decision would change if line data arrived during the shift instead of after it?',
      'Who owns the machine network, and what are they willing to connect?',
      'How far back does reliable maintenance and quality history go?',
      'Which records must meet regulatory traceability rules?',
    ],
    faqs: [
      { q: 'Can you connect older machines?', a: 'Often yes, through the controller, an add-on sensor or a gateway. We check each machine type first, because some older equipment exposes little data without extra hardware.' },
    ],
  },

  healthcare: {
    landscape: 'Healthcare organizations run electronic health records, practice management, scheduling, billing, laboratory and imaging systems, often bought from different vendors at different times. Patient data moves between them through interfaces, exports and manual entry.\n\nThe interface a clinician sees is rarely the hard part. Getting systems to exchange data reliably and safely is usually the project.',
    uses: [
      { title: 'Systems integration', text: 'Connecting clinical and administrative systems using standards such as HL7 and FHIR where the systems support them.' },
      { title: 'Operational reporting', text: 'Automating reports on capacity, waiting times and throughput that are currently assembled by hand.' },
      { title: 'Administrative automation', text: 'Reducing manual work in referrals, scheduling, claims and correspondence, with review where errors matter.' },
      { title: 'Patient facing apps', text: 'Portals and apps for bookings, forms and communication, built to the privacy standard the data requires.' },
    ],
    rules: 'Patient data is among the most protected categories of personal data. In the US, HIPAA governs protected health information and business associate agreements. In the UK and EU, health data is special category data under GDPR, and NHS suppliers face additional requirements such as the Data Security and Protection Toolkit. Software that diagnoses or guides treatment may itself be regulated as a medical device by the FDA, the MHRA or under the EU Medical Device Regulation.',
    questions: [
      'Which systems hold the data, and what interfaces do their vendors support?',
      'Does any planned software influence clinical decisions, which could make it a regulated medical device?',
      'Who signs off when an automated output is wrong?',
      'Which data protection agreements are needed with each supplier?',
    ],
    faqs: [
      { q: 'Do you sign business associate agreements?', a: 'Where the work involves protected health information for a US client, the agreements required by HIPAA are part of the contract discussion before any data is shared.' },
    ],
  },

  'financial-services': {
    landscape: 'Financial firms run core banking, lending, trading or portfolio platforms, customer relationship systems, compliance and screening tools, and large amounts of reporting. Many decisions still rest on a small group of experienced people.\n\nAccuracy alone does not get a model into production here. It must also be explainable to reviewers, auditors and regulators.',
    uses: [
      { title: 'Decision support', text: 'Models that assist assessors with risk scoring and prioritization, with explanations reviewers can follow.' },
      { title: 'Document processing', text: 'Reading statements, applications and identity documents into case systems, with review on uncertain values.' },
      { title: 'Controls automation', text: 'Linking documented controls to the systems where they are enforced, and collecting evidence automatically.' },
      { title: 'Reporting pipelines', text: 'Reliable data pipelines for management and regulatory reporting, with lineage from report back to source.' },
    ],
    rules: 'Model risk management expectations, such as the US supervisory guidance SR 11-7, require models to be validated and documented. In the UK, the FCA Consumer Duty affects how customer outcomes are evidenced. In the EU, DORA sets operational resilience rules for financial entities and their technology providers, and the EU AI Act classes creditworthiness assessment of individuals as high risk. Card data falls under PCI DSS.',
    questions: [
      'Which decisions must be explainable, and to whom?',
      'What validation and documentation does your model risk function expect?',
      'Which third party technology providers fall under your operational resilience rules?',
      'Where must data be stored and processed?',
    ],
    faqs: [
      { q: 'Can AI be used in regulated lending or underwriting decisions?', a: 'Yes, within the rules. The model must be validated, explainable and monitored, and a person must be accountable for the decision. We design for those requirements from the start rather than adding them later.' },
    ],
  },

  'iot-connected-devices': {
    landscape: 'A connected product has firmware on the device, sometimes a gateway, a cloud platform that ingests telemetry, and apps for users and operators. These layers are often built by separate teams or suppliers on separate schedules.\n\nThe integration problems between layers tend to appear early in testing and get fixed late, once devices are already in the field.',
    uses: [
      { title: 'End to end architecture', text: 'Designing firmware, gateway, cloud and apps as one system with shared message formats and versioning.' },
      { title: 'Fleet management', text: 'Secure provisioning, over the air updates and monitoring planned for the full fleet, not just the pilot.' },
      { title: 'Telemetry analytics', text: 'Turning device data into health baselines, fault detection and usage insight.' },
      { title: 'Companion apps', text: 'Mobile and web apps for setup, control and support.' },
    ],
    rules: 'Consumer connected products sold in the UK must meet the security requirements of the Product Security and Telecommunications Infrastructure regime, which bans default passwords and requires a vulnerability disclosure policy. The EU Cyber Resilience Act is phasing in security obligations for products with digital elements, and radio equipment rules add cybersecurity requirements for many wireless devices. Radio certification such as FCC and CE marking applies before sale.',
    questions: [
      'How many devices will be in the field in two years, and how will they be updated?',
      'Which security rules apply in the markets you sell into?',
      'Who owns the message format between device and cloud?',
      'What happens to devices at the end of their life?',
    ],
    faqs: [
      { q: 'Can you fix integration between teams that already built parts?', a: 'Yes. We review each layer and the contracts between them, then fix the interfaces and add the monitoring that shows where failures occur.' },
    ],
  },

  saas: {
    landscape: 'SaaS companies run their product, plus billing, CRM, support desk, product analytics, onboarding tools and a data warehouse. Early on, people bridge the gaps between them.\n\nAs customer numbers grow, the work held together by people becomes the constraint: onboarding depends on memory, support lacks context, and nobody can quickly say which accounts are at risk.',
    uses: [
      { title: 'Customer health and churn signals', text: 'Combining usage, billing and support data to identify accounts at risk early enough to act.' },
      { title: 'Onboarding automation', text: 'Turning manual onboarding steps into tracked workflows with clear owners.' },
      { title: 'Support assistants', text: 'AI that drafts answers from documentation and past tickets, with agents reviewing before sending.' },
      { title: 'Revenue reporting', text: 'One set of numbers for recurring revenue, expansion and churn across billing and CRM.' },
    ],
    rules: 'Enterprise buyers commonly ask for a SOC 2 report or ISO 27001 certification and send long security questionnaires. Customers in the UK and EU need data processing agreements under GDPR, and some require data to stay in specific regions. Adding AI features raises questions about whether customer data is used for model training.',
    questions: [
      'Which manual steps break first as customer numbers double?',
      'What data would show an account is at risk, and where does it live?',
      'What security evidence are enterprise prospects asking for?',
      'How will customer data be handled by any AI feature?',
    ],
    faqs: [
      { q: 'Do you build product features or internal operations?', a: 'Both. We can add product features, including AI features, and build the internal systems for onboarding, support and reporting around the product.' },
    ],
  },

  agritech: {
    landscape: 'Agritech businesses collect data from soil and weather sensors, machinery, drones, satellite imagery and farm management software. Much of it is collected well and used little.\n\nThe missing piece is usually a clear decision the data should change, such as when to irrigate, when to spray or which field to harvest first.',
    uses: [
      { title: 'Decision tools', text: 'Turning sensor and imagery data into specific recommendations growers can act on.' },
      { title: 'Field connectivity', text: 'Designing devices and apps that work with weak or intermittent connectivity.' },
      { title: 'Yield and risk models', text: 'Forecasts that account for seasonal variation and are tested across more than one season.' },
      { title: 'Supply chain traceability', text: 'Tracking produce from field to buyer for quality and certification.' },
    ],
    rules: 'Farm data ownership is a sensitive topic, and agreements with growers should state who owns and may use the data. Drone operations are regulated by aviation authorities such as the FAA in the US and the CAA in the UK. Certification schemes for produce require traceable records.',
    questions: [
      'Which decision should the data change, and who makes it?',
      'How many seasons of data exist, and how different were they?',
      'What connectivity exists in the field, not in the office?',
      'Who owns the data collected on a grower\'s land?',
    ],
    faqs: [
      { q: 'Can models trained on one season be trusted?', a: 'With caution. One season rarely repeats exactly, so we test models across seasons where possible and show growers how confident each recommendation is.' },
    ],
  },

  ecommerce: {
    landscape: 'Ecommerce businesses run a storefront platform, an order management system or ERP, warehouse or third party logistics, payment providers, marketplaces, marketing tools and analytics. Catalogue, stock and order data move between all of them.\n\nWhen those systems disagree, customers find out first: an item shows in stock but is not, or an order ships late without warning.',
    uses: [
      { title: 'Inventory and order sync', text: 'Integrating storefront, marketplaces, ERP and warehouse so stock and order status agree.' },
      { title: 'Marketing attribution', text: 'Tracking which channels lead to orders and profit, not just clicks.' },
      { title: 'Customer service automation', text: 'Chatbots and support tools that answer order questions from live data.' },
      { title: 'Demand forecasting', text: 'Forecasting demand by product and season to plan stock.' },
    ],
    rules: 'Payment card data falls under PCI DSS. Cookie consent and tracking rules under GDPR and ePrivacy apply to UK and EU visitors. Selling across borders brings tax obligations such as US state sales tax and the EU VAT One Stop Shop, and consumer protection rules on returns and pricing differ by market.',
    questions: [
      'Which system is the source of truth for stock?',
      'How often do customers find stock or delivery problems before you do?',
      'Can you tie marketing spend to orders and margin today?',
      'Which markets and marketplaces are planned next?',
    ],
    faqs: [
      { q: 'Do you work with Shopify and similar platforms?', a: 'Yes. We integrate common ecommerce platforms and marketplaces with ERP, warehouse and marketing systems, and build custom features where the platform falls short.' },
    ],
  },

  'agetech-care': {
    landscape: 'Care providers and agetech companies use monitoring sensors, alarms, care planning software, rostering, family communication apps and health records. The people using devices are often older adults who will not troubleshoot them.\n\nThe central risk is alert fatigue: if monitoring raises too many false alarms, staff stop trusting it.',
    uses: [
      { title: 'Alert triage', text: 'Reducing false alarms by combining signals and context before alerting a person.' },
      { title: 'Care records', text: 'Integrating care planning, rostering and monitoring so staff see one picture.' },
      { title: 'Simple devices', text: 'Designing devices and apps that work without setup or troubleshooting by the user.' },
      { title: 'Family and carer communication', text: 'Apps that share the right information with families while respecting privacy.' },
    ],
    rules: 'Care providers are regulated, for example by the Care Quality Commission in England. Health and care data is special category data under UK and EU GDPR, and protected health information in the US. Devices that make medical claims may be regulated as medical devices. Accessibility matters for users with impaired sight, hearing or dexterity.',
    questions: [
      'How many alerts can staff realistically act on per shift?',
      'What does a false alarm cost in trust and staff time?',
      'Who sets up and maintains devices in the home?',
      'Does the product make any claim that could make it a medical device?',
    ],
    faqs: [
      { q: 'How do you reduce false alarms?', a: 'By combining several signals, learning normal patterns for each person where data allows, and testing alert rules with care staff before they go live.' },
    ],
  },

  'research-development': {
    landscape: 'R&D teams work with lab equipment, simulation tools, prototypes, research papers and project management systems, under pressure from a roadmap that already uses most of the team\'s capacity.\n\nThe usual hold-up is a funding or go ahead call that depends on a feasibility result no one has had the hours to work out.',
    uses: [
      { title: 'Feasibility studies', text: 'Answering whether something can be built, at what cost and risk, before a budget is committed.' },
      { title: 'Prototypes that answer a question', text: 'Building the smallest prototype that tests the critical assumption, not a demo.' },
      { title: 'Simulation', text: 'Modelling designs before building them, where physics or data allow.' },
      { title: 'Research software', text: 'Turning experimental code into tools other researchers can rely on.' },
    ],
    rules: 'Research work raises questions of intellectual property ownership, confidentiality and, for some technologies, export controls on dual use items. Grant funded and tax credit eligible work often requires documented evidence of the technical uncertainty addressed.',
    questions: [
      'What decision is waiting on the answer?',
      'What evidence would change that decision?',
      'Who owns the intellectual property produced?',
      'Do any export control or grant rules apply?',
    ],
    faqs: [
      { q: 'Can you work alongside our internal R&D team?', a: 'Yes. We often take one question off the roadmap so the internal team can stay focused, and hand over findings, data and prototypes at the end.' },
    ],
  },

  'biotechnology-life-sciences': {
    landscape: 'Life sciences teams use laboratory instruments, a laboratory information management system, electronic lab notebooks, analysis scripts and notebooks, and cloud compute. Much analysis lives in code written by one scientist.\n\nThe challenge is reproducibility: analysis that works for its author must also work for the next person, and stand up to review.',
    uses: [
      { title: 'Reproducible pipelines', text: 'Turning notebook analysis into versioned, tested pipelines others can run.' },
      { title: 'Instrument and LIMS integration', text: 'Connecting instrument output to the LIMS so data is not copied by hand.' },
      { title: 'Data platforms', text: 'Storing experimental data with metadata so it can be found and reused.' },
      { title: 'Machine learning for research', text: 'Models for screening and analysis, validated on held out data.' },
    ],
    rules: 'Work that supports regulated products follows good practice rules, often called GxP, and US FDA 21 CFR Part 11 for electronic records and signatures. Data integrity principles expect data to be attributable, legible, contemporaneous, original and accurate. Patient and clinical data adds health data protection rules.',
    questions: [
      'Which analyses must be reproducible by someone other than their author?',
      'Does any of the work support a regulatory submission?',
      'Where does instrument data go today, and how is it copied?',
      'Who maintains research code after its author moves on?',
    ],
    faqs: [
      { q: 'Can you work with our existing notebooks?', a: 'Yes. We usually start from the working notebooks, then add version control, tests and packaging so the analysis runs the same way for everyone.' },
    ],
  },

  'electric-vehicles-charging': {
    landscape: 'Charging operators run charge point hardware, a charge point management system, payment and billing, roaming connections, mapping and support. Chargers usually communicate using OCPP.\n\nUptime is the product. When telemetry is weak, drivers report faults before the operator sees them.',
    uses: [
      { title: 'Fault detection', text: 'Using charger telemetry to detect faults and degraded performance before drivers report them.' },
      { title: 'Systems reconciliation', text: 'Making charging sessions, billing and support records agree.' },
      { title: 'Uptime reporting', text: 'Reliable reporting on availability for operations and regulators.' },
      { title: 'Driver apps', text: 'Apps and payment flows that work at the charger without friction.' },
    ],
    rules: 'Public charging is increasingly regulated. The UK Public Charge Point Regulations set reliability, payment and open data requirements. The EU Alternative Fuels Infrastructure Regulation requires ad hoc payment and price transparency. US federally funded chargers must meet the NEVI minimum standards, including uptime and data reporting.',
    questions: [
      'How do you measure uptime today, and does it match what drivers experience?',
      'Which reliability and reporting rules apply to your network?',
      'Do session, billing and support records agree?',
      'Which hardware models produce the most faults?',
    ],
    faqs: [
      { q: 'Do you work with OCPP?', a: 'Yes. OCPP is the common protocol between chargers and management systems, and much of the useful telemetry for fault detection comes through it.' },
    ],
  },

  'water-utilities': {
    landscape: 'Utilities manage long lived assets with SCADA control systems, telemetry added over time, asset management and GIS systems, customer billing and regulatory reporting.\n\nDetection systems such as leak or fault alerts depend on a baseline of normal behavior, which is often not validated.',
    uses: [
      { title: 'Telemetry baselines', text: 'Establishing and validating normal behavior so anomaly detection can be trusted.' },
      { title: 'Leak and fault detection', text: 'Combining flow, pressure and asset data to find problems earlier.' },
      { title: 'Compliance reporting', text: 'Automating the evidence currently assembled by hand at reporting time.' },
      { title: 'Asset planning', text: 'Using condition and failure history to prioritize maintenance and renewal.' },
    ],
    rules: 'Water utilities are heavily regulated, for example under the Safe Drinking Water Act in the US and by Ofwat and the Drinking Water Inspectorate in England and Wales. Control systems are critical infrastructure, so operational technology security and network separation shape any integration.',
    questions: [
      'Has the baseline your detection relies on been validated?',
      'Which compliance reports are assembled by hand?',
      'What may connect to the control network, and through what?',
      'How complete is asset failure history?',
    ],
    faqs: [
      { q: 'Can analytics run without touching control systems?', a: 'Yes. Data can be copied out of control systems in one direction to a separate environment, so analysis never affects operations.' },
    ],
  },

  'chemical-process-industries': {
    landscape: 'Process plants run distributed control systems, process historians, laboratory systems, maintenance management, ERP and document systems for procedures and compliance.\n\nAnswering a simple question, such as why yield dropped last month, often means pulling data from several of these by hand.',
    uses: [
      { title: 'Unified process data', text: 'Combining historian, lab and maintenance data so questions can be answered quickly.' },
      { title: 'Management of change records', text: 'Recording process changes formally and linking them to their effects.' },
      { title: 'Compliance evidence', text: 'Collecting evidence automatically instead of assembling it at audit time.' },
      { title: 'Process optimization', text: 'Models that suggest operating improvements, with engineers making the call.' },
    ],
    rules: 'Process safety regulation shapes this sector: OSHA Process Safety Management in the US, COMAH in the UK and the Seveso III Directive in the EU. Each requires documented management of change, and environmental permits add reporting duties. Control system security is critical.',
    questions: [
      'Which questions take the longest to answer today?',
      'How are process changes recorded?',
      'Which evidence is assembled by hand for audits?',
      'Who must approve any connection to plant systems?',
    ],
    faqs: [
      { q: 'Can you work with our process historian?', a: 'Yes. Historians from the major vendors can export data, and we build pipelines that combine it with lab and maintenance records without affecting plant operations.' },
    ],
  },

  insurance: {
    landscape: 'Insurers run policy administration, claims management, billing, customer systems, rating engines and document management. Underwriting and claims decisions often rely on a few experienced people.\n\nConsistency matters as much as speed, and every decision must be explainable to customers and regulators.',
    uses: [
      { title: 'Claims triage', text: 'Routing claims by complexity and risk so experienced handlers focus where they matter.' },
      { title: 'Claims document intake', text: 'Extracting data from claim forms, invoices and reports with review on uncertain values.' },
      { title: 'Underwriting support', text: 'Models that assist underwriters with explanations they can check.' },
      { title: 'One customer view', text: 'Reconciling policy, claims and customer records.' },
    ],
    rules: 'In the US, insurance is regulated by the states, and many have adopted the NAIC model bulletin on insurers\' use of AI. In the UK the FCA Consumer Duty applies. The EU AI Act classes risk assessment and pricing for life and health insurance as high risk. Data protection rules apply to personal and health data in claims.',
    questions: [
      'Which decisions depend on a few people, and can their judgment be described?',
      'What must be explained to a customer or regulator for each decision?',
      'Do policy, claims and customer systems agree on the same account?',
      'Which AI rules apply in your markets?',
    ],
    faqs: [
      { q: 'Will AI replace claims handlers or underwriters?', a: 'In our view, the realistic use is support: routing, extraction and suggestions that let experienced people handle more cases consistently, with the person accountable for the decision.' },
    ],
  },

  'real-estate-proptech': {
    landscape: 'Property businesses use portfolio and asset management, property management and tenancy systems, accounting, building management systems and energy metering, often bought at different times.\n\nA simple portfolio question can take a week because the answer sits in several systems owned by different teams.',
    uses: [
      { title: 'Portfolio data', text: 'Reconciling portfolio, tenancy and finance data into one reliable view.' },
      { title: 'Building telemetry', text: 'Bringing building management and meter data into usable dashboards.' },
      { title: 'Energy and ESG reporting', text: 'Automating the data collection behind energy and sustainability reports.' },
      { title: 'Tenant services', text: 'Apps and portals for requests, payments and communication.' },
    ],
    rules: 'Tenant data is personal data under GDPR in the UK and EU. Building energy rules are tightening, such as New York City Local Law 97 and the EU Energy Performance of Buildings Directive. In the US, fair housing laws apply to automated tenant screening.',
    questions: [
      'Which portfolio questions take the longest to answer?',
      'Which energy or sustainability reports are due, and where does the data come from?',
      'Who owns the mapping of building telemetry?',
      'Is any tenant screening or pricing automated?',
    ],
    faqs: [
      { q: 'Can you work with our existing property management system?', a: 'Usually yes, through its API or exports. We connect it with accounting and building data rather than replacing it.' },
    ],
  },

  'education-edtech': {
    landscape: 'Education providers use student information systems, learning management systems, assessment tools, video platforms and CRM for admissions. Learner data is split between them.\n\nThe result is that cohort problems become visible after the term ends, when it is too late to help.',
    uses: [
      { title: 'Learner analytics', text: 'Combining enrolment, engagement and assessment data to spot learners at risk during the term.' },
      { title: 'Funder and regulator reporting', text: 'Automating reports that are assembled by hand each cycle.' },
      { title: 'Learning platforms', text: 'Building or extending platforms for courses, assessments and progress tracking.' },
      { title: 'AI tutoring and support', text: 'Assistants that answer from course content, with safeguards for learners.' },
    ],
    rules: 'In the US, FERPA protects student records and COPPA applies to children under 13. In the UK, the Age Appropriate Design Code applies to online services likely to be used by children, alongside UK GDPR. Accessibility standards such as WCAG matter for learners with disabilities.',
    questions: [
      'Which signal would show a learner is at risk early enough to help?',
      'Which reports for funders or regulators take the most time?',
      'Are any users children, and which rules apply?',
      'How will AI tools handle learner data?',
    ],
    faqs: [
      { q: 'Can you integrate with our learning management system?', a: 'Common learning management systems offer APIs and standards such as LTI. We use them to connect data and tools rather than replacing the system.' },
    ],
  },

  'construction-infrastructure': {
    landscape: 'Construction and infrastructure firms use project management and scheduling tools, BIM models, document management, cost control, equipment tracking and subcontractor systems. Site progress often reaches head office as reports typed up days later.\n\nThe plan and site reality drift apart between reporting cycles, and the gap is discovered late.',
    uses: [
      { title: 'Progress from data', text: 'Reporting progress from the systems and site data rather than from written summaries.' },
      { title: 'Document control', text: 'Keeping drawings, changes and approvals traceable.' },
      { title: 'Equipment and materials tracking', text: 'Connecting equipment, deliveries and subcontractor data.' },
      { title: 'Site inspection tools', text: 'Mobile apps and image analysis for inspections and snagging.' },
    ],
    rules: 'BIM information management follows standards such as ISO 19650. In England, the Building Safety Act requires a golden thread of information for higher risk buildings. Health and safety rules such as OSHA in the US shape site data and reporting.',
    questions: [
      'How long after work happens does it appear in reports?',
      'Where do drawing changes and approvals live?',
      'Which data do subcontractors provide, and in what form?',
      'Which projects fall under building safety information rules?',
    ],
    faqs: [
      { q: 'Do you work with BIM data?', a: 'Yes. BIM models can be connected to schedules, costs and site data, so progress and changes can be tracked against the model.' },
    ],
  },

  telecommunications: {
    landscape: 'Telecom operators run network management and monitoring, operations and business support systems, billing, CRM and field service tools. Network data moves fast while customer and business systems update slowly.\n\nThe operational picture is often assembled nightly while questions are asked hourly.',
    uses: [
      { title: 'Fault correlation', text: 'Linking network alarms, customer complaints and field work to find root causes faster.' },
      { title: 'Near real time reporting', text: 'Moving key operational data from nightly batches to frequent updates.' },
      { title: 'Customer impact', text: 'Showing which customers are affected by a network event.' },
      { title: 'Field service', text: 'Improving dispatch and job data for field engineers.' },
    ],
    rules: 'Telecom operators face strict security and data rules: the Telecommunications (Security) Act in the UK, CPNI rules from the FCC in the US, and NIS2 in the EU. Lawful intercept and data retention obligations shape where data may go.',
    questions: [
      'Which operational questions are asked hourly but answered daily?',
      'How are network faults linked to customer complaints today?',
      'Which security rules apply to the systems involved?',
      'Where may customer and network data be processed?',
    ],
    faqs: [
      { q: 'Can you work alongside our network vendors?', a: 'Yes. We connect data from vendor tools rather than replacing them, and work within the access rules your security team sets.' },
    ],
  },
};
