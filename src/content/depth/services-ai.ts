import type { ServiceDepth } from './types';

export const aiDepth: Record<string, ServiceDepth> = {
  'ai-strategy-and-use-case-assessment': {
    scope: [
      { title: 'How many processes are in question', text: 'An assessment of one department is shorter than one across sales, operations, finance and support. We agree the boundary first so interviews stay focused.' },
      { title: 'How much data is already accessible', text: 'Use cases are only realistic if the data exists and can be reached. Where data is locked in documents or old systems, the assessment includes a look at what it would take to free it.' },
      { title: 'What the board or investors need to see', text: 'Some clients need a ranked list for internal planning. Others need a written case with costs and risks for a board decision. The output shapes the effort.' },
    ],
    steps: [
      { title: 'Interviews', text: 'We talk to the people who run each process about volumes, errors, delays and what they would change, not about AI in the abstract.' },
      { title: 'Score the candidates', text: 'Each possible use case is scored on volume, how repeatable it is, what an error costs, and whether the data exists.' },
      { title: 'Test the top candidates', text: 'For the strongest candidates we check prebuilt products, estimate the cost to build and run, and work out a payback test.' },
      { title: 'Recommendation', text: 'You receive a ranked list with build, buy or wait for each use case, and the measures to track if you proceed.' },
    ],
    deliverables: [
      'A ranked list of AI use cases with the decision each one changes',
      'Build, buy or wait recommendation for each',
      'Rough cost ranges and a payback test for the top candidates',
      'Data and risk notes for each candidate',
      'The before and after measures to track',
    ],
    mistakes: [
      { title: 'Starting with the technology', text: 'Asking where to use a model leads to demos. Asking which decisions are slow, costly or error prone leads to value.' },
      { title: 'Skipping the baseline', text: 'Without measuring how a process performs today, nobody can show later whether AI improved it.' },
      { title: 'Building what is already sold', text: 'Many common AI needs, such as meeting notes or support drafting, are available as products. Building them again is rarely worth it.' },
    ],
    faqs: [
      { q: 'Do we need an AI strategy before building anything?', a: 'Not a long document. You need a clear view of which two or three use cases are worth doing, how you will measure them and what data they need. That is what the assessment produces.' },
      { q: 'Is this the same as Prism?', a: 'They are related. Prism is our structured engagement for deciding whether to build, buy or wait on a specific initiative. The use case assessment looks across the business to find which initiatives deserve that decision.' },
    ],
  },

  'ai-agent-development': {
    scope: [
      { title: 'What the agent is allowed to do', text: 'An agent that drafts replies for a person to send is far simpler than one that updates records, issues refunds or places orders. Every action with real consequences needs limits, approvals and audit.' },
      { title: 'How many tools it uses', text: 'Each system the agent reads from or acts in adds integration, permission design and testing.' },
      { title: 'How varied the cases are', text: 'Agents handle narrow, repeatable tasks well. The more varied and ambiguous the cases, the more evaluation and human review the design needs.' },
    ],
    steps: [
      { title: 'Task analysis', text: 'We break the work into steps and decide which an agent should take, which need a person, and which should simply be automated without AI.' },
      { title: 'Prebuilt or custom', text: 'We compare available agent products with a custom build on fit, control and running cost.' },
      { title: 'Design and limits', text: 'The agent gets only the tool access it needs, spending and action limits, approval points and a full log of what it did and why.' },
      { title: 'Evaluate, then release', text: 'The agent is tested against real past cases with agreed pass criteria, then released to a small scope with monitoring and a way to switch it off.' },
    ],
    deliverables: [
      'A working agent connected to the tools it needs, with least privilege access',
      'Action limits, approval points and a complete audit log',
      'An evaluation set of real cases with pass criteria',
      'Monitoring of cost, errors and outcomes',
      'A documented way to pause or switch off the agent',
    ],
    mistakes: [
      { title: 'Giving broad access to save time', text: 'An agent with admin rights can do admin damage. Grant the narrowest access that lets it complete the task.' },
      { title: 'No evaluation before release', text: 'Demos show the good cases. Evaluation on real cases shows how often and how badly the agent fails.' },
      { title: 'Unclear responsibility', text: 'Decide in advance who reviews the agent\'s actions and who is accountable when it gets something wrong.' },
    ],
    faqs: [
      { q: 'What is the difference between an agent and automation?', a: 'Automation follows fixed rules. An agent uses a language model to decide which steps to take, which helps with varied cases but needs limits and evaluation. If fixed rules cover the work, plain automation is cheaper and more predictable.' },
      { q: 'Which models do you use for agents?', a: 'We choose per task by quality, cost and data handling terms, and keep the design able to switch models. Models change quickly, and being tied to one is a risk.' },
    ],
  },

  'ai-chatbot-development': {
    scope: [
      { title: 'Where the answers come from', text: 'A bot that answers from a help center is simpler than one that reads orders, accounts or contracts. Each data source adds retrieval and permission work.' },
      { title: 'Who it serves', text: 'A public website bot, a customer portal assistant and an internal staff assistant have different risks and different testing needs.' },
      { title: 'What happens when it does not know', text: 'Handover to a person, ticket creation and escalation rules are part of the scope, not an afterthought.' },
    ],
    steps: [
      { title: 'Compare with off the shelf', text: 'We price the chatbot products that would fit your needs and compare them with a custom build over the period you care about.' },
      { title: 'Collect real questions', text: 'We gather the questions customers or staff actually ask, from tickets, emails and search logs, and agree what a good answer looks like.' },
      { title: 'Build retrieval and the bot', text: 'Your content is indexed for retrieval, the model is chosen by cost and quality, and the bot is built with the handover path in place.' },
      { title: 'Test, launch and tune', text: 'The bot must pass the evaluation set before launch. After launch we review conversations and improve content and retrieval.' },
    ],
    deliverables: [
      'A chatbot answering from your own content, with sources shown where useful',
      'An evaluation set of real questions with pass criteria',
      'Handover to staff when the bot is unsure',
      'Conversation logs and a review process',
      'Running cost tracking per conversation',
    ],
    mistakes: [
      { title: 'Feeding it out of date content', text: 'A chatbot repeats whatever is in its sources. Old policies and stale help pages become confident wrong answers.' },
      { title: 'Measuring launch, not answers', text: 'Track how often answers are correct and how often people still need a human, not just the number of conversations.' },
      { title: 'Hiding the exit', text: 'Customers who cannot reach a person get frustrated. An easy handover keeps the bot helpful instead of a barrier.' },
    ],
    faqs: [
      { q: 'Will the chatbot make things up?', a: 'Language models can produce wrong answers. We reduce that by answering only from your retrieved content, testing against real questions and handing over to a person when confidence is low. No design removes the risk entirely, so we tell you where it remains.' },
      { q: 'Can it answer in more than one language?', a: 'Yes. Current models handle many languages well. We test the languages your customers use, because quality varies, and keep your source content accurate in each.' },
    ],
  },

  'workflow-automation': {
    scope: [
      { title: 'Volume and repetition', text: 'Automation pays when a step happens often and the same way. Rare or highly variable steps are usually better left to people.' },
      { title: 'Which tools are involved', text: 'Steps inside tools with good native automation or common connectors are quick. Older systems without APIs need more engineering.' },
      { title: 'What an error costs', text: 'Automating a step where mistakes are expensive needs validation, exception handling and review, which adds effort but protects you.' },
    ],
    steps: [
      { title: 'Map the work', text: 'We sit with the people who do the work and map each step, including the workarounds and copy and paste that never appear in process documents.' },
      { title: 'Pick what to automate', text: 'Each step is tested on volume, repeatability and error cost. Only the steps that pass are automated.' },
      { title: 'Build with the simplest tool', text: 'We use native features first, then low code platforms, and custom code only where volume or complexity justify it.' },
      { title: 'Measure and refine', text: 'We measure time and errors before and after, and route exceptions to a person quickly so odd cases do not get stuck.' },
    ],
    deliverables: [
      'Automated workflows running in your tools',
      'A process map showing what is automated and what stays manual',
      'Exception handling that routes odd cases to a person',
      'Before and after measures of time and errors',
      'Documentation and owners for each automation',
    ],
    mistakes: [
      { title: 'Automating a broken process', text: 'Automating a process with unnecessary steps makes the waste faster. Simplify first, then automate.' },
      { title: 'No owner for automations', text: 'Automations break when tools change. Each one needs a named owner who is alerted when it fails.' },
      { title: 'Ignoring the exceptions', text: 'Most effort hides in the cases that do not fit. Design how they reach a person from the start.' },
    ],
    faqs: [
      { q: 'Do you use Zapier, Make or Power Automate?', a: 'Where they fit, yes. Low code platforms are often the cheapest route. We move to custom code when the platform cost grows with volume, or the logic is too complex to maintain in a visual tool.' },
      { q: 'Where does AI fit in workflow automation?', a: 'AI helps with steps that involve reading or judgment, such as classifying emails or extracting values from documents. Steps with fixed rules are better handled by ordinary automation.' },
    ],
  },

  'document-processing-automation': {
    scope: [
      { title: 'How many document types and layouts', text: 'One invoice layout from one supplier is simple. Hundreds of suppliers, each with their own layout, plus handwritten or scanned documents, need more training and review design.' },
      { title: 'Where the data goes', text: 'Posting extracted values into an ERP, claims system or CRM needs validation against the records already there.' },
      { title: 'How much review is acceptable', text: 'The balance between automatic posting and human review depends on what an undetected error costs. That decision drives the design.' },
    ],
    steps: [
      { title: 'Collect samples and cost errors', text: 'We gather a representative set of your documents and work out what each type of error costs, before setting accuracy targets.' },
      { title: 'Extraction and classification', text: 'Models are configured and tuned on your own documents, with confidence scores for every value.' },
      { title: 'Review screen', text: 'Uncertain documents go to a screen showing the original, the extracted values and what was uncertain, so a person can fix them quickly.' },
      { title: 'Posting and monitoring', text: 'Approved values are posted into your systems, with tracking of accuracy, review rates and processing time.' },
    ],
    deliverables: [
      'Extraction and classification tuned on your documents',
      'A review screen for uncertain documents',
      'Integration posting values into your systems',
      'Reporting on accuracy, review rate and processing time',
      'Notes on documents that could be replaced by structured forms',
    ],
    mistakes: [
      { title: 'Chasing one accuracy number', text: 'Overall accuracy hides which fields fail. A wrong amount matters more than a wrong reference, so measure by field and by cost.' },
      { title: 'Designing the happy path only', text: 'The value sits in handling uncertain documents fast. A weak review step erases the savings.' },
      { title: 'Automating what a form could remove', text: 'Sometimes the better fix is asking suppliers or customers to submit data in a structured form instead of a document.' },
    ],
    faqs: [
      { q: 'Can it read scanned and handwritten documents?', a: 'Scanned documents, usually yes. Handwriting varies more, and we test on your real samples before promising anything. Poor scans may need a better capture process first.' },
      { q: 'Do we need to train a custom model?', a: 'Often not. Current document AI services and language models handle many documents with configuration and examples. Custom training is worth it for unusual documents at high volume.' },
    ],
  },

  'machine-learning-and-forecasting': {
    scope: [
      { title: 'How much history exists', text: 'Forecasting needs enough history to capture seasons and patterns. Predictive maintenance needs records of past failures. Thin history limits what any model can do.' },
      { title: 'How the prediction will be used', text: 'A forecast shown on a dashboard is simpler than one that sets stock orders automatically. The closer the model is to action, the more testing and review it needs.' },
      { title: 'How fast conditions change', text: 'Markets and machines change. Models need retraining and monitoring, which is ongoing work rather than a one time build.' },
    ],
    steps: [
      { title: 'Data review', text: 'We check volume, history, quality and labels, and tell you plainly if the data cannot support the model yet.' },
      { title: 'Set the bar to beat', text: 'We set a simple baseline, such as last year plus trend, that any model must beat to be worth running.' },
      { title: 'Model development', text: 'Models are built and evaluated on data held back from training, so the results reflect how they will perform on new data.' },
      { title: 'Deployment and monitoring', text: 'The model runs in production with drift monitoring, retraining routines and human review at decisions that carry risk.' },
    ],
    deliverables: [
      'A data review with a clear view on feasibility',
      'A baseline and a model that beats it on held out data',
      'A production pipeline for predictions',
      'Drift monitoring and a retraining process',
      'Documentation of the model, its limits and when not to trust it',
    ],
    mistakes: [
      { title: 'No simple model to beat', text: 'Without a plain comparison such as last year plus trend, a complex model can look impressive while doing no better than a spreadsheet rule.' },
      { title: 'Testing on training data', text: 'A model tested on data it learned from will look far better than it is. Always evaluate on held out data.' },
      { title: 'Deploy and forget', text: 'Model quality drifts as conditions change. Without monitoring, decisions quietly get worse.' },
    ],
    faqs: [
      { q: 'What kinds of forecasting do you do?', a: 'Demand and sales forecasting, capacity and staffing, predictive maintenance from sensor and maintenance records, and risk scoring for decisions such as credit or claims review.' },
      { q: 'Will we understand how the model decides?', a: 'We choose models whose behavior can be explained to the people who use them where that matters, and document which inputs drive predictions and where the model is weak.' },
    ],
  },

  'computer-vision': {
    scope: [
      { title: 'Image conditions', text: 'Lighting, camera angle, motion and dirt on lenses all affect results. Controlled conditions on a production line are easier than outdoor or handheld images.' },
      { title: 'How subtle the target is', text: 'Counting boxes is easier than spotting hairline cracks. The size and variety of what must be detected decides how many example images are needed.' },
      { title: 'Where it runs', text: 'Running on a device at the line, on a local server or in the cloud changes hardware, latency and cost.' },
    ],
    steps: [
      { title: 'Feasibility test', text: 'We test on a sample of your own images or video to see whether the problem is solvable before any larger commitment.' },
      { title: 'Capture setup', text: 'Where needed we advise on cameras, lighting and positioning, because better images often matter more than better models.' },
      { title: 'Training and evaluation', text: 'Models are trained and evaluated against pass criteria you agree, including the cost of missed defects and false alarms.' },
      { title: 'Deployment and new cases', text: 'The system is deployed where it needs to run, with monitoring and a process for adding new defect types over time.' },
    ],
    deliverables: [
      'A feasibility result on your own images',
      'Camera and capture recommendations',
      'A trained model meeting agreed pass criteria',
      'Deployment on device, on site or in the cloud',
      'A process for labeling new examples and retraining',
    ],
    mistakes: [
      { title: 'Training on perfect images', text: 'Models trained on clean sample images fail on real conditions. Collect images from where the system will actually run.' },
      { title: 'Ignoring false alarms', text: 'A system that flags too many good items gets switched off by operators. Balance misses and false alarms by their cost.' },
      { title: 'No plan for change', text: 'New products, packaging or defects appear. Plan how new examples get labeled and added.' },
    ],
    faqs: [
      { q: 'How many images do we need?', a: 'It depends on how subtle and varied the target is. The feasibility test shows how performance improves with more examples, so you can decide on data collection with evidence.' },
      { q: 'Can it run without an internet connection?', a: 'Yes. Models can run on edge devices or local servers at the site, which also helps with speed and with keeping images on premises.' },
    ],
  },

  'ai-prototype-to-production': {
    scope: [
      { title: 'How far the prototype is from real use', text: 'A demo on hand picked examples needs much more work than a pilot already used by a few people on real cases.' },
      { title: 'What it connects to', text: 'Production means real data, real permissions and real systems. Each integration adds work the prototype skipped.' },
      { title: 'Volume and cost', text: 'Model costs that look small in a demo can become large at production volume. Cost control may change the architecture.' },
    ],
    steps: [
      { title: 'Review the prototype', text: 'We study the prototype, its data and its failures, and list what must change to run reliably.' },
      { title: 'Agree pass criteria', text: 'With the business owner we build an evaluation set of real cases and agree what quality is good enough to launch.' },
      { title: 'Harden', text: 'We add logging, cost tracking, fallbacks when the model is unsure, human review where needed and proper access control.' },
      { title: 'Staged rollout', text: 'The system goes live to a small group, then wider, with monitoring and a handover to the team who will run it.' },
    ],
    deliverables: [
      'A production system that passes agreed evaluation criteria',
      'Observability: logs, quality tracking and cost per request',
      'Fallbacks and human review for uncertain cases',
      'A staged rollout plan and handover to your team',
      'A list of known limits and how to watch them',
    ],
    mistakes: [
      { title: 'Judging by the demo', text: 'Prototypes are shown on good examples. Production traffic includes the bad ones. Evaluate on real cases before launch.' },
      { title: 'No cost ceiling', text: 'Usage based model costs grow with traffic. Track cost per request from day one.' },
      { title: 'Nobody rechecking quality', text: 'Model providers update their models and your data shifts over time. Without someone rerunning the evaluation set on a schedule, quality can slip for weeks before anyone notices.' },
    ],
    faqs: [
      { q: 'Why do AI prototypes stall before production?', a: 'Usually because nobody defined what good enough means, the prototype was never tested on messy real data, or the work to connect, secure and monitor it was underestimated. Our process addresses each of those directly.' },
      { q: 'Can you take over a prototype another team built?', a: 'Yes. We start by reviewing it with the people who built it where possible, then decide what to keep and what to rebuild.' },
    ],
  },
};
