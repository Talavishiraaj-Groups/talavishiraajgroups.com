import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/CalculatorPage';
import { SaasMetricsCalculator } from '@/components/SaasMetricsCalculator';
import { withLegacySeo } from '@/lib/seo';

const PATH = '/tools/saas-metrics-calculator';
const DESCRIPTION =
  'Free SaaS metrics calculator: enter monthly revenue per customer, gross margin, churn and acquisition cost to see lifetime value, LTV to CAC and CAC payback months.';

export const metadata: Metadata = withLegacySeo(PATH, { title: 'SaaS metrics calculator: LTV, CAC and payback', description: DESCRIPTION });

const faq = [
  {
    q: 'How do you calculate customer lifetime value for SaaS?',
    a: 'Multiply monthly revenue per customer by your gross margin, then divide by monthly churn. A customer paying $500 a month at an 80% gross margin with 2% monthly churn is worth $500 x 0.8 / 0.02 = $20,000 in gross profit over about 50 months.',
  },
  {
    q: 'What is a good LTV to CAC ratio?',
    a: 'David Skok, in SaaS Metrics 2.0, found that the best SaaS businesses have a lifetime value more than 3 times the cost to acquire a customer, sometimes 7 or 8 times. He presents it as a guideline, and many healthy young companies sit below it while they improve.',
  },
  {
    q: 'How long should it take to recover customer acquisition cost?',
    a: 'Skok\'s guideline is within 12 months, and he notes many of the best SaaS businesses recover it in 5 to 7 months. Divide the cost to acquire a customer by the monthly gross profit from that customer to get the months.',
  },
  {
    q: 'How do I turn monthly churn into yearly churn?',
    a: 'Yearly churn is 1 minus (1 minus monthly churn) to the power of 12. At 2% a month that is about 21.5% of customers lost in a year, not 24%, because each month you lose 2% of a smaller base.',
  },
];

export default function Page() {
  return (
    <CalculatorPage
      path={PATH}
      name="SaaS metrics calculator"
      description={DESCRIPTION}
      lead="Enter what an average customer pays each month, your gross margin, monthly churn and what it costs to win a customer. You get lifetime value, the LTV to CAC ratio and how many months it takes to earn back the acquisition cost. Your numbers stay in your browser."
      faq={faq}
      section={{ name: 'Tools', path: '/tools' }}
      related={[
        { href: '/tools/break-even-calculator', label: 'the break-even calculator' },
        { href: '/resources/roi-payback-calculator', label: 'the ROI and payback calculator' },
        { href: '/tools', label: 'all free tools' },
      ]}
    >
      <SaasMetricsCalculator />
    </CalculatorPage>
  );
}
