/**
 * Post-specific cover art, so covers differ from post to post instead of repeating one motif per topic.
 * Three kinds, all drawn in code:
 *  - scene:  an illustration for the post's subject (logistics, healthcare, hardware, law, security, data migration, chatbots, ERP, a comparison...)
 *  - number: the post's own headline figure, set large (from its first `stats` block)
 *  - data:   a small bar chart of the post's own numbers (from its first `chart` block)
 * Art sits in the right part of the 1200 x 630 canvas (x 470 to 1170), the same area the generic motifs use,
 * so the share image's title panel on the left never covers it.
 */

export type SceneColors = { bg: string; fg: string; accent: string; soft: string; line: string };
type Tools = { c: SceneColors; R: (a: number, b: number) => number; A: (cls: string, delay?: number, extra?: string) => string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONT = 'Inter Tight, Inter, Arial, sans-serif';

export const SCENES = ['logistics', 'health', 'factory', 'board', 'law', 'breach', 'migration', 'chat', 'versus', 'modules', 'checklist', 'growth'] as const;
export type Scene = (typeof SCENES)[number];

/** Topic words decide the scene; the first match wins, so put the most specific first. */
const SCENE_WORDS: [Scene, RegExp][] = [
  ['versus', /\bvs\.?\b|versus/i],
  ['logistics', /logistic|supply chain|freight|fleet|warehouse|shipping|transport|carrier/i],
  ['health', /health|medical|clinic|hospital|patient|pharma|care\b/i],
  ['law', /liabil|law\b|legal|regulat|haftung|gesetz|compliance|act\b|court|contract/i],
  ['breach', /breach|hack|attack|leak|stolen|vulnerab|incident|1password|outage/i],
  ['migration', /migrat|data move|legacy|cutover/i],
  ['chat', /chatbot|chat bot|assistant|customer support|conversation/i],
  ['modules', /\berp\b|crm|business system|operating model|implementation mistake/i],
  ['board', /hardware|prototype|embedded|device|iot|electronic|pcb|firmware/i],
  ['factory', /manufactur|factory|plant|production line|industrial/i],
  ['checklist', /how to choose|choose a|checklist|scorecard|evaluate|vendor/i],
  ['growth', /\broi\b|payback|return|revenue|profit|growth/i],
];

export function sceneFor(text: string): Scene | null {
  return SCENE_WORDS.find(([, re]) => re.test(text))?.[0] ?? null;
}

/** The post's first headline figure (first item of its first `stats` block). */
export function headlineStat(markdown?: string): { value: string; label: string } | null {
  const m = markdown?.match(/```stats\n([\s\S]*?)```/);
  if (!m) return null;
  try {
    const s = JSON.parse(m[1])[0];
    const value = String(s?.value || '').trim();
    return value && value.length <= 16 ? { value, label: String(s.label || '') } : null;
  } catch {
    return null;
  }
}

/** The post's first chart (from its first `chart` block). */
export function headlineChart(markdown?: string): { data: { label: string; value: number }[]; highlight?: number } | null {
  const m = markdown?.match(/```chart\n([\s\S]*?)```/);
  if (!m) return null;
  try {
    const d = JSON.parse(m[1]);
    const data = (d.data || []).filter((x: { value: unknown }) => Number.isFinite(Number(x.value))).slice(0, 6);
    return data.length >= 2 ? { data, highlight: d.highlight } : null;
  } catch {
    return null;
  }
}

/** Dark text on light backgrounds, white on dark ones, so the headline number always reads. */
const ink = (bg: string) => {
  const h = bg.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#0A0B0D' : '#FFFFFF';
};

export function numberArt({ c }: Tools, stat: { value: string; label: string }) {
  const t = ink(c.bg);
  const size = Math.min(150, Math.floor(640 / (stat.value.length * 0.56)));
  const words = stat.label.split(/\s+/);
  const lines: string[] = [];
  for (const w of words) {
    const last = lines[lines.length - 1];
    if (last && (last + ' ' + w).length <= 34) lines[lines.length - 1] = last + ' ' + w;
    else lines.push(w);
  }
  return (
    `<rect x="520" y="150" width="600" height="330" rx="36" fill="${t}" fill-opacity="0.07"/>` +
    `<rect x="560" y="200" width="64" height="8" rx="4" fill="${c.accent}"/>` +
    `<text x="556" y="${250 + size * 0.8}" font-family="${FONT}" font-size="${size}" font-weight="700" letter-spacing="-3" fill="${t}">${esc(stat.value)}</text>` +
    lines
      .slice(0, 3)
      .map((l, i) => `<text x="560" y="${300 + size * 0.8 + i * 34}" font-family="${FONT}" font-size="26" fill="${t}" fill-opacity="0.75">${esc(l)}</text>`)
      .join('')
  );
}

export function dataArt({ c, A }: Tools, chart: { data: { label: string; value: number }[]; highlight?: number }) {
  // Bold vertical bars from the post's own numbers, tallest scaled to the full height, the highlighted one in the accent colour.
  const max = Math.max(...chart.data.map((d) => Number(d.value))) || 1;
  const n = chart.data.length;
  const gap = 24;
  const w = Math.floor((600 - gap * (n - 1)) / n);
  const base = 530;
  let s = `<line x1="530" y1="${base}" x2="1170" y2="${base}" stroke="${c.fg}" stroke-width="4"/>`;
  chart.data.forEach((d, i) => {
    const h = Math.max(30, Math.round((Number(d.value) / max) * 400));
    const hi = chart.highlight === i || (chart.highlight == null && i === n - 1);
    s += `<rect x="${550 + i * (w + gap)}" y="${base - h}" width="${w}" height="${h}" rx="${Math.min(18, w / 4)}" fill="${hi ? c.accent : c.fg}" fill-opacity="${hi ? 1 : 0.35 + (0.5 * i) / n}"${A('cv-grow', 0.1 + i * 0.08)}/>`;
  });
  return s;
}

export function sceneArt(scene: Scene, { c, R, A }: Tools, variant = 0): string {
  const cx = 820;
  const cy = 315;
  switch (scene) {
    case 'logistics': {
      // A road with a truck, map pins and parcels.
      let s = `<path d="M470,520 C640,500 650,330 820,330 C990,330 1000,170 1170,150" fill="none" stroke="${c.fg}" stroke-width="56" stroke-linecap="round" stroke-opacity="0.9"/>`;
      s += `<path d="M470,520 C640,500 650,330 820,330 C990,330 1000,170 1170,150" fill="none" stroke="${c.bg}" stroke-width="4" stroke-dasharray="22 20"${A('cv-dash')}/>`;
      const pin = (x: number, y: number, col: string, d: number) => `<g${A('cv-float', d)}><path d="M${x},${y} c-30,-40 -30,-80 0,-80 c30,0 30,40 0,80 z" fill="${col}"/><circle cx="${x}" cy="${y - 52}" r="11" fill="${c.bg}"/></g>`;
      s += pin(560, 470, c.accent, 0) + pin(1080, 150, c.soft, 0.6);
      // truck
      s += `<g${A('cv-float', 0.3)}><rect x="740" y="235" width="150" height="80" rx="10" fill="${c.accent}"/><path d="M890,255 h46 l28,30 v30 h-74 z" fill="${c.soft}"/><rect x="900" y="262" width="30" height="20" rx="3" fill="${c.bg}"/><circle cx="780" cy="322" r="17" fill="${c.fg}" stroke="${c.bg}" stroke-width="5"/><circle cx="930" cy="322" r="17" fill="${c.fg}" stroke="${c.bg}" stroke-width="5"/></g>`;
      for (let i = 0; i < 3; i++) s += `<rect x="${980 + i * 52}" y="${430 - (i % 2) * 52}" width="46" height="46" rx="6" fill="none" stroke="${c.fg}" stroke-width="4"/><line x1="${980 + i * 52 + 23}" y1="${430 - (i % 2) * 52}" x2="${980 + i * 52 + 23}" y2="${476 - (i % 2) * 52}" stroke="${c.fg}" stroke-width="3"/>`;
      return s;
    }
    case 'health': {
      let s = `<rect x="${cx - 120}" y="${cy - 170}" width="240" height="240" rx="48" fill="${c.fg}"/>`;
      s += `<rect x="${cx - 30}" y="${cy - 130}" width="60" height="160" rx="10" fill="${c.bg}"/><rect x="${cx - 80}" y="${cy - 80}" width="160" height="60" rx="10" fill="${c.bg}"/>`;
      s += `<polyline points="470,450 600,450 640,380 690,520 740,410 780,450 1170,450" fill="none" stroke="${c.accent}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" pathLength="1"${A('cv-draw', 0.3)}/>`;
      s += `<path d="M1040,170 c-30,-40 -90,-10 -60,40 l60,60 l60,-60 c30,-50 -30,-80 -60,-40 z" fill="${c.accent}"${A('cv-pulse', 0.8)}/>`;
      return s;
    }
    case 'factory': {
      let s = `<path d="M520,520 V330 l110,-70 v70 l110,-70 v70 l110,-70 v70 l110,-70 V520 Z" fill="${c.fg}"/>`;
      s += `<rect x="900" y="200" width="44" height="130" fill="${c.fg}"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="${560 + i * 100}" y="410" width="50" height="50" rx="6" fill="${c.bg}" fill-opacity="${i === 2 ? 1 : 0.5}"/>`;
      const gear = (x: number, y: number, r: number, d: number) => {
        let g = `<g${A('cv-spin-slow', d, `transform-box:view-box;transform-origin:${x}px ${y}px`)}>`;
        for (let k = 0; k < 8; k++) g += `<rect x="${x - 12}" y="${y - r - 20}" width="24" height="34" rx="4" fill="${c.accent}" transform="rotate(${k * 45} ${x} ${y})"/>`;
        return g + `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.accent}"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="${c.bg}"/></g>`;
      };
      s += gear(1060, 210, 56, 0) + gear(1120, 330, 32, 0.5);
      s += `<line x1="480" y1="560" x2="1170" y2="560" stroke="${c.fg}" stroke-width="6"/>`;
      return s;
    }
    case 'board': {
      let s = `<rect x="540" y="110" width="560" height="410" rx="28" fill="${c.fg}"/>`;
      for (let i = 0; i < 7; i++) {
        const y = 150 + i * 52;
        s += `<polyline points="560,${y} ${R(620, 700)},${y} ${R(720, 760)},${y + (i % 2 ? 30 : -30)} 760,${y + (i % 2 ? 30 : -30)}" fill="none" stroke="${c.soft}" stroke-width="5" stroke-opacity="0.8"/>`;
        s += `<circle cx="560" cy="${y}" r="7" fill="${c.accent}"/>`;
      }
      s += `<rect x="760" y="210" width="190" height="190" rx="18" fill="${c.bg}"/><rect x="800" y="250" width="110" height="110" rx="10" fill="${c.accent}"${A('cv-pulse')}/>`;
      for (let i = 0; i < 5; i++) s += `<rect x="${980 + (i % 2) * 50}" y="${150 + i * 70}" width="36" height="24" rx="4" fill="${c.soft}"/>`;
      return s;
    }
    case 'law': {
      let s = `<rect x="${cx - 8}" y="150" width="16" height="320" fill="${c.fg}"/><rect x="${cx - 90}" y="470" width="180" height="22" rx="8" fill="${c.fg}"/>`;
      s += `<g${A('cv-float')}><rect x="${cx - 230}" y="170" width="460" height="14" rx="7" fill="${c.fg}"/>`;
      const pan = (x: number, col: string) => `<line x1="${x}" y1="184" x2="${x - 60}" y2="330" stroke="${c.fg}" stroke-width="3"/><line x1="${x}" y1="184" x2="${x + 60}" y2="330" stroke="${c.fg}" stroke-width="3"/><path d="M${x - 80},330 a80,40 0 0 0 160,0 z" fill="${col}"/>`;
      s += pan(cx - 200, c.accent) + pan(cx + 200, c.soft) + `</g><circle cx="${cx}" cy="150" r="22" fill="${c.accent}"/>`;
      s += `<rect x="1040" y="420" width="110" height="140" rx="12" fill="${c.bg}" stroke="${c.fg}" stroke-width="4"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="1060" y="${445 + i * 24}" width="${i === 3 ? 40 : 70}" height="8" rx="4" fill="${c.fg}"/>`;
      return s;
    }
    case 'breach': {
      if (variant % 2) {
        // Second design: a cracked shield with alert dots.
        let v = `<path d="M${cx},110 L${cx + 190},180 V320 C${cx + 190},440 ${cx + 90},510 ${cx},540 C${cx - 90},510 ${cx - 190},440 ${cx - 190},320 V180 Z" fill="${c.fg}"/>`;
        v += `<polyline points="${cx + 10},120 ${cx - 30},250 ${cx + 30},310 ${cx - 20},420 ${cx + 10},535" fill="none" stroke="${c.bg}" stroke-width="12" stroke-linejoin="round"/>`;
        for (let i = 0; i < 3; i++) v += `<circle cx="${1060}" cy="${200 + i * 90}" r="${26 - i * 6}" fill="${c.accent}"${A('cv-blink', i * 0.3)}/>`;
        v += `<rect x="520" y="420" width="140" height="18" rx="9" fill="${c.accent}"/><rect x="520" y="456" width="96" height="18" rx="9" fill="${c.line}"/>`;
        return v;
      }
      let s = `<rect x="${cx - 130}" y="${cy - 40}" width="260" height="220" rx="30" fill="${c.fg}"/>`;
      s += `<path d="M${cx - 80},${cy - 40} v-70 a80,80 0 0 1 160,0 v10" fill="none" stroke="${c.fg}" stroke-width="36" stroke-linecap="round"${A('cv-float')}/>`;
      s += `<circle cx="${cx}" cy="${cy + 50}" r="26" fill="${c.accent}"/><rect x="${cx - 9}" y="${cy + 60}" width="18" height="60" rx="9" fill="${c.accent}"/>`;
      s += `<path d="M1040,140 l70,120 h-140 z" fill="${c.accent}"${A('cv-pulse', 0.4)}/><rect x="1035" y="185" width="10" height="40" rx="5" fill="${c.bg}"/><circle cx="1040" cy="240" r="6" fill="${c.bg}"/>`;
      for (let i = 0; i < 10; i++) s += `<rect x="${R(480, 640)}" y="${R(90, 560)}" width="${R(18, 40)}" height="10" rx="5" fill="${i % 3 ? c.line : c.accent}"${A('cv-blink', i * 0.25)}/>`;
      return s;
    }
    case 'migration': {
      const db = (x: number, col: string) => `<ellipse cx="${x}" cy="200" rx="110" ry="36" fill="${col}"/><rect x="${x - 110}" y="200" width="220" height="220" fill="${col}"/><ellipse cx="${x}" cy="420" rx="110" ry="36" fill="${col}"/><ellipse cx="${x}" cy="200" rx="110" ry="36" fill="none" stroke="${c.bg}" stroke-width="4"/><path d="M${x - 110},290 a110,36 0 0 0 220,0 M${x - 110},360 a110,36 0 0 0 220,0" fill="none" stroke="${c.bg}" stroke-width="4"/>`;
      let s = db(620, c.fg) + db(1040, c.accent);
      for (let i = 0; i < 4; i++) s += `<rect x="${760 + i * 46}" y="${300 + (i % 2 ? 22 : -10)}" width="30" height="30" rx="6" fill="${c.soft}"${A('cv-float', i * 0.25)}/>`;
      s += `<path d="M750,380 H920 l-24,-20 M920,380 l-24,20" fill="none" stroke="${c.fg}" stroke-width="8" stroke-linecap="round"/>`;
      return s;
    }
    case 'chat': {
      const bubble = (x: number, y: number, w: number, col: string, tail: 'l' | 'r', d: number) =>
        `<g${A('cv-float', d)}><rect x="${x}" y="${y}" width="${w}" height="110" rx="34" fill="${col}"/><path d="M${tail === 'l' ? x + 40 : x + w - 40},${y + 104} l${tail === 'l' ? -24 : 24},40 l${tail === 'l' ? 52 : -52},-40 z" fill="${col}"/></g>`;
      let s = bubble(520, 120, 380, c.fg, 'l', 0) + bubble(760, 290, 380, c.accent, 'r', 0.4) + bubble(560, 450, 260, c.soft, 'l', 0.8);
      for (let i = 0; i < 3; i++) s += `<circle cx="${640 + i * 44}" cy="175" r="12" fill="${c.bg}"${A('cv-blink', i * 0.3)}/>`;
      s += `<rect x="810" y="330" width="200" height="12" rx="6" fill="${c.bg}"/><rect x="810" y="360" width="140" height="12" rx="6" fill="${c.bg}"/>`;
      return s;
    }
    case 'versus': {
      if (variant % 2) {
        // Second design: two option cards side by side, the right one picked.
        const card = (x: number, col: string, picked: boolean, d: number) =>
          `<g${A('cv-float', d)}><rect x="${x}" y="130" width="250" height="370" rx="32" fill="${col}"/>` +
          [0, 1, 2].map((i) => `<rect x="${x + 36}" y="${300 + i * 44}" width="${150 - i * 30}" height="16" rx="8" fill="${c.bg}" fill-opacity="0.85"/>`).join('') +
          (picked ? `<circle cx="${x + 70}" cy="210" r="38" fill="${c.bg}"/><path d="M${x + 52},210 l13,13 l24,-26" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${x + 70}" cy="210" r="38" fill="none" stroke="${c.bg}" stroke-width="6"/>`) +
          `</g>`;
        return card(560, c.fg, false, 0) + card(880, c.accent, true, 0.4) + `<text x="845" y="335" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="700" fill="${c.fg}">vs</text>`;
      }
      let s = `<circle cx="700" cy="${cy}" r="200" fill="${c.fg}" fill-opacity="0.9"/><circle cx="980" cy="${cy}" r="200" fill="${c.accent}" fill-opacity="0.85"/>`;
      s += `<circle cx="840" cy="${cy}" r="58" fill="${c.bg}"${A('cv-pulse')}/><text x="840" y="${cy + 20}" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="700" fill="${c.fg}">vs</text>`;
      return s;
    }
    case 'modules': {
      let s = '';
      const cells = [
        [560, 140],
        [820, 140],
        [560, 340],
        [820, 340],
      ];
      cells.forEach(([x, y], i) => {
        s += `<g${A('cv-float', i * 0.3)}><rect x="${x}" y="${y}" width="230" height="170" rx="24" fill="${i === 3 ? c.accent : i === 0 ? c.fg : c.soft}" fill-opacity="${i === 1 || i === 2 ? 0.7 : 1}"/><rect x="${x + 28}" y="${y + 32}" width="${R(90, 150)}" height="14" rx="7" fill="${c.bg}"/><rect x="${x + 28}" y="${y + 62}" width="${R(60, 120)}" height="14" rx="7" fill="${c.bg}" fill-opacity="0.7"/></g>`;
      });
      s += `<circle cx="805" cy="325" r="34" fill="${c.bg}" stroke="${c.fg}" stroke-width="6"/><path d="M790,325 l10,10 l20,-22" fill="none" stroke="${c.fg}" stroke-width="6" stroke-linecap="round"/>`;
      s += `<path d="M1080,225 h60 v200 h-60" fill="none" stroke="${c.fg}" stroke-width="5" stroke-dasharray="10 10"${A('cv-dash')}/>`;
      return s;
    }
    case 'checklist': {
      let s = `<rect x="600" y="100" width="380" height="460" rx="30" fill="${c.fg}"/><rect x="720" y="80" width="140" height="44" rx="14" fill="${c.accent}"/>`;
      for (let i = 0; i < 4; i++) {
        const y = 180 + i * 90;
        const done = i < 3;
        s += `<rect x="640" y="${y}" width="46" height="46" rx="10" fill="${done ? c.accent : 'none'}" stroke="${c.bg}" stroke-width="4"/>`;
        if (done) s += `<path d="M651,${y + 24} l9,9 l17,-19" fill="none" stroke="${c.bg}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
        s += `<rect x="710" y="${y + 16}" width="${R(150, 230)}" height="14" rx="7" fill="${c.bg}" fill-opacity="${done ? 0.9 : 0.5}"/>`;
      }
      s += `<g${A('cv-float', 0.5)}><circle cx="1040" cy="430" r="70" fill="none" stroke="${c.accent}" stroke-width="18"/><line x1="1090" y1="480" x2="1150" y2="540" stroke="${c.accent}" stroke-width="22" stroke-linecap="round"/></g>`;
      return s;
    }
    case 'growth': {
      let s = '';
      for (let k = 0; k < 4; k++)
        for (let i = 0; i <= k + 1; i++) s += `<ellipse cx="${600 + k * 130}" cy="${520 - i * 34}" rx="54" ry="16" fill="${i === k + 1 ? c.accent : c.fg}" stroke="${c.bg}" stroke-width="3"${A('cv-grow', 0.1 + k * 0.15)}/>`;
      s += `<path d="M560,400 C700,360 820,300 1100,140" fill="none" stroke="${c.accent}" stroke-width="12" stroke-linecap="round" pathLength="1"${A('cv-draw', 0.4)}/><path d="M1060,130 l52,4 l-16,48" fill="none" stroke="${c.accent}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
      return s;
    }
  }
}
