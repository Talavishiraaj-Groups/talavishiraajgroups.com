import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { BuildVsBuy } from '@/components/BuildVsBuy';
import { Accordion, CtaBand, Eyebrow } from '@/components/ui';
import { JsonLd, articleLd, breadcrumbLd } from '@/lib/schema';
import { withLegacySeo } from '@/lib/seo';
import { Q, leanText } from '@/content/build-vs-buy';

export const metadata: Metadata = withLegacySeo('/build-vs-buy', {
  title: 'Build, buy, or partner? Seven questions that decide it',
  description: 'A build vs buy decision framework, not a cost calculator. Seven questions, about two minutes, and nothing leaves your browser.',
});

const faqs = [
  { q: 'Does this tell me what to do?', a: 'No, and anything that claims to from seven questions is selling you something. It gives you a leaning based on your own answers and names what the answers did not cover. The decision stays yours.' },
  { q: 'Why does it not ask what it costs?', a: 'Because the build cost is the number you do not have, and not having it is usually why the decision is open. A comparison built on a guessed figure is a guess with a total at the bottom.' },
  { q: 'What is the partner option?', a: 'Buying a platform with a real interface and building only the part that is genuinely yours. It is left out of most build or buy comparisons and it is frequently the right answer.' },
  { q: 'Do you keep my answers?', a: 'No. Nothing you select leaves your browser. We do not receive the answers.' },
];

export default function BuildVsBuyPage() {
  return (
    <>
      <JsonLd data={[articleLd({ path: '/build-vs-buy', headline: "Build, buy, or partner? Seven questions that decide it", description: "A build vs buy decision framework, not a cost calculator. Seven questions, about two minutes, and nothing leaves your browser." }), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Build vs buy', path: '/build-vs-buy' }])]} />
      <PageHero
        eyebrow="Free framework"
        title="Build it, buy it, or partner? Seven questions that decide it"
        italic={['partner?']}
        lead="A build vs buy decision framework, not a cost calculator. These are the questions that actually settle the direction, including the hybrid option most comparisons leave out. About two minutes. Nothing to fill in first and nothing leaves your browser."
      />
      <section className="wrap pb-24">
        <BuildVsBuy />
      </section>
      <section className="border-y border-line bg-paper2/60 py-20 md:py-24">
        <div className="wrap">
          <h2 className="text-h2 max-w-3xl font-medium">The seven questions, and what each answer points to</h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">The same questions as the tool above, written out so you can take them into a meeting. Each answer leans toward building, buying or partnering, or adds risk that deserves more homework before anyone commits.</p>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {Q.map((x, i) => (
              <li key={x.q} className="rounded-3xl border border-line bg-white p-7">
                <span className="text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight">{x.q}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{x.help}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {x.opts.map((o) => {
                    const lean = (['build', 'partner', 'buy'] as const).filter((k) => o.s[k]).map((k) => leanText[k].t.toLowerCase());
                    const label = [lean.length ? `leans ${lean.join(' or ')}` : '', o.s.risk ? (o.s.risk > 1 ? 'adds a lot of risk' : 'adds risk') : ''].filter(Boolean).join(', ') || 'neutral';
                    return (
                      <li key={o.l} className="flex items-baseline justify-between gap-4 text-[14px]">
                        <span>{o.l}</span>
                        <span className="shrink-0 text-muted">{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
          <h2 className="mt-20 text-h2 max-w-3xl font-medium">What the three leanings mean</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {(['build', 'partner', 'buy'] as const).map((k) => (
              <div key={k} className="border-t border-ink/15 pt-5">
                <h3 className="text-lg font-medium tracking-tight">{leanText[k].t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{leanText[k].d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted">Risk answers do not change the leaning. They tell you how much checking the decision deserves: a choice that touches several teams, is hard to undo, has no owner in year two or is encouraged by someone paid to say yes needs a written case and an outside read before money moves.</p>
        </div>
      </section>
      <section className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-6">Questions</Eyebrow>
            <p className="text-[15px] leading-relaxed text-muted">
              Once the route is clear, the next question is budget: see <Link href="/what-it-costs" className="text-signal">what this work actually costs</Link>. If the open question is who should do the work, compare <Link href="/in-house-vs-agency" className="text-signal">in house, agency or independent</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
