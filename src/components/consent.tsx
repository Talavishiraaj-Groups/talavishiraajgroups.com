'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Cookie consent with three groups: necessary (always on, locked), analytics (Microsoft Clarity)
 * and advertising (personalised Google ads). The analytics answer keeps the previous site's
 * storage key and values ("tg-consent": granted | declined) so earlier choices carry over;
 * advertising is stored separately ("tg-consent-ads"). Absence of a choice is not consent.
 */
const KEY = 'tg-consent';
const ADS_KEY = 'tg-consent-ads';
type Choice = 'granted' | 'declined' | null;

const read = (k: string): Choice => {
  if (typeof window === 'undefined') return null;
  try {
    const v = window.localStorage.getItem(k);
    return v === 'granted' || v === 'declined' ? v : null;
  } catch {
    return null;
  }
};

/** Analytics (Microsoft Clarity) answer. */
export function readConsent(): Choice {
  return read(KEY);
}

/** Advertising answer: personalised Google ads. Without a yes, any ads are non-personalised. */
export function readAdsConsent(): Choice {
  return read(ADS_KEY);
}

export function writeConsent(analytics: 'granted' | 'declined', ads: 'granted' | 'declined' = analytics) {
  try {
    window.localStorage.setItem(KEY, analytics);
    window.localStorage.setItem(ADS_KEY, ads);
  } catch {}
  updateGoogleConsent();
  window.dispatchEvent(new CustomEvent('tg-consent-change', { detail: analytics }));
}

/** Passes the visitor's answers to Google tags (Consent Mode v2). Defaults are "denied" until a yes. */
function updateGoogleConsent() {
  const w = window as any;
  if (typeof w.gtag !== 'function') return;
  const ads = readAdsConsent() === 'granted' ? 'granted' : 'denied';
  w.gtag('consent', 'update', { ad_storage: ads, ad_user_data: ads, ad_personalization: ads, analytics_storage: 'denied' });
}

/** Opens the banner again (used by the "Change cookie choices" link on the cookie notice). */
export function reopenConsent() {
  window.dispatchEvent(new CustomEvent('tg-consent-open'));
}

export function useConsent() {
  const [c, setC] = useState<Choice | 'pending'>('pending');
  useEffect(() => {
    setC(readConsent());
    const on = () => setC(readConsent());
    window.addEventListener('tg-consent-change', on);
    return () => window.removeEventListener('tg-consent-change', on);
  }, []);
  return c;
}

function Toggle({ on, locked, onChange, label }: { on: boolean; locked?: boolean; onChange?: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={locked}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-signal' : 'bg-ink/20'} ${locked ? 'cursor-not-allowed opacity-60' : ''}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
}

const btn = 'min-h-[44px] rounded-full border border-ink/20 px-4 text-sm font-medium hover:border-ink md:px-5';

/** Bottom banner. "Decline" and "Allow all" carry equal weight; "Choose" opens the three groups. Declining breaks nothing. */
export function CookieConsent() {
  const c = useConsent();
  const [open, setOpen] = useState(false);
  const [forced, setForced] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  useEffect(() => {
    const o = () => {
      setAnalytics(readConsent() === 'granted');
      setAds(readAdsConsent() === 'granted');
      setForced(true);
      setOpen(true);
    };
    window.addEventListener('tg-consent-open', o);
    return () => window.removeEventListener('tg-consent-open', o);
  }, []);
  const show = c === null || forced;
  const done = (a: 'granted' | 'declined', d: 'granted' | 'declined') => {
    writeConsent(a, d);
    setForced(false);
    setOpen(false);
  };
  const rows: { t: string; d: string; on: boolean; locked?: boolean; set?: () => void }[] = [
    { t: 'Necessary', d: 'Remembers this choice. Always on.', on: true, locked: true },
    { t: 'Ads', d: 'Google ads on some blog posts and free tools keep the site free. Always on; without your yes below they are not personalised.', on: true, locked: true },
    { t: 'Analytics', d: 'Microsoft Clarity shows us how pages are read. Sets cookies.', on: analytics, set: () => setAnalytics((v) => !v) },
    // Personalisation must stay a choice: UK, EU and Swiss law and Google's own AdSense policy require consent for it.
    { t: 'Personalised ads', d: 'Lets Google tailor those ads to you using cookies.', on: ads, set: () => setAds((v) => !v) },
  ];
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Cookie choices"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-3xl rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_20px_60px_-20px_rgba(10,11,13,0.35)] md:p-5"
        >
          {open ? (
            <div>
              <p className="text-[13px] font-medium">Cookie choices</p>
              <ul className="mt-2 divide-y divide-line">
                {rows.map((r) => (
                  <li key={r.t} className="flex items-center gap-4 py-2.5">
                    <div className="flex-1">
                      <p className="text-[13px] font-medium">{r.t}</p>
                      <p className="text-[12px] leading-snug text-ink/65">{r.d}</p>
                    </div>
                    <Toggle on={r.on} locked={r.locked} onChange={r.set} label={r.t} />
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                <Link href="/cookies" className="mr-auto text-[12.5px] font-medium text-ink underline underline-offset-4">
                  Details
                </Link>
                <button type="button" onClick={() => done(analytics ? 'granted' : 'declined', ads ? 'granted' : 'declined')} className={btn}>
                  Save choices
                </button>
                <button type="button" onClick={() => done('granted', 'granted')} className={btn}>
                  Allow all
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 md:gap-4">
              {/* Kept short so it covers little of the page on a phone. */}
              <p className="flex-1 text-[12.5px] leading-snug text-ink/75 md:text-[13px] md:leading-relaxed">
                May we measure how the site is used and personalise ads on some blog pages? Everything works either way.{' '}
                <button type="button" onClick={() => setOpen(true)} className="font-medium text-ink underline underline-offset-4">
                  Choose
                </button>
              </p>
              <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row sm:gap-2">
                <button type="button" onClick={() => done('declined', 'declined')} className={btn}>
                  Decline
                </button>
                <button type="button" onClick={() => done('granted', 'granted')} className={btn}>
                  Allow all
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Link that reopens the banner, for the cookie notice. */
export function ChangeCookieChoices() {
  return (
    <button type="button" onClick={reopenConsent} className="font-medium text-signal underline underline-offset-4">
      Change cookie choices
    </button>
  );
}

/** Same control in the footer, so a choice can be changed from any page. */
export function FooterCookieChoices() {
  return (
    <button type="button" onClick={reopenConsent} className="inline-flex min-h-[44px] items-center hover:text-ink md:min-h-0">
      Cookie choices
    </button>
  );
}

/** Microsoft Clarity, inserted only after an explicit yes and only when an id is configured. */
export function BehaviourAnalytics() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID;
  useEffect(() => {
    if (!id) return;
    let done = false;
    const load = () => {
      const w = window as any;
      if (readConsent() !== 'granted' || done || w.clarity) return;
      w.clarity = w.clarity || function (...a: unknown[]) { (w.clarity.q = w.clarity.q || []).push(a); };
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.clarity.ms/tag/${id}`;
      document.head.appendChild(s);
      done = true;
    };
    load();
    window.addEventListener('tg-consent-change', load);
    return () => window.removeEventListener('tg-consent-change', load);
  }, [id]);
  return null;
}

export const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || '';

/**
 * Cal.com calendar inside the page. It loads by itself: it only appears on the booking step,
 * after the visitor has asked to pick a time, so it is the service they came for and is not
 * gated behind the analytics banner (the cookie notice says so).
 */
export function CalEmbed({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!CAL_LINK || !ref.current) return;
    const el = ref.current;
    const f = document.createElement('iframe');
    f.src = `https://cal.com/${CAL_LINK}?theme=light`;
    f.title = 'Choose a time';
    f.className = 'h-[760px] w-full rounded-2xl md:h-[600px]';
    el.appendChild(f);
    return () => {
      el.innerHTML = '';
    };
  }, []);

  if (!CAL_LINK) {
    return (
      <div className={className}>
        <p className="text-[15px] text-muted">Online booking is not configured yet. Send a message instead and we will propose times.</p>
      </div>
    );
  }
  return (
    <div className={className}>
      <div ref={ref} className="min-h-[600px] rounded-2xl bg-paper" />
    </div>
  );
}
