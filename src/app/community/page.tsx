import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { SplitWords } from '@/components/motion';
import { SignalArt } from '@/components/illustrations';
import { withLegacySeo } from '@/lib/seo';
import { LatestPosts } from '@/components/LatestPosts';

export const metadata: Metadata = withLegacySeo('/community', {
  title: 'Keep in touch',
  description: 'Hear from us as we publish research and technical writing relevant to what you are working on.',
  robots: { index: false, follow: true },
});

export default function CommunityPage() {
  return (
    <>
    <section className="pb-24 pt-32 md:pt-40">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-display font-medium">
            <SplitWords text="Tell us what you would find useful" italic={['useful']} />
          </h1>
          <p className="fade-up mt-8 text-lg leading-relaxed text-ink/70" style={{ animationDelay: '0.3s' }}>
            If you would like to hear from us as we publish research and technical writing, leave your details and a short note on what you are working on. We will only be in touch when there is something genuinely relevant to it.
          </p>
          <div className="mt-8 border-t border-line pt-6">
            <h2 className="text-[15px] font-medium">What you would hear about</h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/70">
              <li>New posts on what software, AI and hardware projects cost, with every figure linked to its source.</li>
              <li>Teardowns of public outages and breaches, and what they mean for buyers.</li>
              <li>New <Link href="/tools" className="text-signal underline-offset-4 hover:underline">free calculators</Link> when they go live.</li>
            </ul>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">You can see all of it first on the <Link href="/blog" className="text-signal underline-offset-4 hover:underline">blog</Link>; nothing is kept for subscribers only.</p>
          </div>
          <p className="mt-6 text-[15px] text-muted">
            If you have a specific project or question, the <Link href="/contact" className="text-signal underline-offset-4 hover:underline">contact page</Link> will reach us faster.
          </p>
          <div className="fade-up mt-12 max-w-md" style={{ animationDelay: '0.5s' }}>
            <SignalArt />
          </div>
        </div>
        <div className="lg:col-span-7">
          <ContactForm mode="community" />
        </div>
      </div>
    </section>
    <LatestPosts title="Published lately" />
    </>
  );
}
