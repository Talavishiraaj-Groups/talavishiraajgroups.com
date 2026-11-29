import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/CalculatorPage';
import { BreakEvenCalculator } from '@/components/BreakEvenCalculator';
import { withLegacySeo } from '@/lib/seo';

const PATH = '/tools/break-even-calculator';
const DESCRIPTION =
  'Free break-even calculator: enter fixed costs, price and variable cost per unit to see the units and sales you need each month, your contribution margin and a profit target.';

export const metadata: Metadata = withLegacySeo(PATH, { title: 'Break-even calculator', description: DESCRIPTION });

const faq = [
  {
    q: 'How do you calculate the break-even point?',
    a: 'Divide your fixed costs by the contribution per unit, which is the price minus the variable cost of each sale. With $20,000 of fixed costs a month, a $99 price and $30 of variable cost, you break even at 290 units, about $28,710 in sales.',
  },
  {
    q: 'What is the contribution margin?',
    a: 'It is the share of each sale left to cover fixed costs and profit: price minus variable cost, divided by price. A $99 sale with $30 of variable cost has a $69 contribution, a 70% margin.',
  },
  {
    q: 'How do I include a profit target?',
    a: 'Add the monthly profit you want to your fixed costs and divide by the contribution per unit. The calculator shows the units and sales needed for that profit.',
  },
  {
    q: 'What if I sell several products?',
    a: 'Use a weighted average: the average price and average variable cost across your sales mix, weighted by how much of each you sell.',
  },
];

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      name="Break-even calculator"
      description={DESCRIPTION}
      lead="Enter your fixed costs, price and variable cost per sale to see how many sales you need each month to cover costs, and how many to reach the profit you want. Your numbers stay in your browser."
      faq={faq}
      section={{ name: 'Tools', path: '/tools' }}
      related={[
        { href: '/resources/roi-payback-calculator', label: 'the ROI and payback calculator' },
        { href: '/resources/software-development-cost-calculator', label: 'the software development cost calculator' },
        { href: '/tools', label: 'all free tools' },
      ]}
    >
      <BreakEvenCalculator />
    </CalculatorPage>
  );
}
