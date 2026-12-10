import type { ServiceDepth } from './types';

export const productOpsDepth: Record<string, ServiceDepth> = {
  'mvp-development': {
    scope: [
      { title: 'The riskiest assumption', text: 'An MVP exists to test something. If the risk is whether customers will pay, a landing page or concierge version may be enough. If the risk is technical, a prototype comes first.' },
      { title: 'What must work at launch', text: 'Payments, accounts, admin tools and integrations are often needed even in a first version. Listing them honestly keeps the estimate real.' },
      { title: 'What it must grow into', text: 'A first release built on sound foundations can grow. One built as a throwaway usually gets rewritten. We agree which you want.' },
    ],
    steps: [
      { title: 'Scoping workshop', text: 'We name the assumption that matters most, list everything else and cut what does not help test it.' },
      { title: 'Architecture and prototype', text: 'We choose a stack your future team can hire for, and build a technical prototype where the risk is technical.' },
      { title: 'Build the first release', text: 'The first version is designed and built in short increments, with analytics measuring whether the assumption holds.' },
      { title: 'Learn and decide', text: 'After launch we review the data with you and plan what to build, buy or drop next.' },
    ],
    deliverables: [
      'A first release in the hands of real users',
      'Analytics that show whether the key assumption held',
      'Code and architecture a future team can build on',
      'A written plan for the next stage',
      'Code, accounts and data set up so they are yours once the work is paid for',
    ],
    mistakes: [
      { title: 'Building the full product', text: 'An MVP that includes every feature takes too long to learn from. Cut until it hurts, then cut once more.' },
      { title: 'Not measuring the assumption', text: 'Launching without analytics tied to the key question leaves you with opinions instead of evidence.' },
      { title: 'Choosing an obscure stack', text: 'Unusual technology makes the next hire harder. Choose tools with a large talent pool unless there is a strong reason not to.' },
    ],
    faqs: [
      { q: 'Should an MVP be no code?', a: 'Sometimes. No code tools can test demand cheaply. When the product depends on custom logic, integrations or scale, a coded first version avoids an early rebuild.' },
      { q: 'Do you work with non technical founders?', a: 'Yes. We explain decisions in plain terms, set up accounts in your name and document everything so you can hire your own team later.' },
    ],
  },

  'hardware-product-development': {
    scope: [
      { title: 'Mechanical, electronic or both', text: 'An enclosure redesign is a different job from a new device with custom electronics, firmware and an app. Each discipline adds design, testing and coordination.' },
      { title: 'Certification needs', text: 'Products sold in the US, UK and EU usually need safety and radio certifications. Planning for them early avoids redesign later.' },
      { title: 'Target volume and cost', text: 'A product made in hundreds is designed differently from one made in tens of thousands. Volume decides materials, processes and tooling.' },
    ],
    steps: [
      { title: 'Concept and requirements', text: 'We define what the product must do, its cost target, the environment it works in and the certifications it needs.' },
      { title: 'Design and simulation', text: 'Mechanical design and CAD modelling, with simulation where loads, heat or fluid flow matter, run alongside electronics and firmware design.' },
      { title: 'Prototype and test', text: 'Rapid prototypes and test rigs check the design against requirements, and each round feeds the next.' },
      { title: 'Design for manufacture', text: 'Before tooling, we review the design with manufacturing in mind to reduce cost, assembly steps and failure risk.' },
    ],
    deliverables: [
      'A working prototype tested against requirements',
      'CAD models, drawings and a bill of materials',
      'Simulation and test reports',
      'A design for manufacture review',
      'Integrated electronics, firmware and app where in scope',
    ],
    mistakes: [
      { title: 'Designing before requirements are clear', text: 'Changing a requirement after tooling is very costly. Agree targets for cost, environment and certification first.' },
      { title: 'Leaving certification to the end', text: 'Failing a certification test late can force a redesign. Design to the standard from the start.' },
      { title: 'Separate teams for hardware and software', text: 'When mechanical, electronics and software teams work apart, integration problems appear late. Design them together.' },
    ],
    faqs: [
      { q: 'Do you manufacture products?', a: 'We design and prototype, and prepare the design for manufacture. We can help you choose and work with manufacturing partners, but we are not a factory.' },
      { q: 'Who owns the designs?', a: 'Under our intellectual property policy, deliverables created for you, such as CAD files, drawings and documentation, become your property on full payment unless the contract says otherwise. Our internal tools and reusable frameworks stay ours.' },
    ],
  },

  'iot-and-embedded-development': {
    scope: [
      { title: 'Device count', text: 'Ten devices in a pilot can be managed by hand. Thousands in the field need secure provisioning, remote updates and monitoring designed in from the start.' },
      { title: 'Connectivity', text: 'Wi-Fi, cellular, Bluetooth and low power networks each have different costs, coverage and power demands.' },
      { title: 'Power and environment', text: 'Battery life, temperature, moisture and vibration constrain hardware and firmware choices.' },
    ],
    steps: [
      { title: 'Architecture', text: 'We design the full path from sensor to firmware to cloud to app, including how devices are identified and updated.' },
      { title: 'Firmware and sensors', text: 'Firmware is written and tested on target hardware, with sensor integration and power management.' },
      { title: 'Cloud and apps', text: 'Telemetry ingestion, storage, dashboards and companion apps are built alongside the device.' },
      { title: 'Field readiness', text: 'Over the air updates, secure provisioning and device management are tested before devices leave the lab.' },
    ],
    deliverables: [
      'Firmware running on your hardware with sensor integration',
      'Cloud ingestion and storage for device telemetry',
      'Secure provisioning and over the air updates',
      'Companion mobile or web apps',
      'Device management and monitoring for fleet scale',
    ],
    mistakes: [
      { title: 'No update path', text: 'Devices shipped without a safe remote update mechanism cannot be fixed in the field. Build updates in from the first version.' },
      { title: 'Shared credentials', text: 'Using one key for every device means one leak exposes the whole fleet. Each device needs its own identity.' },
      { title: 'Designing for the pilot only', text: 'What works for ten devices often breaks at thousands. Plan provisioning and monitoring for the target fleet size.' },
    ],
    faqs: [
      { q: 'Which cloud platforms do you use for IoT?', a: 'We work with the major cloud IoT services and with simpler message brokers when they fit. The choice depends on your fleet size, existing cloud and cost.' },
      { q: 'Can you work with hardware we already have?', a: 'Yes. We can write or improve firmware for existing boards, or connect existing devices to a new cloud and app.' },
    ],
  },

  'research-and-feasibility-studies': {
    scope: [
      { title: 'The decision it supports', text: 'A study that supports a go or no go on one product idea is narrower than one comparing several technical routes. The decision defines the scope.' },
      { title: 'How much evidence exists', text: 'Where published research and existing products answer the question, the study is mostly review. Where they do not, experiments or prototypes are needed.' },
      { title: 'Depth of cost and risk analysis', text: 'Some clients need a direction. Others need cost and risk ranges good enough for an investment committee.' },
    ],
    steps: [
      { title: 'Frame the question', text: 'We write down the decision the study must support and what evidence would change it.' },
      { title: 'Review what is known', text: 'We review published research, standards, patents where relevant and existing products.' },
      { title: 'Fill the gaps', text: 'Where evidence is missing, we run experiments, build quick prototypes or simulate.' },
      { title: 'Report', text: 'You receive a written finding with the evidence, options, cost and risk ranges, a recommendation and its limits.' },
    ],
    deliverables: [
      'A written feasibility report with evidence and sources',
      'Options compared on cost, risk and time',
      'Results of any experiments or prototypes',
      'A recommendation and the conditions under which it would change',
      'A list of open questions for the next stage',
    ],
    mistakes: [
      { title: 'Studying without a decision', text: 'Research without a defined decision tends to grow without end. Frame the decision first.' },
      { title: 'Seeking confirmation', text: 'A study commissioned to justify a decision already made is wasted. Be ready for a no.' },
      { title: 'Skipping existing work', text: 'Many questions are already answered in published research or products. Review before you experiment.' },
    ],
    faqs: [
      { q: 'Can a feasibility study end in a no?', a: 'Yes, and it should be allowed to. A clear no with evidence saves the budget of building the wrong thing.' },
      { q: 'Do you sign confidentiality agreements?', a: 'Yes. Feasibility work often touches unreleased ideas. Project information is treated as confidential, and we can sign a non disclosure agreement before detailed discussion.' },
    ],
  },

  'process-redesign': {
    scope: [
      { title: 'How many teams the process crosses', text: 'A process inside one team is quick to map and change. One that crosses sales, operations and finance needs more interviews and more agreement.' },
      { title: 'How documented it is today', text: 'When the real process lives in people\'s habits, mapping takes longer, and it is also where the biggest gains usually hide.' },
      { title: 'Whether systems must change', text: 'Some redesigns need only new roles and rules. Others need changes to software, which adds build work.' },
    ],
    steps: [
      { title: 'Map how work really flows', text: 'We follow real cases through the process with the people who do the work, noting handoffs, waits and rework.' },
      { title: 'Find the bottlenecks', text: 'Using real volumes and times, we find where work waits, where decisions stall and where errors start.' },
      { title: 'Redesign', text: 'We design a process with fewer handoffs and clear decision rights, and test it with the people who will run it.' },
      { title: 'Document and support', text: 'The new process, roles and rules are documented, and system changes are built where the design needs them.' },
    ],
    deliverables: [
      'A map of the current process with bottlenecks marked',
      'A redesigned process with clear roles and decision rights',
      'Written procedures the team can follow',
      'A list of system changes needed, built where in scope',
      'Measures to show whether the new process works',
    ],
    mistakes: [
      { title: 'Designing from the org chart', text: 'Official process documents rarely match how work happens. Map real cases.' },
      { title: 'Buying software to fix a process', text: 'New software on a broken process speeds up the problem. Fix the flow first.' },
      { title: 'Redesigning without the people involved', text: 'Processes designed without the people who run them do not get adopted.' },
    ],
    faqs: [
      { q: 'How is this different from management consulting?', a: 'We map and redesign the process, and we can also build the systems and automation it needs, so the design does not stop at a slide deck.' },
      { q: 'Will people have to change how they work?', a: 'Usually yes, which is why we design with them rather than for them. Changes they helped shape are far more likely to stick.' },
    ],
  },

  'operations-dashboards': {
    scope: [
      { title: 'How many numbers matter', text: 'A small set of measures that drive decisions is better than a wall of charts. Agreeing them is the first and most important step.' },
      { title: 'Where the data lives', text: 'Data in tools with good APIs is quick to connect. Data in spreadsheets and email needs structure first.' },
      { title: 'Who will use it', text: 'A founder view, team views and alerts for specific roles each need their own design.' },
    ],
    steps: [
      { title: 'Agree the numbers', text: 'We work with leadership to choose the few numbers that drive decisions, with a clear definition and owner for each.' },
      { title: 'Connect the sources', text: 'We connect the tools where work already happens, so numbers update without manual collation.' },
      { title: 'Build views and alerts', text: 'Dashboards are built for leadership and each team, with alerts when a number needs a decision.' },
      { title: 'Review and adjust', text: 'After a few weeks of use, we review which views are used and adjust the rest.' },
    ],
    deliverables: [
      'Dashboards that update automatically from your tools',
      'A definition and owner for every number shown',
      'Alerts when something needs a decision',
      'Views for leadership and for each team',
      'Documentation on adding or changing measures',
    ],
    mistakes: [
      { title: 'Too many charts', text: 'Dashboards that show everything get ignored. Show what drives decisions.' },
      { title: 'Numbers without owners', text: 'A number nobody owns is a number nobody acts on.' },
      { title: 'Manual updates', text: 'Dashboards filled by hand go stale. Connect them to the source.' },
    ],
    faqs: [
      { q: 'Which dashboard tools do you use?', a: 'We pick based on your stack and budget, from tools such as Looker Studio, Power BI or Metabase to custom views inside an application when that fits better.' },
      { q: 'Can dashboards include data from spreadsheets?', a: 'Yes, though spreadsheets edited by many people break easily. We often give recurring spreadsheet data a simple structured home first.' },
    ],
  },

  'governance-and-risk-frameworks': {
    scope: [
      { title: 'Regulatory exposure', text: 'Regulated sectors such as healthcare, finance and insurance need more documented evidence than an unregulated business.' },
      { title: 'How much AI and vendor use exists', text: 'The number of AI tools, agents and suppliers handling your data drives the size of the review and approval process.' },
      { title: 'Who must see the evidence', text: 'Internal leadership, auditors and enterprise customers each ask for different proof.' },
    ],
    steps: [
      { title: 'Current state', text: 'We review how decisions are made today, which AI tools and vendors are in use, and where incidents have occurred.' },
      { title: 'Design the rules', text: 'We set decision rights, escalation paths and approval rules sized to your risk, not to a generic template.' },
      { title: 'Write playbooks', text: 'Incident and outage playbooks name who does what, in what order, and who must be told.' },
      { title: 'Evidence and adoption', text: 'We prepare evidence packs for audits and customers, and brief the teams who must follow the framework.' },
    ],
    deliverables: [
      'Decision rights and escalation paths',
      'An AI use policy with approval rules for tools and agents',
      'A vendor and third party risk review process',
      'Incident and outage playbooks',
      'Evidence packs for audits and enterprise customers',
    ],
    mistakes: [
      { title: 'Policies nobody reads', text: 'Long policies written for auditors are ignored by staff. Keep rules short and usable.' },
      { title: 'Banning AI outright', text: 'Bans push AI use into personal accounts you cannot see. Clear approval rules are safer.' },
      { title: 'No rehearsal', text: 'Incident plans that were never practiced fail when needed. Run short exercises.' },
    ],
    faqs: [
      { q: 'Do you help with regulations like the EU AI Act?', a: 'We help you understand which obligations apply to your use of AI and build the processes to meet them. For legal interpretation, we work alongside your legal advisers rather than replacing them.' },
      { q: 'How long should an AI use policy be?', a: 'Short enough that staff read it. A few pages covering what is allowed, what needs approval and what is not allowed usually works better than a long document.' },
    ],
  },
};
