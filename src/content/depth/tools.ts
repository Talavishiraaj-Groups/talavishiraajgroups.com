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
      title: 'How to calculate developer cost from hours and day rates',
      text: 'Most quotes are hours multiplied by a rate, so you can check one yourself. A team of four working six weeks full time is about 960 hours. At hourly rates published by agencies in 2026, those 960 hours cost $24,000 to $48,000 at $25 to $50 an hour (South Asia), $38,400 to $76,800 at $40 to $80 (Eastern Europe), $76,800 to $172,800 at $80 to $180 (Western Europe) and $96,000 to $240,000 at $100 to $250 (US and Canada).\n\nIn the UK, the median contract day rate in the six months to December 2026 was £425 for a web developer and £450 for an Android developer, according to IT Jobs Watch. Hiring has its own sum: the US Bureau of Labor Statistics puts the median software developer wage at $135,980 a year in May 2025, before benefits and recruiting.',
    },
    {
      title: 'Software maintenance cost: what to budget each year',
      text: 'Published 2026 sources put yearly maintenance at 15% to 25% of the original build, the range this calculator uses. On a $100,000 build that is $15,000 to $25,000 a year, so three years of upkeep adds $45,000 to $75,000, close to the price of a second small build.\n\nOur reading: the low end fits software that is stable and rarely changed. Plan for the high end when it connects to outside systems that change their APIs, holds regulated data that needs regular security reviews, or is still gaining features.',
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

/**
 * Step by step use and one worked example for each calculator, shown above the written guide.
 * The worked example always uses the numbers the calculator opens with, so a visitor sees the
 * same result on screen. All arithmetic follows the formulas in the calculator component.
 */
export const toolHowTo: Record<string, { steps: string[]; example: string }> = {
  '/tools/break-even-calculator': {
    steps: [
      'Add up your fixed costs for one month: rent, salaries, software, insurance and anything else you pay whether you sell or not.',
      'Enter your price per sale, before any sales tax.',
      'Enter the variable cost of one sale: materials, delivery, payment fees and commission.',
      'If you want to see a profit goal, enter the monthly profit you are aiming for. Leave it at zero to see the plain break-even point.',
      'Read the units and sales needed, then compare them with the sales you make today.',
    ],
    example:
      'The calculator opens with $20,000 of fixed costs, a $99 price and $30 of variable cost per sale. Each sale leaves $69 to cover fixed costs, a contribution margin of about 70%. Dividing $20,000 by $69 gives 289.9, so you need 290 sales a month, about $28,710 in revenue, to break even.\n\nWith the $5,000 profit goal, you divide $25,000 by $69 instead: 363 sales, about $35,937 in revenue. Those 73 extra sales are the cost of the profit goal, which is a useful number to test against your marketing plan.',
  },
  '/tools/hourly-to-salary-calculator': {
    steps: [
      'Pick the direction: from an hourly rate to a yearly salary, or from a salary back to an hourly rate.',
      'Enter the rate or the salary, before tax.',
      'Enter the hours you are paid for in a normal week.',
      'Enter the weeks a year you are not paid, for example unpaid leave or gaps between contracts.',
      'For hourly work with overtime, add the overtime hours per week and the multiplier, such as 1.5 for time and a half.',
    ],
    example:
      'The calculator opens at $25 an hour for 40 hours a week with no unpaid weeks. That is $25 x 40 x 52 weeks, or $52,000 a year before tax. Turn it around and a $52,000 salary over the same 2,080 paid hours is $25 an hour.\n\nNow change two things. With 2 unpaid weeks off, only 50 weeks are paid and the year comes to $50,000. Add 5 overtime hours a week at 1.5 times the rate and the overtime adds $25 x 1.5 x 5 x 50 = $9,375, for $59,375 in total. This is why two offers with the same hourly rate can be thousands of dollars apart.',
  },
  '/tools/contractor-vs-employee-cost-calculator': {
    steps: [
      'Enter the yearly salary you would pay an employee for the role.',
      'Enter employer on-costs as a percentage of salary: payroll taxes, benefits, pension and paid leave.',
      'Add the yearly overhead per employee, such as equipment, software seats and office space, and any one-off hiring cost.',
      'Enter the contractor hourly rate and the hours of work you need each month.',
      'Set how many months you need the work, then compare the two totals and the break-even hourly rate.',
    ],
    example:
      'The calculator opens with a $100,000 salary, 30% on-costs, $6,000 of yearly overhead, a $10,000 hiring cost, and a contractor at $90 an hour for 120 hours a month over 12 months. The employee costs ($100,000 x 1.3 + $6,000) + $10,000 = $146,000 for the year. The contractor costs $90 x 120 x 12 = $129,600. The contractor is $16,400 cheaper.\n\nThe break-even rate is $146,000 divided by the 1,440 hours, about $101 an hour: below that, the contractor costs less for this amount of work. Shorten the need to 6 months and the employee costs $78,000 against $64,800, because the hiring cost is spread over fewer hours, and the break-even rate rises to about $108.',
  },
  '/tools/saas-metrics-calculator': {
    steps: [
      'Enter the average monthly revenue per customer.',
      'Enter your gross margin: revenue minus hosting, support and other costs of serving customers, as a percentage.',
      'Enter monthly customer churn: the share of customers who cancel in a typical month.',
      'Enter the cost to acquire one customer: sales and marketing spend in a period divided by the new customers it brought.',
      'Read lifetime value, the LTV to CAC ratio and the months to recover acquisition cost, and check each against the guideline shown.',
    ],
    example:
      'The calculator opens with $500 a month per customer, an 80% gross margin, 2% monthly churn and a $6,000 cost to acquire a customer. Each customer brings $400 of gross profit a month. At 2% churn, the average customer stays 50 months, so lifetime value is $400 x 50 = $20,000. Lifetime value is 3.3 times acquisition cost, which clears the common guideline of 3.\n\nRecovering the $6,000 takes $6,000 / $400 = 15 months, which misses the guideline of 12. The same business looks healthy on one metric and slow on the other, which is why the calculator shows both. Note that 2% a month is about 21.5% of customers lost over a year.',
  },
  '/resources/roi-payback-calculator': {
    steps: [
      'Enter what the project costs to build, including your own team time if you would count it.',
      'Enter the hours of work it saves each month, measured before the project starts.',
      'Enter the fully loaded cost of one hour: pay plus on-costs, not pay alone.',
      'Add any extra revenue or other monthly savings, and the monthly running cost such as hosting, licences and support.',
      'Read the payback period and the one year and three year return.',
    ],
    example:
      'The calculator opens with a $60,000 build that saves 120 hours a month at $45 an hour, with $1,000 a month to run. The saved time is worth $5,400 a month, so the net benefit is $4,400 a month after running costs.\n\nThe build pays for itself in $60,000 / $4,400, about 13.6 months. Over one year the return is negative, about minus 12%, because the project has not yet paid back. Over three years the project saves $158,400 after running costs, against the $60,000 it cost, a return of about 164%. If a project only works over three years, check that the saved hours will still exist that long.',
  },
  '/resources/software-development-cost-calculator': {
    steps: [
      'Choose what you want to build, such as an internal tool, a customer-facing web app or a mobile app.',
      'Choose the complexity that fits best: simple or MVP, medium, or complex. Each option lists what it usually includes.',
      'Tick the regulated data option if the software handles health, payment or financial data.',
      'Read the published market range for the build, the yearly maintenance and the three year total.',
      'If you want a range for your own project, send the prefilled summary and we reply by email.',
    ],
    example:
      'The calculator opens on a medium internal tool. Published benchmarks put that at $120,000 to $300,000 to build over 4 to 8 months. Maintenance at 15% to 25% of the build a year adds $18,000 to $75,000 a year, so the three year total is about $174,000 to $525,000.\n\nTick regulated data and the build range becomes $144,000 to $480,000, because compliance work adds 20% to 60%. These are market figures, not our price; they show the size of the decision before anyone writes a quote.',
  },
  '/resources/ai-integration-cost-calculator': {
    steps: [
      'Choose your company size: small business, mid-market company or enterprise.',
      'Choose what you want the AI to do, such as handle documents or answer questions.',
      'Set how many of your systems it needs to connect to.',
      'Read the published market range for the build, the share that is integration work and the three year total.',
      'If you want a range for your own case, send the prefilled summary and we reply by email.',
    ],
    example:
      'The calculator opens on a mid-market company. Published budgets put a first AI integration at $100,000 to $250,000 over 4 to 11 months. Integration work, the part that connects the AI to your existing systems, is 35% to 50% of that, about $35,000 to $125,000.\n\nOver three years, the total runs to two to three times the build, about $200,000 to $750,000, once running costs and improvements are counted. These are market figures, not our price. The more systems you connect, the closer you should plan to the top of each range.',
  },
};
