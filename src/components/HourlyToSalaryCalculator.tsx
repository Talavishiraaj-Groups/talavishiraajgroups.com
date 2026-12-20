'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

/**
 * Hourly rate to salary calculator, and back. Pure arithmetic on the visitor's own numbers:
 *   paid weeks   = 52 - unpaid weeks off
 *   yearly pay   = (hourly rate x hours per week + hourly rate x overtime multiplier x overtime hours) x paid weeks
 *   hourly rate  = yearly salary / (hours per week x paid weeks)
 * All figures are before tax. The defaults are a worked example the visitor replaces.
 * A business tool; AdSense may run on this page once approved.
 */
const whole = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const cents = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function Field({ label, hint, value, onChange, prefix, suffix, max }: { label: string; hint?: string; value: number; onChange: (n: number) => void; prefix?: string; suffix?: string; max?: number }) {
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
          max={max}
          step="any"
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.min(max ?? Infinity, Math.max(0, Number(e.target.value))))}
          className="min-h-[48px] w-full bg-transparent text-[16px] outline-none"
        />
        {suffix && <span className="ml-1 text-muted">{suffix}</span>}
      </span>
    </label>
  );
}

type Mode = 'hourly' | 'salary';

export function HourlyToSalaryCalculator() {
  const [mode, setMode] = useState<Mode>('hourly');
  const [rate, setRate] = useState(25);
  const [salary, setSalary] = useState(52000);
  const [hours, setHours] = useState(40);
  const [unpaid, setUnpaid] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [multiplier, setMultiplier] = useState(1.5);

  const r = useMemo(() => {
    const weeks = 52 - unpaid;
    if (weeks <= 0 || hours <= 0) return null;
    const hourly = mode === 'hourly' ? rate : salary / (hours * weeks);
    const overtimePay = mode === 'hourly' ? rate * multiplier * overtime * weeks : 0;
    const yearly = mode === 'hourly' ? rate * hours * weeks + overtimePay : salary;
    return { weeks, hourly, overtimePay, yearly, paidHours: hours * weeks };
  }, [mode, rate, salary, hours, unpaid, overtime, multiplier]);

  const tab = (m: Mode, text: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => setMode(m)}
      className={`min-h-[48px] flex-1 rounded-full px-4 text-[15px] transition-colors ${mode === m ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}
    >
      {text}
    </button>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid content-start gap-6 lg:col-span-5">
        <div className="flex gap-1 rounded-full border border-line bg-white p-1" role="group" aria-label="Direction of the calculation">
          {tab('hourly', 'Hourly to salary')}
          {tab('salary', 'Salary to hourly')}
        </div>
        {mode === 'hourly' ? (
          <Field label="Hourly rate" prefix="$" value={rate} onChange={setRate} />
        ) : (
          <Field label="Yearly salary" prefix="$" value={salary} onChange={setSalary} />
        )}
        <Field label="Hours per week" hint="Regular paid hours, without overtime or unpaid breaks." suffix="hours" value={hours} onChange={setHours} max={168} />
        <Field label="Unpaid weeks off per year" hint="Leave at 0 if holidays are paid." suffix="weeks" value={unpaid} onChange={setUnpaid} max={52} />
        {mode === 'hourly' && (
          <>
            <Field label="Overtime hours per week" hint="On average, across the weeks you work." suffix="hours" value={overtime} onChange={setOvertime} max={128} />
            <Field label="Overtime multiplier" hint="1.5 means time and a half." suffix="times" value={multiplier} onChange={setMultiplier} />
          </>
        )}
      </div>
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-line bg-white p-6 md:p-8" aria-live="polite">
          {r ? (
            <>
              <p className="text-[13px] text-signal">{mode === 'hourly' ? 'Yearly pay before tax' : 'Hourly rate before tax'}</p>
              <p className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight tracking-tight">
                {mode === 'hourly' ? whole(r.yearly) : `${cents(r.hourly)} an hour`}
              </p>
              <p className="mt-1 text-[15px] text-muted">
                {Math.round(r.paidHours).toLocaleString('en-US')} regular paid hours over {r.weeks.toLocaleString('en-US')} weeks.
              </p>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Per month</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{whole(r.yearly / 12)}</dd>
                  <dd className="mt-1 text-[13px] text-muted">Yearly pay divided by 12.</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Every two weeks</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{whole(r.yearly / 26)}</dd>
                  <dd className="mt-1 text-[13px] text-muted">Yearly pay spread over 26 paychecks.</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Per week worked</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{whole(r.yearly / r.weeks)}</dd>
                  <dd className="mt-1 text-[13px] text-muted">Only the weeks that are paid.</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">{mode === 'hourly' ? 'Overtime in that total' : 'Same job at 52 paid weeks'}</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{mode === 'hourly' ? whole(r.overtimePay) : `${cents(salary / (hours * 52))} an hour`}</dd>
                  <dd className="mt-1 text-[13px] text-muted">{mode === 'hourly' ? 'Per year, before tax.' : 'The rate when no week is unpaid.'}</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="text-[13px] text-signal">Enter some paid time</p>
              <p className="mt-2 text-[15px] text-muted">The calculation needs at least some hours per week and one paid week a year.</p>
            </>
          )}
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            Yearly pay = (hourly rate × weekly hours + hourly rate × overtime multiplier × overtime hours) × paid weeks. Hourly rate = salary ÷ (weekly hours × paid weeks). Paid weeks = 52 − unpaid weeks. Taxes, benefits and bonuses are not included.
          </p>
        </div>
        <div className="mt-8 rounded-3xl bg-ink p-6 text-paper md:p-8">
          <p className="text-2xl font-medium tracking-tight">Setting pay for a new role?</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/70">
            Pay is only part of what a hire costs. Add on-costs, equipment and hiring, and compare the total with a contractor rate.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/tools/contractor-vs-employee-cost-calculator" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
              Contractor vs employee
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
