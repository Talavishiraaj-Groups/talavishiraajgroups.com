import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/CalculatorPage';
import { HourlyToSalaryCalculator } from '@/components/HourlyToSalaryCalculator';
import { withLegacySeo } from '@/lib/seo';

const PATH = '/tools/hourly-to-salary-calculator';
const DESCRIPTION =
  'Free hourly to salary calculator: turn an hourly rate into yearly, monthly and two-week pay, with overtime and unpaid weeks, or turn a salary into an hourly rate.';

export const metadata: Metadata = withLegacySeo(PATH, { title: 'Hourly to salary calculator', description: DESCRIPTION });

const faq = [
  {
    q: 'How do you convert an hourly rate to a yearly salary?',
    a: 'Multiply the hourly rate by the paid hours per week, then by the paid weeks per year. At 40 hours a week and 52 paid weeks that is 2,080 hours, so $25 an hour is $52,000 a year before tax.',
  },
  {
    q: 'How do you convert a salary to an hourly rate?',
    a: 'Divide the yearly salary by the paid hours in the year. A $75,000 salary over 2,080 hours is $36.06 an hour. If the same salary covers 50 hours a week, the real rate drops to $28.85.',
  },
  {
    q: 'How do unpaid weeks change the result?',
    a: 'Each unpaid week removes a full week of pay. At $25 an hour and 40 hours a week, two unpaid weeks bring the year from $52,000 to $50,000. Paid holidays do not change the total, so leave the field at 0 if your time off is paid.',
  },
  {
    q: 'Why is monthly pay not four times weekly pay?',
    a: 'A year has 52 weeks, and 12 months of four weeks only cover 48. Monthly pay is the yearly total divided by 12, which is about 4.33 weeks of pay.',
  },
];

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      name="Hourly to salary calculator"
      description={DESCRIPTION}
      lead="Enter an hourly rate and see the yearly, monthly and two-week pay, with overtime and unpaid weeks counted. Or switch direction and turn a salary into an hourly rate. All figures are before tax, and your numbers stay in your browser."
      faq={faq}
      section={{ name: 'Tools', path: '/tools' }}
      related={[
        { href: '/tools/contractor-vs-employee-cost-calculator', label: 'contractor vs employee cost' },
        { href: '/blog/ai-agent-cost-vs-employee', label: 'AI agent cost vs employee' },
        { href: '/tools', label: 'all free tools' },
      ]}
    >
      <HourlyToSalaryCalculator />
    </CalculatorPage>
  );
}
