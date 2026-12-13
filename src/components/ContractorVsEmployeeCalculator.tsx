'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

/**
 * Contractor vs employee cost calculator. Pure arithmetic on the visitor's own numbers:
 *   employee cost for the period  = (salary x (1 + on-costs %) + yearly overhead) x months / 12 + one-off hiring cost
 *   contractor cost for the period = hourly rate x hours per month x months
 *   break-even hourly rate         = employee cost for the period / (hours per month x months)
 * No market figures: the defaults are a worked example the visitor replaces.
 * A business tool; AdSense may run on this page once approved.
 */
const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;

function Field({ label, hint, value, onChange, prefix, suffix }: { label: string; hint?: string; value: number; onChange: (n: number) => void; prefix?: string; suffix?: string }) {
  return (
    <label className="block">
      <span className="text-[15px] font-medium">{label}</span>
      {hint && <span className="mt-0.5 block text-[13px] text-muted">{hint}</span>}
      <span className="mt-2 flex items-center rounded-xl border border-line bg-white px-4 focus-within:border-signal">
        {prefix && <span className="mr-1 text-muted">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
          className="min-h-[48px] w-full bg-transparent text-[16px] outline-none"
        />
        {suffix && <span className="ml-1 text-muted">{suffix}</span>}
      </span>
    </label>
  );
}

export function ContractorVsEmployeeCalculator() {
  const [salary, setSalary] = useState(100000);
  const [onCost, setOnCost] = useState(30);
  const [overhead, setOverhead] = useState(6000);
  const [hiring, setHiring] = useState(10000);
  const [rate, setRate] = useState(90);
  const [hours, setHours] = useState(120);
  const [months, setMonths] = useState(12);

  const r = useMemo(() => {
    if (months <= 0) return null;
    const employee = (salary * (1 + onCost / 100) + overhead) * (months / 12) + hiring;
    const contractor = rate * hours * months;
    const totalHours = hours * months;
    return {
      employee,
      contractor,
      diff: employee - contractor,
      breakEven: totalHours > 0 ? employee / totalHours : null,
      perHourEmployee: totalHours > 0 ? employee / totalHours : null,
    };
  }, [salary, onCost, overhead, hiring, rate, hours, months]);

  const cheaper = r ? (r.diff > 0 ? 'contractor' : r.diff < 0 ? 'employee' : 'same') : null;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid gap-6 lg:col-span-5">
        <p className="text-[13px] text-signal">The employee</p>
        <Field label="Yearly salary" prefix="$" value={salary} onChange={setSalary} />
        <Field label="Employer on-costs" hint="Payroll taxes, benefits, insurance and paid leave, as a share of salary. Use your own payroll figure." suffix="%" value={onCost} onChange={setOnCost} />
        <Field label="Yearly overhead per employee" hint="Laptop, software licences, desk or home office allowance, training." prefix="$" value={overhead} onChange={setOverhead} />
        <Field label="One-off hiring cost" hint="Recruiter fee, job ads, interview time and onboarding." prefix="$" value={hiring} onChange={setHiring} />
        <p className="mt-2 text-[13px] text-signal">The contractor</p>
        <Field label="Hourly rate" prefix="$" value={rate} onChange={setRate} />
        <Field label="Hours of work needed each month" hint="Only the hours you actually need. An employee is paid for every hour; a contractor only for hours billed." suffix="hours" value={hours} onChange={setHours} />
        <Field label="How many months you need the work" suffix="months" value={months} onChange={setMonths} />
      </div>
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-line bg-white p-6 md:p-8" aria-live="polite">
          {r ? (
            <>
              <p className="text-[13px] text-signal">
                {cheaper === 'contractor' ? 'The contractor costs less' : cheaper === 'employee' ? 'The employee costs less' : 'They cost the same'}
              </p>
              <p className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight tracking-tight">
                {cheaper === 'same' ? '$0' : money(Math.abs(r.diff))}
              </p>
              <p className="mt-1 text-[15px] text-muted">Difference over {months} months, on your numbers.</p>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Employee, all in</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{money(r.employee)}</dd>
                  <dd className="mt-1 text-[13px] text-muted">Salary, on-costs, overhead and hiring.</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Contractor</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{money(r.contractor)}</dd>
                  <dd className="mt-1 text-[13px] text-muted">{Math.round(hours * months).toLocaleString('en-US')} billed hours.</dd>
                </div>
                <div className="bg-paper p-5 sm:col-span-2">
                  <dt className="text-[13px] text-muted">Break-even contractor rate</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{r.breakEven !== null ? `${money(r.breakEven)} an hour` : 'Enter hours above zero'}</dd>
                  <dd className="mt-1 text-[13px] text-muted">Below this rate the contractor is cheaper for the same hours; above it, the employee is.</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="text-[13px] text-signal">Enter at least one month</p>
              <p className="mt-2 text-[15px] text-muted">The comparison needs a period to cover.</p>
            </>
          )}
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            Employee cost = (salary × (1 + on-costs) + yearly overhead) × months ÷ 12 + hiring cost. Contractor cost = hourly rate × hours per month × months. Cost is only part of the choice: who controls the work, and how it is taxed, decide whether someone may be treated as a contractor at all.
          </p>
        </div>
        <div className="mt-8 rounded-3xl bg-ink p-6 text-paper md:p-8">
          <p className="text-2xl font-medium tracking-tight">Weighing a hire against an outside team?</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/70">
            For software and engineering work there is a third route: a team that delivers the whole piece of work. See how the routes compare across cost, control and risk.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/in-house-vs-agency" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
              In house vs agency
            </Link>
            <Link href="/tools" className="inline-flex min-h-[48px] items-center rounded-full border border-paper/25 px-6 text-[15px] transition-colors hover:border-paper">
              All free tools
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
