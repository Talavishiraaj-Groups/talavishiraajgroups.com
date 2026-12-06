'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

/**
 * SaaS unit economics calculator. Pure arithmetic on the visitor's own numbers:
 *   customer lifetime (months) = 1 / monthly churn
 *   lifetime value (LTV)       = monthly revenue per customer x gross margin / monthly churn
 *   LTV to CAC                 = LTV / cost to acquire a customer
 *   months to recover CAC      = CAC / (monthly revenue per customer x gross margin)
 * The guideline lines come from David Skok's "SaaS Metrics 2.0" (LTV:CAC above 3, CAC recovered within 12 months).
 * A business tool; AdSense may run on this page once approved.
 */
const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
const one = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en-US');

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

const verdict = (ok: boolean, label: string) => (
  <span className={`mt-2 inline-block rounded-full px-3 py-1 text-[12px] font-medium ${ok ? 'bg-[#2FD6A3]/20 text-ink' : 'bg-[#FF5B24]/15 text-ink'}`}>{label}</span>
);

export function SaasMetricsCalculator() {
  const [arpa, setArpa] = useState(500);
  const [margin, setMargin] = useState(80);
  const [churn, setChurn] = useState(2);
  const [cac, setCac] = useState(6000);

  const r = useMemo(() => {
    const monthlyGross = arpa * (margin / 100);
    if (churn <= 0 || monthlyGross <= 0) return null;
    const life = 100 / churn;
    const ltv = monthlyGross * life;
    return {
      life,
      ltv,
      ratio: cac > 0 ? ltv / cac : Infinity,
      payback: cac / monthlyGross,
      annualChurn: (1 - Math.pow(1 - churn / 100, 12)) * 100,
    };
  }, [arpa, margin, churn, cac]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid gap-6 lg:col-span-5">
        <Field label="Monthly revenue per customer" hint="Average recurring revenue per account each month (ARPA)." prefix="$" value={arpa} onChange={setArpa} />
        <Field label="Gross margin" hint="Share of revenue left after hosting, support and other costs of serving the customer." suffix="%" value={margin} onChange={(n) => setMargin(Math.min(100, n))} />
        <Field label="Monthly customer churn" hint="Share of customers who cancel each month." suffix="%" value={churn} onChange={(n) => setChurn(Math.min(100, n))} />
        <Field label="Cost to acquire one customer (CAC)" hint="Sales and marketing spend in a period divided by new customers won in it." prefix="$" value={cac} onChange={setCac} />
      </div>
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-line bg-white p-6 md:p-8" aria-live="polite">
          {r ? (
            <>
              <p className="text-[13px] text-signal">Customer lifetime value</p>
              <p className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight tracking-tight">{money(r.ltv)}</p>
              <p className="mt-1 text-[15px] text-muted">
                Gross profit from an average customer over about {one(r.life)} months. Yearly churn: {one(r.annualChurn)}%.
              </p>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">LTV to CAC</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{Number.isFinite(r.ratio) ? `${one(r.ratio)} to 1` : 'No CAC entered'}</dd>
                  {Number.isFinite(r.ratio) && verdict(r.ratio >= 3, r.ratio >= 3 ? 'Above the 3 to 1 guideline' : 'Below the 3 to 1 guideline')}
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[13px] text-muted">Months to recover CAC</dt>
                  <dd className="mt-1 text-xl font-medium tracking-tight">{one(r.payback)} months</dd>
                  {verdict(r.payback <= 12, r.payback <= 12 ? 'Within the 12 month guideline' : 'Longer than 12 months')}
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="text-[13px] text-signal">Enter churn and margin above zero</p>
              <p className="mt-2 text-[15px] text-muted">With no churn the lifetime has no end, and with no gross margin there is no value to recover the acquisition cost from.</p>
            </>
          )}
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            LTV = monthly revenue per customer × gross margin ÷ monthly churn. Months to recover CAC = CAC ÷ (monthly revenue per customer × gross margin). The 3 to 1 and 12 month guidelines are from{' '}
            <a href="https://www.forentrepreneurs.com/saas-metrics-2/" target="_blank" rel="noopener nofollow" className="underline">
              David Skok, SaaS Metrics 2.0
            </a>
            . They assume steady churn; real cohorts usually churn faster early on.
          </p>
        </div>
        <div className="mt-8 rounded-3xl bg-ink p-6 text-paper md:p-8">
          <p className="text-2xl font-medium tracking-tight">Building or rebuilding a SaaS product?</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/70">
            The build cost decides how many customers it takes to pay back. See what software like yours costs to build and run, then how fast it pays for itself.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/resources/software-development-cost-calculator" className="inline-flex min-h-[48px] items-center rounded-full bg-signal px-6 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-ink">
              Software development cost calculator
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
