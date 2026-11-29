'use client';

import { useState } from 'react';
import { getSource } from './Attribution';

/**
 * Mid-article box. Readers who arrive from search usually read one page and leave; this gives
 * them one small next step at the point they are still reading: a calculator that fits the
 * post (when there is one) and a two-field question to the author, which reaches the enquiry
 * inbox with the post as its source.
 */
export function AskAuthor({ title, tool }: { title: string; tool?: { href: string; label: string; line: string } }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '').trim();
    const question = String(f.get('question') || '').trim();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/send-contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: email.split('@')[0] || 'Blog reader',
          email,
          service: `Question on the post: ${title}`,
          message: question,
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
    <aside id="ask" className="my-12 scroll-mt-28 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2" aria-label="Next step">
      {tool && (
        <a href={tool.href} className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-paper md:p-7">
          <span className="text-[13px] text-signal">Free calculator</span>
          <span className="mt-2 text-lg font-medium leading-snug tracking-tight group-hover:text-signal">{tool.label}</span>
          <span className="mt-2 text-[14px] leading-relaxed text-muted">{tool.line}</span>
          <span className="mt-4 text-[14px] font-medium text-signal">Work out your number →</span>
        </a>
      )}
      <div className={`bg-white p-6 md:p-7 ${tool ? '' : 'md:col-span-2'}`}>
        <span className="text-[13px] text-signal">Ask the author</span>
        {status === 'sent' ? (
          <p className="mt-2 text-[15px] leading-relaxed text-ink/80">Thanks. Dhiraj or the team will reply by email, usually within one business day.</p>
        ) : (
          <form onSubmit={submit} className="mt-2 grid gap-2">
            <p className="text-[14px] leading-relaxed text-muted">A question about your own situation? One line is enough, and a person replies.</p>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <textarea name="question" required maxLength={2000} rows={2} placeholder="Your question" className="resize-none rounded-xl border border-line bg-paper px-3 py-2 text-[15px] outline-none focus:border-signal" />
            <div className="flex gap-2">
              <input name="email" type="email" required placeholder="Work email" autoComplete="email" className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-[15px] outline-none focus:border-signal" />
              <button type="submit" disabled={status === 'sending'} className="min-h-[44px] rounded-full bg-ink px-5 text-[14px] font-medium text-white hover:bg-signal disabled:opacity-60">
                {status === 'sending' ? 'Sending' : 'Ask'}
              </button>
            </div>
            {status === 'error' && <p className="text-[13px] text-ember">{error}</p>}
          </form>
        )}
      </div>
    </aside>
  );
}
