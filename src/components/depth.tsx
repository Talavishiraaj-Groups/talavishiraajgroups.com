import type { Point } from '@/content/depth/types';

/** Heading on the left, numbered points with short explanations on the right. */
export function PointsSection({ title, intro, points, tinted }: { title: string; intro?: string; points: Point[]; tinted?: boolean }) {
  return (
    <section className={tinted ? 'bg-paper2/70 py-16 md:py-20' : 'wrap py-16 md:py-20'}>
      <div className={tinted ? 'wrap grid gap-12 lg:grid-cols-12' : 'grid gap-12 lg:grid-cols-12'}>
        <div className="lg:col-span-5">
          <h2 className="text-h2 font-medium">{title}</h2>
          {intro && <p className="mt-4 text-[15px] leading-relaxed text-muted">{intro}</p>}
        </div>
        <ol className="lg:col-span-7">
          {points.map((p, i) => (
            <li key={p.title} className="flex gap-6 border-t border-line py-5 last:border-b">
              <span className="w-8 shrink-0 pt-1 text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Heading on the left, a plain list on the right. */
export function ListSection({ title, intro, items, tinted }: { title: string; intro?: string; items: string[]; tinted?: boolean }) {
  return (
    <section className={tinted ? 'bg-paper2/70 py-16 md:py-20' : 'wrap py-16 md:py-20'}>
      <div className={tinted ? 'wrap grid gap-12 lg:grid-cols-12' : 'grid gap-12 lg:grid-cols-12'}>
        <div className="lg:col-span-5">
          <h2 className="text-h2 font-medium">{title}</h2>
          {intro && <p className="mt-4 text-[15px] leading-relaxed text-muted">{intro}</p>}
        </div>
        <ul className="lg:col-span-7">
          {items.map((x) => (
            <li key={x} className="flex gap-4 border-t border-line py-4 text-[17px] leading-snug tracking-tight last:border-b">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Heading on the left, one or more paragraphs on the right. */
export function ProseSection({ title, text, tinted }: { title: string; text: string; tinted?: boolean }) {
  return (
    <section className={tinted ? 'bg-paper2/70 py-16 md:py-20' : 'wrap py-16 md:py-20'}>
      <div className={tinted ? 'wrap grid gap-12 lg:grid-cols-12' : 'grid gap-12 lg:grid-cols-12'}>
        <div className="lg:col-span-5">
          <h2 className="text-h2 font-medium">{title}</h2>
        </div>
        <div className="space-y-4 text-[17px] leading-relaxed text-ink/80 lg:col-span-7">
          {text.split('\n\n').map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
