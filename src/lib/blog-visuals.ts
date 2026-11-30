/**
 * Visual blocks a post can include with fenced code blocks, so the daily writer
 * can add charts and diagrams without making images:
 *
 * ```chart
 * { "title": "Monthly cost at 40% automation", "unit": "$", "data": [ { "label": "600 requests", "value": 188 }, ... ], "highlight": 2, "note": "Source: Zendesk pricing" }
 * ```
 * ```stats
 * [ { "value": "6,000+", "label": "prebuilt agents from IBM Consulting" }, ... ]
 * ```
 * ```steps
 * [ "Pick two repetitive request types", "Trial a prebuilt agent for a month", "Scope the one process that is yours" ]
 * ```
 * ```flow
 * { "title": "How a payment by an AI agent gets approved", "nodes": [ { "label": "Agent proposes payment", "note": "within its limit" }, { "label": "Rule check" }, { "label": "Person approves", "note": "above $5,000" } ], "highlight": 2, "note": "Source: ..." }
 * ```
 * ```compare
 * { "title": "Build, buy or hybrid", "options": [ { "name": "Buy", "points": ["Live in weeks", "Vendor limits"] }, { "name": "Hybrid", "points": ["..."], "best": true } ], "verdict": "Hybrid for most mid-size teams" }
 * ```
 * ```timeline
 * { "title": "How the outage unfolded", "items": [ { "when": "25 Nov, 09:10", "what": "Update pushed" }, { "when": "25 Nov, 11:40", "what": "Rollback starts" } ], "note": "Source: ..." }
 * ```
 * All of these are drawn with HTML and CSS (charts with inline SVG), so they cost no image downloads and reflow on phones.
 * Everything is escaped; invalid JSON falls back to a normal code block.
 */
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const COLORS = ['#2B55FF', '#8FA6FF', '#0A0B0D', '#2FD6A3'];

function chart(cfg: { title?: string; unit?: string; suffix?: string; data: { label: string; value: number }[]; highlight?: number; note?: string }) {
  const rows = (cfg.data || []).slice(0, 10).filter((d) => Number.isFinite(Number(d.value)));
  if (!rows.length) return null;
  const max = Math.max(...rows.map((d) => Number(d.value)));
  const W = 640;
  const labelW = 190;
  const barMax = W - labelW - 90;
  const rowH = 44;
  const H = rows.length * rowH + 12;
  const fmt = (v: number) => `${cfg.unit ?? ''}${v.toLocaleString('en-US')}${cfg.suffix ?? ''}`;
  const bars = rows
    .map((d, i) => {
      const v = Number(d.value);
      const w = Math.max(4, Math.round((v / (max || 1)) * barMax));
      const y = 6 + i * rowH;
      const hi = cfg.highlight === i;
      return `<text x="0" y="${y + 24}" font-size="14" fill="#0A0B0D" fill-opacity="0.75">${esc(d.label).slice(0, 28)}</text>
<rect x="${labelW}" y="${y + 8}" width="${w}" height="24" rx="6" fill="${hi ? '#FF5B24' : COLORS[i % 2]}" class="cv-grow-x" style="animation-delay:${(0.08 * i).toFixed(2)}s"/>
<text x="${labelW + w + 10}" y="${y + 25}" font-size="14" font-weight="600" fill="#0A0B0D">${esc(fmt(v))}</text>`;
    })
    .join('');
  return `<figure class="viz not-prose">${cfg.title ? `<figcaption class="viz-title">${esc(cfg.title)}</figcaption>` : ''}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.title || 'Chart')}" font-family="var(--font-sans), Arial, sans-serif">${bars}</svg>${cfg.note ? `<p class="viz-note">${esc(cfg.note)}</p>` : ''}</figure>`;
}

function stats(items: { value: string; label: string }[]) {
  const list = (items || []).slice(0, 4).filter((s) => s && s.value);
  if (!list.length) return null;
  return `<div class="viz-stats not-prose">${list.map((s, i) => `<div class="viz-stat"><span class="viz-stat-v" style="color:${['#2B55FF', '#FF5B24', '#0A0B0D', '#2FD6A3'][i]}">${esc(s.value)}</span><span class="viz-stat-l">${esc(s.label)}</span></div>`).join('')}</div>`;
}

function steps(items: string[]) {
  const list = (items || []).slice(0, 6).map(String).filter(Boolean);
  if (!list.length) return null;
  return `<ol class="viz-steps not-prose">${list.map((s, i) => `<li><span class="viz-step-n">${String(i + 1).padStart(2, '0')}</span><span>${esc(s)}</span></li>`).join('')}</ol>`;
}

type Node = { label: string; note?: string };
function flow(cfg: { title?: string; nodes: Node[]; highlight?: number; note?: string }) {
  const list = (cfg.nodes || []).slice(0, 7).filter((n) => n && n.label);
  if (list.length < 2) return null;
  const items = list
    .map((n, i) => `<li class="viz-flow-node${cfg.highlight === i ? ' is-hi' : ''}"><span class="viz-flow-n">${String(i + 1).padStart(2, '0')}</span><span class="viz-flow-l">${esc(n.label)}</span>${n.note ? `<span class="viz-flow-note">${esc(n.note)}</span>` : ''}</li>`)
    .join('<li class="viz-flow-arrow" aria-hidden="true"></li>');
  return `<figure class="viz not-prose">${cfg.title ? `<figcaption class="viz-title">${esc(cfg.title)}</figcaption>` : ''}<ol class="viz-flow" aria-label="${esc(cfg.title || 'Process')}">${items}</ol>${cfg.note ? `<p class="viz-note">${esc(cfg.note)}</p>` : ''}</figure>`;
}

type Option = { name: string; points?: string[]; best?: boolean; tag?: string };
function compare(cfg: { title?: string; options: Option[]; verdict?: string; note?: string }) {
  const list = (cfg.options || []).slice(0, 4).filter((o) => o && o.name);
  if (list.length < 2) return null;
  const cards = list
    .map(
      (o) =>
        `<div class="viz-cmp-card${o.best ? ' is-best' : ''}">${o.best ? '<span class="viz-cmp-badge">Our pick</span>' : o.tag ? `<span class="viz-cmp-tag">${esc(o.tag)}</span>` : ''}<p class="viz-cmp-name">${esc(o.name)}</p><ul>${(o.points || []).slice(0, 5).map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul></div>`,
    )
    .join('');
  return `<figure class="viz not-prose">${cfg.title ? `<figcaption class="viz-title">${esc(cfg.title)}</figcaption>` : ''}<div class="viz-cmp" style="--cols:${list.length}">${cards}</div>${cfg.verdict ? `<p class="viz-verdict"><strong>Verdict:</strong> ${esc(cfg.verdict)}</p>` : ''}${cfg.note ? `<p class="viz-note">${esc(cfg.note)}</p>` : ''}</figure>`;
}

function timeline(cfg: { title?: string; items: { when: string; what: string }[]; highlight?: number; note?: string }) {
  const list = (cfg.items || []).slice(0, 10).filter((t) => t && t.when && t.what);
  if (list.length < 2) return null;
  return `<figure class="viz not-prose">${cfg.title ? `<figcaption class="viz-title">${esc(cfg.title)}</figcaption>` : ''}<ol class="viz-tl">${list.map((t, i) => `<li class="${cfg.highlight === i ? 'is-hi' : ''}"><span class="viz-tl-when">${esc(t.when)}</span><span class="viz-tl-what">${esc(t.what)}</span></li>`).join('')}</ol>${cfg.note ? `<p class="viz-note">${esc(cfg.note)}</p>` : ''}</figure>`;
}

export const VISUAL_KINDS = ['chart', 'stats', 'steps', 'flow', 'compare', 'timeline'] as const;

export function renderVisual(lang: string, text: string): string | null {
  if (!(VISUAL_KINDS as readonly string[]).includes(lang)) return null;
  try {
    const data = JSON.parse(text);
    if (lang === 'chart') return chart(data);
    if (lang === 'stats') return stats(data);
    if (lang === 'flow') return flow(data);
    if (lang === 'compare') return compare(data);
    if (lang === 'timeline') return timeline(data);
    return steps(data);
  } catch {
    return null;
  }
}
