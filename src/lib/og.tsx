import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { coverDataUri, coverSpec } from '@/lib/cover';
import { formatDate, type Post } from '@/lib/blog';

export const ogSize = { width: 1200, height: 630 };

const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p));
let assets: { semibold: Buffer; regular: Buffer; face: string } | null = null;
const load = () =>
  (assets ??= {
    semibold: read('src', 'assets', 'fonts', 'InterTight-600.ttf'),
    regular: read('src', 'assets', 'fonts', 'InterTight-400.ttf'),
    face: `data:image/jpeg;base64,${read('public', 'dhiraj-th-founder.jpg').toString('base64')}`,
  });

const BYLINE: Record<Post['lang'], string> = { en: 'Dhiraj T H, Founder', de: 'Dhiraj T H, Gründer', es: 'Dhiraj T H, fundador' };

/**
 * The image shown when a post is shared (LinkedIn, WhatsApp, X, Slack): the post's own generative cover,
 * with the title in bold on a paper panel, the author's face and name, the topic and the site address.
 * A real face and a clear source get more clicks in social feeds than an abstract graphic alone.
 */
export function postShareImage(p: Post) {
  const { semibold, regular, face } = load();
  const { palette } = coverSpec(p);
  const dot = ['#F4F3EE', '#EAE8E1', '#DCE3FF'].includes(palette.bg) ? '#2B55FF' : palette.bg;
  const long = p.title.length > 58;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: palette.bg, fontFamily: 'Inter Tight' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={coverDataUri(p)} width={1200} height={630} alt="" style={{ position: 'absolute', inset: 0 }} />
        <div
          style={{
            position: 'absolute',
            left: 44,
            top: 44,
            bottom: 44,
            width: 660,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: '#F4F3EE',
            borderRadius: 28,
            padding: '40px 44px',
            color: '#0A0B0D',
            boxShadow: '0 30px 60px -30px rgba(10,11,13,0.45)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, fontWeight: 600 }}>
              <div style={{ width: 14, height: 14, background: dot, borderRadius: 4 }} />
              Talavishiraaj Groups
            </div>
            <div style={{ display: 'flex', fontSize: 18, fontWeight: 600, color: '#FFFFFF', background: '#2B55FF', borderRadius: 999, padding: '6px 16px' }}>{p.tags[0] ?? 'Blog'}</div>
          </div>
          <div style={{ display: 'flex', fontSize: long ? 48 : 56, lineHeight: 1.06, letterSpacing: -1.6, fontWeight: 600 }}>{p.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={face} width={56} height={56} alt="" style={{ borderRadius: 999, border: '3px solid #FFFFFF' }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 21, fontWeight: 600 }}>{BYLINE[p.lang]}</span>
                <span style={{ fontSize: 18, color: '#5C6068' }}>{formatDate(p.updated || p.date, p.lang)}</span>
              </div>
            </div>
            <span style={{ fontSize: 18, color: '#5C6068' }}>talavishiraajgroups.com</span>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Inter Tight', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter Tight', data: semibold, weight: 600, style: 'normal' },
      ],
    },
  );
}
