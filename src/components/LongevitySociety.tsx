"use client";

import { useState } from "react";
import { SOCIETY_METRICS, SOCIETY_DISTRIBUTIONS } from "./content";
import { T, useLang } from "./lang";

/* ── tiny access-shape SVG diagrams ───────────────────────── */
function ElitePyramid() {
  return (
    <svg width={56} height={40} viewBox="0 0 56 40" aria-hidden="true">
      {/* full pyramid outline */}
      <polygon points="28,4 52,36 4,36" fill="#1f3458" stroke="#665e4f" strokeWidth={1} opacity={0.7} />
      {/* top apex filled gold */}
      <polygon points="28,4 36,18 20,18" fill="#e8c466" opacity={0.9} />
    </svg>
  );
}

function TieredPyramid() {
  return (
    <svg width={56} height={40} viewBox="0 0 56 40" aria-hidden="true">
      {/* bottom layer — rose */}
      <polygon points="4,36 52,36 44,26 12,26" fill="#ff89a4" opacity={0.55} />
      {/* middle layer — violet */}
      <polygon points="12,26 44,26 38,16 18,16" fill="#9986ff" opacity={0.65} />
      {/* top layer — gold */}
      <polygon points="18,16 38,16 28,4" fill="#e8c466" opacity={0.9} />
      {/* outline */}
      <polygon points="28,4 52,36 4,36" fill="none" stroke="#665e4f" strokeWidth={1} opacity={0.5} />
    </svg>
  );
}

function UniversalBar() {
  return (
    <svg width={56} height={40} viewBox="0 0 56 40" aria-hidden="true">
      {/* flat bar outline */}
      <rect x={4} y={14} width={48} height={12} rx={3} fill="#1f3458" stroke="#665e4f" strokeWidth={1} opacity={0.7} />
      {/* gold fill edge-to-edge */}
      <rect x={4} y={14} width={48} height={12} rx={3} fill="#e8c466" opacity={0.82} />
    </svg>
  );
}

const DISTRIBUTION_DIAGRAMS: Record<string, () => JSX.Element> = {
  elite:    ElitePyramid,
  tiered:   TieredPyramid,
  universal: UniversalBar,
};

/* ── Grouped bar chart ─────────────────────────────────────── */
function GroupedBarChart() {
  const [tooltip, setTooltip] = useState<{ key: string; side: "en" | "zh" } | null>(null);
  const { lang } = useLang();

  const BAR_W = 10;
  const GAP   = 3;
  const GROUP_W = BAR_W * 3 + GAP * 2;
  const ROW_H   = 28;
  const PAD_LEFT = 120;
  const PAD_RIGHT = 24;
  const PAD_TOP   = 32;
  const PAD_BOT   = 8;
  const MAX_BAR   = 160;

  const totalW = PAD_LEFT + MAX_BAR + PAD_RIGHT;
  const totalH = PAD_TOP + SOCIETY_METRICS.length * (ROW_H + 6) + PAD_BOT;

  const bars = [
    { field: "baseline" as const, color: "#3a3528", label: { en: "Today", zh: "今日" } },
    { field: "longevity" as const, color: "#e8c466", label: { en: "+150 yrs", zh: "+150 年" } },
    { field: "immortal" as const, color: "#9986ff", label: { en: "Effective immortality", zh: "有效永生" } },
  ];

  return (
    <div className="relative">
      {/* legend */}
      <div className="flex gap-4 flex-wrap mb-4">
        {bars.map(b => (
          <span key={b.field} className="flex items-center gap-1.5 text-[0.7rem] text-ghost-400">
            <span className="w-4 h-2.5 rounded-sm inline-block" style={{ background: b.color }} />
            <T v={b.label} />
          </span>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        width="100%"
        style={{ overflow: "visible" }}
        aria-label="Society metrics grouped bar chart"
        onMouseLeave={() => setTooltip(null)}
      >
        {/* metric rows */}
        {SOCIETY_METRICS.map((m, ri) => {
          const rowY = PAD_TOP + ri * (ROW_H + 6);
          const midY = rowY + ROW_H / 2 + 4;

          return (
            <g key={m.key}>
              {/* subtle row bg */}
              <rect
                x={PAD_LEFT - 4} y={rowY - 2}
                width={MAX_BAR + 8} height={ROW_H + 4}
                rx={3} fill="#0a1226" opacity={0.35}
              />

              {/* metric label */}
              <text
                x={PAD_LEFT - 8} y={midY}
                fontSize={9} fill="#9a917a" textAnchor="end"
                dominantBaseline="middle"
              >
                {m.name[lang]}
              </text>

              {/* info dot */}
              <circle
                cx={8} cy={midY}
                r={5} fill="#1f3458" stroke="#665e4f" strokeWidth={0.8}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setTooltip({ key: m.key, side: lang })}
              />
              <text
                x={8} y={midY}
                fontSize={6.5} fill="#665e4f" textAnchor="middle" dominantBaseline="middle"
                style={{ pointerEvents: "none" }}
              >
                i
              </text>

              {/* three bars */}
              {bars.map((b, bi) => {
                const val = m[b.field];
                const bw = (val / 100) * MAX_BAR;
                const bx = PAD_LEFT + bi * (BAR_W + GAP + 1);
                const by = rowY + bi * (BAR_W + 2);

                return (
                  <rect
                    key={b.field}
                    x={bx} y={by}
                    width={bw} height={BAR_W}
                    rx={2}
                    fill={b.color}
                    opacity={b.field === "baseline" ? 0.5 : 0.78}
                  />
                );
              })}

              {/* value labels for last bar */}
              <text
                x={PAD_LEFT + (m.immortal / 100) * MAX_BAR + 6}
                y={rowY + 2 * (BAR_W + 2) + BAR_W / 2}
                fontSize={7.5} fill="#9986ff" opacity={0.7} dominantBaseline="middle"
              >
                {m.immortal}
              </text>
            </g>
          );
        })}

        {/* x-axis */}
        <line
          x1={PAD_LEFT} y1={totalH - PAD_BOT}
          x2={PAD_LEFT + MAX_BAR} y2={totalH - PAD_BOT}
          stroke="#665e4f" strokeWidth={0.6} opacity={0.4}
        />
        {[0, 25, 50, 75, 100].map(v => (
          <g key={v}>
            <line
              x1={PAD_LEFT + (v / 100) * MAX_BAR}
              y1={PAD_TOP - 10}
              x2={PAD_LEFT + (v / 100) * MAX_BAR}
              y2={totalH - PAD_BOT}
              stroke="#fae4a3" strokeWidth={0.3} opacity={0.06}
            />
            <text
              x={PAD_LEFT + (v / 100) * MAX_BAR}
              y={totalH - PAD_BOT + 10}
              fontSize={7} fill="#665e4f" textAnchor="middle"
            >
              {v}
            </text>
          </g>
        ))}
      </svg>

      {/* tooltip */}
      {tooltip && (() => {
        const m = SOCIETY_METRICS.find(x => x.key === tooltip.key);
        if (!m) return null;
        return (
          <div className="absolute left-0 top-0 pointer-events-none z-10 max-w-[200px]
            rounded-lg border border-vital-500/30 bg-void-900/95 px-3 py-2 text-xs text-ghost-200 shadow-xl">
            <p className="font-semibold" style={{ color: m.accent }}>{m.name[lang]}</p>
            <p className="mt-1 text-ghost-400 leading-relaxed">{m.gloss[lang]}</p>
          </div>
        );
      })()}
    </div>
  );
}

/* ── Main export ───────────────────────────────────────────── */
export default function LongevitySociety() {
  const { lang } = useLang();

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">

      {/* ── PART A: Grouped bar chart ───────────────────────── */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-vital-300 tracking-wide">
            <T v={{ en: "How Society Changes Under Radical Longevity", zh: "激进长寿之下社会如何变化" }} />
          </h3>
          <p className="text-sm text-ghost-300/70">
            <T v={{
              en: "Compare today, modest longevity (~150 yrs), and effective immortality.",
              zh: "对比今日、温和长寿（约 150 年）与有效永生。",
            }} />
          </p>
        </div>

        <GroupedBarChart />
      </div>

      {/* divider */}
      <div className="h-px rule-life opacity-40" />

      {/* ── PART B: Who gets it first ────────────────────────── */}
      <div className="space-y-5">
        <h3 className="text-base font-semibold text-vital-300 tracking-wide">
          <T v={{ en: "Who Gets It First?", zh: "谁先得到？" }} />
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SOCIETY_DISTRIBUTIONS.map(dist => {
            const Diagram = DISTRIBUTION_DIAGRAMS[dist.key];
            return (
              <div
                key={dist.key}
                className="rounded-xl border border-vital-500/15 bg-void-800/40 p-4 flex flex-col items-center gap-3
                  hover:border-vital-500/30 transition-all duration-300"
              >
                <span className="text-base font-semibold text-vital-400">
                  <T v={dist.name} />
                </span>
                {Diagram && <Diagram />}
                <p className="text-xs text-ghost-400 text-center leading-relaxed">
                  <T v={dist.note} />
                </p>
              </div>
            );
          })}
        </div>

        {/* feudalism caption */}
        <p className="text-center text-sm italic text-pulse-300/80 px-4 leading-relaxed">
          <T v={{
            en: "\"Immortality, badly distributed, is indistinguishable from feudalism.\"",
            zh: "\"被糟糕地分配的永生，与封建制度无法区分。\"",
          }} />
        </p>
      </div>

    </div>
  );
}
