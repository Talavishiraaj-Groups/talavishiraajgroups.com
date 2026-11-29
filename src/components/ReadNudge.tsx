'use client';

import { useEffect, useState } from 'react';

/**
 * A small card that slides in at the bottom corner once a reader is about 60 percent through a post,
 * offering the one next step that fits the post (a calculator, or a question to the author).
 * Deliberately not a pop-up over the content: it covers little, closes with one tap, and stays
 * closed for the rest of the visit, so it does not trip Google's intrusive interstitial rules.
 */
export function ReadNudge({ next, ask = '#ask' }: { next?: { href: string; label: string }; ask?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem('tg-nudge') === 'closed') return;
    } catch {}
    const article = document.querySelector('article');
    if (!article) return;
    const on = () => {
      const r = article.getBoundingClientRect();
      const read = (window.innerHeight - r.top) / r.height;
      let answered = true;
      try {
        // Wait until the cookie banner has been answered, so the two never stack on a phone.
        answered = !!localStorage.getItem('tg-consent');
      } catch {}
      if (read > 0.6 && answered) {
        setShow(true);
        window.removeEventListener('scroll', on);
      }
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const close = () => {
    setShow(false);
    try {
      sessionStorage.setItem('tg-nudge', 'closed');
    } catch {}
  };
  if (!show) return null;
  return (
    <div role="complementary" aria-label="Next step" className="fixed bottom-4 right-4 z-[70] w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-4 shadow-[0_20px_60px_-20px_rgba(10,11,13,0.35)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[14px] font-medium leading-snug">Working on something like this?</p>
        <button type="button" onClick={close} aria-label="Close" className="-mr-1 -mt-1 rounded-full px-2 text-lg leading-none text-muted hover:text-ink">
          ×
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {next && (
          <a href={next.href} onClick={close} className="inline-flex min-h-[40px] items-center rounded-full bg-signal px-4 text-[13px] font-medium text-white hover:bg-ink">
            {next.label}
          </a>
        )}
        <a href={ask} onClick={close} className="inline-flex min-h-[40px] items-center rounded-full border border-ink/20 px-4 text-[13px] font-medium hover:border-ink">
          Ask the author
        </a>
      </div>
    </div>
  );
}
