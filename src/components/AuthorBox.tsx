import Link from 'next/link';
import { AUTHOR } from '@/lib/author';

/** Who wrote the post, with a link to the author's page and a way to report a mistake. */
export function AuthorBox() {
  return (
    <section aria-label="About the author" className="mt-12 flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 sm:flex-row md:p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={AUTHOR.photo} alt={AUTHOR.name} width={72} height={72} loading="lazy" className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
      <div>
        <p className="text-[17px] font-medium tracking-tight">
          <Link href={AUTHOR.path} rel="author" className="hover:text-signal">{AUTHOR.name}</Link>
        </p>
        <p className="text-[13px] text-muted">{AUTHOR.role}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{AUTHOR.bio}</p>
        <p className="mt-3 text-[14px] text-muted">
          <Link href={AUTHOR.path} className="text-signal underline-offset-4 hover:underline">All posts and how they are made</Link>
          {' · '}
          <a href={AUTHOR.linkedin} target="_blank" rel="me noopener" className="text-signal underline-offset-4 hover:underline">LinkedIn</a>
          {' · '}
          <Link href="/contact" className="text-signal underline-offset-4 hover:underline">Report a mistake</Link>
        </p>
      </div>
    </section>
  );
}
