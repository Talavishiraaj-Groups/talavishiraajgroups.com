import type { CaseDepth } from './types';

/** General lessons and self checks only. Nothing here adds facts about the engagements themselves. */
export const caseDepth: Record<string, CaseDepth> = {
  'ai-led-outbound-growth-engine': {
    lessons: [
      { title: 'Write qualification down before scaling outreach', text: 'If only one person can tell a good lead from a bad one, more outreach just creates more work for that person. A written profile and scoring rules let others share the load.' },
      { title: 'Build on the CRM people already use', text: 'Replacing the CRM at the same time as changing the sales motion doubles the change. Improving the structure underneath the existing tool keeps adoption easier.' },
      { title: 'Measure conversations, not messages', text: 'Sent emails and open rates say little. Qualified conversations per week is the measure that connects outreach to revenue.' },
    ],
    check: [
      'Could someone other than the founder decide which accounts to contact this week?',
      'Is the ideal customer written down in a way two people would apply the same way?',
      'Can you see, for each lead, where it came from and what happened next?',
      'Would the pipeline survive the founder taking two weeks off?',
    ],
  },
  'founder-operations-cockpit': {
    lessons: [
      { title: 'Visibility comes before delegation', text: 'People cannot take over work whose state they cannot see. A shared view of work, risks and next actions is often the step that makes delegation possible.' },
      { title: 'Use the tools already in place', text: 'A new platform asks the team to change habits mid quarter. Pulling data from the tools already used gets a view working faster.' },
      { title: 'Let the system surface stalls', text: 'Reviewing every item by hand does not scale. Rules that flag stalled deals, ageing candidates and blocked tasks put attention where it is needed.' },
    ],
    check: [
      'Do follow ups get missed because nobody can see them?',
      'Does important work surface only when it is already urgent?',
      'Is the state of hiring, delivery and sales spread across different sheets and chats?',
      'Would a new manager know what to do next without asking you?',
    ],
  },
  'ai-workflow-notebook-to-production': {
    lessons: [
      { title: 'Most of the work is not the model', text: 'Error handling, contracts between components and observability make up most of the effort between a working prototype and a dependable service.' },
      { title: 'Define contracts between parts', text: 'Splitting a notebook into modules with clear inputs and outputs makes failures easier to find and parts easier to replace.' },
      { title: 'Roll out in stages', text: 'Internal testing, then a controlled group, then wider use, gives evidence at each step before more people depend on the system.' },
    ],
    check: [
      'Does your AI workflow run only on one person\'s machine or notebook?',
      'Would you know if it failed overnight?',
      'Is there a fallback when the model is unsure or a service is down?',
      'Could another team call it as a service today?',
    ],
  },
  'decision-heavy-workflow-automation': {
    lessons: [
      { title: 'Separate judgment from unwritten rules', text: 'Many decisions that look like expert judgment follow rules that were never written down. Writing them down shows which ones can be automated.' },
      { title: 'Keep people where judgment is real', text: 'Human checkpoints placed only at genuine judgment calls keep quality high without slowing every case.' },
      { title: 'Record the exceptions', text: 'Exceptions are where the rules are incomplete. Logging them gives a path to improving the rules over time.' },
    ],
    check: [
      'Do routine decisions wait for one of a few experts?',
      'Would two experts make the same call on the same case?',
      'Could the rules behind most decisions be written on a page?',
      'What happens to the work when an expert is away?',
    ],
  },
  'live-operations-visibility-layer': {
    lessons: [
      { title: 'Agree on facts first', text: 'Teams in different locations often disagree because each sees a different, slightly stale picture. A shared live view removes the argument about facts.' },
      { title: 'Capture events, not reports', text: 'Recording operational events as they happen gives fresher and more trustworthy data than collecting written updates.' },
      { title: 'Pair alerts with a next action', text: 'An anomaly flag is more useful when it comes with a suggested next step and an owner.' },
    ],
    check: [
      'Do issues come to light days after they start?',
      'Do sites or teams argue about what actually happened?',
      'Is reporting assembled from emails and calls?',
      'Does leadership see the same numbers as the teams doing the work?',
    ],
  },
  'structured-sales-hiring-engine': {
    lessons: [
      { title: 'Treat hiring as a pipeline', text: 'Explicit stages, criteria and owners make hiring measurable in the same way a sales pipeline is.' },
      { title: 'Use rubrics to make decisions comparable', text: 'Written evaluation criteria reduce inconsistent decisions and make it easier to train new interviewers.' },
      { title: 'Automate the communication', text: 'Reminders and status updates for candidates and reviewers cut drop off without adding recruiter time.' },
    ],
    check: [
      'Do you know where candidates drop out of your hiring process?',
      'Do interviewers judge candidates against the same written criteria?',
      'Do candidates wait days without hearing anything?',
      'Could you hire twice as many people next quarter with the same process?',
    ],
  },
  'own-website-search-and-ai-visibility': {
    lessons: [
      { title: 'Answer the exact question', text: 'Pages that answer the specific cost, risk and comparison questions buyers type, with sources, earn more visibility than pages describing the company.' },
      { title: 'Make every page readable by machines', text: 'Structured data, sitemaps, llms.txt and plain text versions help search engines and AI assistants understand and quote the site.' },
      { title: 'Track the source of every enquiry', text: 'Recording the first page and source of each visitor shows which content actually brings leads.' },
    ],
    check: [
      'Does your site answer the questions buyers type before they contact a supplier?',
      'Can AI assistants read and quote your pages?',
      'Do you know which page each enquiry came from?',
      'Is your site submitted to Bing as well as Google?',
    ],
  },
};
