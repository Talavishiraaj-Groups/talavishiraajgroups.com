'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

/**
 * Break-even calculator. Pure arithmetic on the visitor's own numbers:
 * break-even units = fixed costs / (price - variable cost per unit).
 * A business tool for founders; AdSense may run on this page once approved.
 */
const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
const num = (n: number) => Math.ceil(n).toLocaleString('en-US');

function Field({ label, hint, value, onChange, prefix }: { label: string; hint?: string; value: number; onChange: (n: number) => void; prefix?: string }) {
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
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
          className="min-h-[48px] w-full bg-transparent text-[16px] outline-none"
        />
      </span>
    </label>
  );
}

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState(20000);
  const [price, setPrice] = useState(99);
  const [variable, setVariable] = useState(30);
  const [target, setTarget] = useState(5000);

  const r = useMemo(() => {
    const margin = price - variable;
    if (margin <= 0) return null;
    const units = fixed / margin;
    return {
      margin,
      marginPct: (margin / price) * 100,
      units,
      revenue: Math.ceil(units) * price,
      targetUnits: (fixed + target) / margin,
      targetRevenue: Math.ceil((fixed + target) / margin) * price,
    };
  }, [fixed, price, variable, target]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid gap-6 lg:col-span-5">
        <Field label="Fixed costs each month" hint="Rent, salaries, software, insurance: costs that do not change with sales." prefix="$" value={fixed} onChange={setFixed} />
        <Field label="Price per unit" hint="What one sale, subscription or project brings in." prefix="$" value={price} onChange={setPrice} />
        <Field label="Variable cost per unit" hint="Materials, payment fees, delivery, usage costs per sale." prefix="$" value={variable} onChange={setVariable} />
        <Field label="Profit you want each month (optional)" prefix="$" value={target} onChange={setTarget} />
      </div>
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-line bg-white p-6 md:p-8" aria-live="polite">
          {r ? (
            <>
              <p className="text-[13px] text-signal">Break-even point</p>
              <p className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight tracking-tight">{num(r.units)} units a month</p>
              <p className="mt-1 text-[15px] text-muted">{money(r.revenue)} in sales a month to cover all costs</p>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Contribution per unit</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{money(r.margin)}</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Contribution margin</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{Math.round(r.marginPct)}%</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">To reach your profit</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{num(r.targetUnits)} units</dd>
                  <dd className="text-[13px] text-muted">{money(r.targetRevenue)} in sales</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="text-[13px] text-signal">No break-even point</p>
              <p className="mt-2 text-xl font-medium tracking-tight">Each sale costs as much as it brings in, or more.</p>
              <p className="mt-2 text-[15px] text-muted">Raise the price or lower the variable cost per unit; more volume only adds to the loss.</p>
            </>
          )}
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            Break-even units = fixed costs ÷ (price − variable cost per unit). It assumes one price and steady costs; with several products, use a weighted average price and cost.
          </p>
        </div>
        <div className="mt-8 rounded-3xl bg-ink p-6 text-paper md:p-8">
          <p className="text-2xl font-medium tracking-tight">Planning a software or automation investment?</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/70">
            Add its cost to your fixed costs above to see how many more sales it needs, then check how fast it pays back.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/resources/roi-payback-calculator" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
              ROI and payback calculator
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
