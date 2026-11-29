'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getSource } from './Attribution';

/**
 * Collects readers who are not ready to talk yet: work email (required) and, only if they choose,
 * a phone number with explicit permission. Each signup reaches the enquiry inbox marked
 * "Newsletter signup" with the page it came from, so the list can be built up before an email
 * tool is chosen. Nothing is sent to them until then.
 */
export function SubscribeBox({ where }: { where: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [phone, setPhone] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '').trim();
    const ok = f.get('phoneOk') === 'on';
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/send-contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Newsletter subscriber',
          email,
          phone: phone && ok ? phone : '',
          service: 'Newsletter signup',
          message: [
            `Signed up for new cost guides and research by email, from: ${where}.`,
            phone ? (ok ? `Phone given with permission to contact: ${phone}` : 'Phone typed but permission box not ticked, so it was not kept.') : 'No phone given.',
          ].join('\n'),
          website: String(f.get('website') || ''),
          ...getSource(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `The server returned ${res.status}`);
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  }

  return (
    <section className="rounded-3xl border border-line bg-paper p-6 md:p-8" aria-label="Get new research by email">
      <p className="text-[13px] text-signal">Not ready to talk yet?</p>
      <p className="mt-2 text-xl font-medium tracking-tight">Get our new cost guides and research by email</p>
      {status === 'sent' ? (
        <p className="mt-3 text-[15px] leading-relaxed text-ink/80">You are on the list. We write when there is something worth reading, not on a schedule, and every email has a one-click unsubscribe.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 grid gap-3 md:max-w-xl">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="flex gap-2">
            <input name="email" type="email" required placeholder="Work email" autoComplete="email" className="min-h-[46px] min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-[15px] outline-none focus:border-signal" />
            <button type="submit" disabled={status === 'sending'} className="min-h-[46px] rounded-full bg-ink px-5 text-[14px] font-medium text-white hover:bg-signal disabled:opacity-60">
              {status === 'sending' ? 'Adding' : 'Sign me up'}
            </button>
          </div>
          <input
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone or WhatsApp (optional)"
            autoComplete="tel"
            className="min-h-[46px] rounded-xl border border-line bg-white px-3 text-[15px] outline-none focus:border-signal"
          />
          {phone && (
            <label className="flex items-start gap-2 text-[13px] leading-snug text-ink/75">
              <input name="phoneOk" type="checkbox" className="mt-0.5" />
              You may call or message me on this number about relevant research or services. I can withdraw this at any time.
            </label>
          )}
          <p className="text-[12px] leading-relaxed text-muted">
            Unsubscribe any time. We never share or sell your details. <Link href="/privacy-policy" className="underline underline-offset-2">Privacy policy</Link>
          </p>
          {status === 'error' && <p className="text-[13px] text-ember">{error}</p>}
        </form>
      )}
    </section>
  );
}
