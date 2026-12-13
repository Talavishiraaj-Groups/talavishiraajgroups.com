import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/CalculatorPage';
import { ContractorVsEmployeeCalculator } from '@/components/ContractorVsEmployeeCalculator';
import { withLegacySeo } from '@/lib/seo';

const PATH = '/tools/contractor-vs-employee-cost-calculator';
const DESCRIPTION =
  'Free contractor vs employee cost calculator: compare salary, on-costs, overhead and hiring against a contractor hourly rate, and see the break-even rate for your hours.';

export const metadata: Metadata = withLegacySeo(PATH, { title: 'Contractor vs employee cost calculator', description: DESCRIPTION });

const faq = [
  {
    q: 'How do you compare the cost of a contractor and an employee?',
    a: 'Add up everything the employee costs for the period you need the work: salary, the employer taxes and benefits on top of it, equipment and software, and the one-off cost of hiring. Then multiply the contractor rate by the hours you actually need. An employee at $100,000 with 30% on-costs, $6,000 overhead and $10,000 to hire costs $146,000 in the first year. A contractor at $90 an hour for 120 hours a month costs $129,600.',
  },
  {
    q: 'What is a break-even contractor rate?',
    a: 'It is the hourly rate at which the contractor and the employee cost the same for the hours you need. Divide the employee cost for the period by the hours of work. In the example above that is $146,000 divided by 1,440 hours, about $101 an hour.',
  },
  {
    q: 'Why does the number of hours matter so much?',
    a: 'An employee is paid for a full working year, including holidays and quiet weeks. A contractor is paid only for hours billed. When you need fewer hours than a full-time role, or the work stops after a few months, a higher hourly rate can still cost less in total.',
  },
  {
    q: 'Can I choose contractor or employee on cost alone?',
    a: 'No. How the person works decides their status: who sets the hours, who controls how the work is done, and whether they work for others. In the US the IRS and the Department of Labor set the tests; in the UK, HMRC applies the off-payroll working rules (IR35). Check the status before deciding on cost.',
  },
];

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      name="Contractor vs employee cost calculator"
      description={DESCRIPTION}
      lead="Enter what an employee would cost you, all in, and what a contractor charges by the hour. You see which costs less for the hours and months you need, and the contractor rate at which the two cost the same. Your numbers stay in your browser."
      faq={faq}
      section={{ name: 'Tools', path: '/tools' }}
      related={[
        { href: '/in-house-vs-agency', label: 'in house vs agency' },
        { href: '/blog/freelance-developer-vs-agency', label: 'freelance developer vs agency' },
        { href: '/tools', label: 'all free tools' },
      ]}
    >
      <ContractorVsEmployeeCalculator />
    </CalculatorPage>
  );
}
