/**
 * Written guides shown under each free calculator, keyed by page path. Formulas and method only:
 * any figures are labeled worked examples, never claims about real projects or market prices.
 */
export const toolGuides: Record<string, { title: string; text: string }[]> = {
  '/tools/break-even-calculator': [
    {
      title: 'How to use the result',
      text: 'The break-even point is the number of sales at which revenue exactly covers costs. Below it you lose money each month; above it, each extra sale adds its full contribution to profit. The number is most useful as a test: compare it with the sales you actually make or can realistically expect, and you see how much room you have.\n\nIf break-even sits close to your current sales, small changes matter a lot. A slightly lower price, a supplier increase or one new hire can push you below it. If it sits far below your sales, you have a buffer to invest or to absorb a bad month.',
    },
    {
      title: 'Fixed and variable costs, and where people get them wrong',
      text: 'Fixed costs stay roughly the same whatever you sell: rent, salaries, software subscriptions, insurance and loan repayments. Variable costs rise with every sale: materials, payment processing fees, shipping, sales commission and any usage based hosting.\n\nThe common mistake is leaving costs out. Founders often forget their own pay, payment fees or the support time each customer needs. Another is treating a cost as fixed when it grows with volume, such as cloud hosting. Getting the split right matters more than precision in the totals.',
    },
    {
      title: 'Three ways to lower your break-even point',
      text: 'You can raise the contribution per sale, by increasing price or reducing the variable cost of each sale. You can reduce fixed costs, by cutting subscriptions, renegotiating rent or delaying a hire. Or you can change the mix, selling more of the products that carry a higher contribution.\n\nRaising price usually has the strongest effect, because the whole increase flows to contribution. Test it with the calculator: change the price by a small amount and watch how far the break-even units fall.',
    },
  ],

  '/tools/hourly-to-salary-calculator': [
    {
      title: 'Start from paid hours, not calendar hours',
      text: 'The usual shortcut is 2,080 hours: 40 hours a week for 52 weeks. It only holds when every week is paid in full. If breaks are unpaid, enter the hours you are paid for. If some weeks are unpaid, as in many hourly, seasonal and contract jobs, enter them too, because each one removes a full week from the year.\n\nFor a job with changing shifts, add up the paid hours from the last eight to twelve weeks and use the average.',
    },
    {
      title: 'Comparing a salaried offer with an hourly one',
      text: 'Turn the salary into an hourly rate using the hours you expect to work, not the hours in the contract. A $75,000 salary is $36.06 an hour at 40 hours a week and $28.85 at 50. An hourly job with paid overtime can come out ahead of a salary that looks larger.\n\nThen compare what sits outside the pay: paid holidays, health cover, retirement contributions and how steady the hours are. This calculator leaves those out, so write them down next to the result.',
    },
    {
      title: 'Overtime rules depend on where you work',
      text: 'The calculator applies the multiplier you enter to the overtime hours you enter. In the US, the Fair Labor Standards Act sets at least time and a half after 40 hours in a week for covered workers who are not exempt, and some states add daily limits. Other countries set their own rules or leave it to the contract.\n\nOvertime is rarely the same every week. Work out the year once without it and once with it, and plan on the lower figure.',
    },
  ],

  '/tools/contractor-vs-employee-cost-calculator': [
    {
      title: 'Counting what an employee really costs',
      text: 'Salary is the visible part. On top of it come the employer share of payroll taxes, health and retirement benefits, insurance and paid leave. Your payroll provider or accountant can give you the exact percentage for your company and location; use that rather than a rule of thumb.\n\nThen add what the person needs to work: a laptop, software licences, a desk or home office allowance and training. Finally, add the one-off cost of hiring: recruiter fees, job ads, the hours your team spends interviewing and the weeks before a new hire is fully productive.',
    },
    {
      title: 'Why hours decide the answer',
      text: 'An employee is paid for the whole year, including holidays, sick days and quiet weeks. A contractor is paid for the hours they bill. If you need a full-time person for several years, the employee usually costs less per hour of work. If you need part of a role, or the work ends after a few months, the contractor often costs less in total even at a higher rate.\n\nRun the calculator twice: once for the hours you expect, and once for the hours you would need if the work grows. The break-even rate shows how much room you have.',
    },
    {
      title: 'Status comes before cost',
      text: 'You cannot pick contractor or employee on cost alone. The way the work is done decides the status: who sets the hours, who directs how the work is done and whether the person works for other clients. In the US the IRS and the Department of Labor apply their own tests, and some states apply stricter ones. In the UK, the off-payroll working rules (IR35) apply when a contractor works through their own company.\n\nGetting status wrong can bring back taxes, penalties and claims for benefits. Check it first, then use the cost comparison to choose between routes that are both allowed.',
    },
  ],

  '/tools/saas-metrics-calculator': [
    {
      title: 'What each metric means',
      text: 'Customer lifetime value estimates the gross profit one customer brings before they leave. It is monthly revenue per customer, multiplied by gross margin, divided by monthly churn. CAC payback is how many months of gross profit it takes to earn back what you spent to win the customer. The LTV to CAC ratio compares the two: how much value a customer brings for each dollar spent acquiring them.\n\nThese three numbers together describe whether growth is affordable. A business can grow quickly and still lose money on every customer if acquisition costs more than customers return.',
    },
    {
      title: 'Why churn matters so much',
      text: 'Churn sits at the bottom of the lifetime value formula, so small changes have large effects. Halving monthly churn doubles lifetime value. That is why reducing churn is often a better investment than spending more on acquisition.\n\nMeasure churn as the share of customers who cancel in a month, using customers at the start of the month as the base. If churn is very low or zero because the business is young, the formula overstates lifetime value. In that case, cap the lifetime at a period you can defend, such as three or five years.',
    },
    {
      title: 'Using the numbers carefully',
      text: 'Averages hide differences between customer groups. Small accounts often churn faster and cost less to acquire; large accounts the opposite. Running the calculator separately for each segment or channel shows where growth is profitable and where it is not.\n\nInclude every acquisition cost in CAC: advertising, sales salaries and commission, tools and the share of marketing time spent winning new customers. Leaving out sales salaries is the most common way CAC gets understated.',
    },
  ],

  '/resources/roi-payback-calculator': [
    {
      title: 'Building an honest estimate',
      text: 'A payback estimate is only as good as its inputs. The cost should include everything needed to go live: build, licences, integration, data cleanup, training and the time of your own staff. Running costs should include hosting, model or API usage, licences, support and maintenance.\n\nFor time savings, use the fully loaded cost of an hour, meaning salary plus benefits, taxes and overhead, not the hourly wage alone. And count only hours that will actually be freed and reused. Saving ten minutes a day across many people often turns into no real change unless the work is reorganized.',
    },
    {
      title: 'Measure a baseline before you build',
      text: 'The most useful step comes before the project starts: measure how long the process takes today, how many errors it produces and what those errors cost. Without that baseline, nobody can prove later whether the project paid back.\n\nAgree with the business owner which numbers will be checked after go-live, and when. A review at three and six months, against the baseline, turns the estimate into evidence.',
    },
    {
      title: 'When the payback period is too long',
      text: 'If the calculator shows a long payback, look first at scope. A smaller first version that delivers most of the benefit often pays back far sooner. Then check whether a product already sold does the job at a lower cost than building.\n\nFinally, consider the risk of waiting. Some projects never pay back on savings alone but remove a real risk, such as one person holding knowledge nobody else has. Name that benefit separately rather than inflating the savings to justify it.',
    },
  ],

  '/resources/software-development-cost-calculator': [
    {
      title: 'What moves software cost the most',
      text: 'Three things drive most of the cost. The first is scope: the number of distinct screens, user roles and business rules. The second is integration: every connection to a payment provider, CRM, ERP or data source adds design, testing and failure handling. The third is quality requirements: security reviews, accessibility, audit trails and high availability all add effort.\n\nThe technology chosen matters less than most buyers expect. Where the team is located affects the hourly rate, but unclear requirements change the total far more than rates do.',
    },
    {
      title: 'How to get a tighter estimate',
      text: 'The calculator gives a range because the inputs are broad. To narrow it, write down the users and what each must do, the systems it must connect to, and what must be true on launch day versus later. A short scoping phase that produces this is usually the best value in the whole project.\n\nWhen comparing quotes, ask each supplier what is included: design, testing, project management, deployment, documentation and support after launch. Quotes that look far apart often cover different things.',
    },
    {
      title: 'Costs after launch',
      text: 'Building the software is the start of its cost, not the end. Hosting, monitoring, security updates, bug fixes and small improvements continue every year. The calculator shows a yearly maintenance estimate from published sources for that reason.\n\nPlan who will own the software after launch: your own team, the original supplier or a new partner. Software without an owner becomes harder and more expensive to change with every year it is left alone.',
    },
  ],

  '/resources/ai-integration-cost-calculator': [
    {
      title: 'Where the cost of AI integration really sits',
      text: 'The model is rarely the expensive part. Most of the effort goes into getting the right data to the model, connecting it to the systems where work happens, testing it on real cases and handling the cases where it is wrong.\n\nRunning costs also matter. Usage based model pricing grows with volume, so a feature that is cheap in a pilot can become a significant monthly cost at scale. Estimate the cost per request and multiply by expected volume before you commit.',
    },
    {
      title: 'Questions that change the estimate',
      text: 'Is the data the AI needs clean and accessible, or locked in documents and old systems? Does the AI only suggest, or does it act on its own? What happens when it is wrong, and who reviews its output? Does data have to stay in a specific region or with a specific provider?\n\nEach answer moves the cost. An assistant that drafts text for a person to approve is much simpler than an agent that updates records or makes decisions on its own.',
    },
    {
      title: 'Buy before you build',
      text: 'Many common AI needs, such as meeting notes, support drafting, document search and writing help, are already sold as products. These are usually cheaper than a custom build unless your data, process or privacy needs are unusual.\n\nA custom build makes sense where the AI must work inside your own systems, follow your own rules or use data a product cannot reach. Comparing both before committing is the cheapest decision you will make in the project.',
    },
  ],
};
