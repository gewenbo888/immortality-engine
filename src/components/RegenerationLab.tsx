"use client";

import { useState } from "react";
import { LONGEVITY_LEVERS, AGING_HALLMARKS } from "./content";
import { T, useLang } from "./lang";

/* ── tier metadata ─────────────────────────────────────────── */
const TIER_LABELS = [
  { en: "Proven · 已证",        zh: "已证 · Proven" },
  { en: "Established · 立足",   zh: "立足 · Established" },
  { en: "Emerging · 新兴",      zh: "新兴 · Emerging" },
  { en: "Experimental · 实验",  zh: "实验 · Experimental" },
  { en: "Frontier · 前沿",      zh: "前沿 · Frontier" },
];

/* ── Bio-age SVG chart ─────────────────────────────────────── */
function BioAgeChart() {
  const W = 520, H = 240;
  const PAD = { top: 24, right: 32, bottom: 40, left: 44 };
  const cw = W - PAD.left - PAD.right;
  const ch = H - PAD.top - PAD.bottom;

  const toX = (age: number) => PAD.left + (age / 120) * cw;
  const toY = (bio: number) => PAD.top + ch - (Math.min(bio, 150) / 150) * ch;

  /* baseline y=x */
  const baselineD = `M ${toX(0)} ${toY(0)} L ${toX(120)} ${toY(120)}`;

  /* current modern: y = x * (1 + 0.18 * ((x/100)^2)) clamped */
  function modernBio(x: number) { return Math.min(x * (1 + 0.16 * Math.pow(x / 100, 2)), 150); }
  const modernPts = Array.from({ length: 61 }, (_, i) => i * 2);
  const modernD = modernPts
    .map((x, i) => `${i === 0 ? "M" : "L"} ${toX(x)} ${toY(modernBio(x))}`)
    .join(" ");

  /* lever curve: asymptotically clamps to bio=80 after age=80 */
  function leverBio(x: number) {
    if (x <= 40) return x * 0.92;
    const t = (x - 40) / 80;
    return 40 * 0.92 + (80 - 40 * 0.92) * (1 - Math.exp(-t * 2.2)) * 0.9;
  }
  const leverD = modernPts
    .map((x, i) => `${i === 0 ? "M" : "L"} ${toX(x)} ${toY(leverBio(x))}`)
    .join(" ");

  /* threshold y=80 */
  const threshY = toY(80);

  /* ticks */
  const xTicks = [0, 30, 60, 90, 120];
  const yTicks = [0, 50, 100, 150];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      style={{ maxHeight: 240, overflow: "visible" }}
      aria-label="Biological vs chronological age chart"
    >
      {/* threshold line */}
      <line
        x1={PAD.left} y1={threshY} x2={PAD.left + cw} y2={threshY}
        stroke="#f3d77c" strokeWidth={0.8} strokeDasharray="6 5" opacity={0.3}
      />
      <text x={PAD.left + cw + 4} y={threshY + 4} fontSize={8} fill="#f3d77c" opacity={0.5}>
        bio 80
      </text>

      {/* grid x lines */}
      {xTicks.map(x => (
        <line key={x}
          x1={toX(x)} y1={PAD.top} x2={toX(x)} y2={PAD.top + ch}
          stroke="#fae4a3" strokeWidth={0.4} opacity={0.08}
        />
      ))}
      {yTicks.map(y => (
        <line key={y}
          x1={PAD.left} y1={toY(y)} x2={PAD.left + cw} y2={toY(y)}
          stroke="#fae4a3" strokeWidth={0.4} opacity={0.08}
        />
      ))}

      {/* baseline y=x */}
      <path d={baselineD} fill="none" stroke="#665e4f" strokeWidth={1} opacity={0.45} />

      {/* modern curve — rose */}
      <path d={modernD} fill="none" stroke="#ff89a4" strokeWidth={2} opacity={0.8} />
      <text x={toX(108)} y={toY(modernBio(108)) - 7} fontSize={8} fill="#ff89a4" textAnchor="middle">
        today
      </text>

      {/* lever curve — gold */}
      <path d={leverD} fill="none" stroke="#e8c466" strokeWidth={2} opacity={0.9} />
      <text x={toX(100)} y={toY(leverBio(100)) + 13} fontSize={8} fill="#e8c466" textAnchor="middle">
        all levers
      </text>

      {/* axes */}
      <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + ch} stroke="#665e4f" strokeWidth={1} />
      <line x1={PAD.left} y1={PAD.top + ch} x2={PAD.left + cw} y2={PAD.top + ch} stroke="#665e4f" strokeWidth={1} />

      {/* x ticks */}
      {xTicks.map(x => (
        <g key={x}>
          <line x1={toX(x)} y1={PAD.top + ch} x2={toX(x)} y2={PAD.top + ch + 4} stroke="#665e4f" strokeWidth={0.8} />
          <text x={toX(x)} y={PAD.top + ch + 13} fontSize={8} fill="#665e4f" textAnchor="middle">{x}</text>
        </g>
      ))}
      {/* y ticks */}
      {yTicks.map(y => (
        <g key={y}>
          <line x1={PAD.left - 4} y1={toY(y)} x2={PAD.left} y2={toY(y)} stroke="#665e4f" strokeWidth={0.8} />
          <text x={PAD.left - 7} y={toY(y) + 4} fontSize={8} fill="#665e4f" textAnchor="end">{y}</text>
        </g>
      ))}

      {/* axis labels */}
      <text x={PAD.left + cw / 2} y={H - 4} fontSize={8} fill="#665e4f" textAnchor="middle">
        chronological age
      </text>
      <text
        x={10} y={PAD.top + ch / 2}
        fontSize={8} fill="#665e4f" textAnchor="middle"
        transform={`rotate(-90, 10, ${PAD.top + ch / 2})`}
      >
        biological age
      </text>
    </svg>
  );
}

/* ── Main export ───────────────────────────────────────────── */
export default function RegenerationLab() {
  const defaultIdx = LONGEVITY_LEVERS.findIndex(l => l.key === "senolytics");
  const [selIdx, setSelIdx] = useState(defaultIdx >= 0 ? defaultIdx : 3);
  const { lang } = useLang();

  const lever = LONGEVITY_LEVERS[selIdx];

  /* group levers by tier */
  const byTier: Record<number, typeof LONGEVITY_LEVERS> = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  LONGEVITY_LEVERS.forEach(l => { byTier[l.tier]?.push(l); });

  /* resolve target hallmark name */
  const targetHallmark = AGING_HALLMARKS.find(h => h.key === lever.target);
  const targetLabel = targetHallmark
    ? lang === "zh" ? targetHallmark.name.zh : targetHallmark.name.en
    : lever.target === "all" ? (lang === "zh" ? "所有标志" : "all hallmarks") : lever.target;

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">

      {/* ── PART A: Tier Ladder ─────────────────────────────── */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-vital-300 tracking-wide">
            <T v={{ en: "Ten Levers Against Aging", zh: "对抗衰老的十根杠杆" }} />
          </h3>
          <p className="text-sm text-ghost-300/70">
            <T v={{
              en: "Each lever pulls on a different mechanism. Together, they bend the trajectory.",
              zh: "每根杠杆作用于不同的机制。叠加起来，它们让轨迹弯折。",
            }} />
          </p>
        </div>

        {/* tier ladder */}
        <div className="space-y-2">
          {[0, 1, 2, 3, 4].map(tier => (
            <div key={tier} className="flex items-start gap-3">
              {/* tier label */}
              <span className="label-mono text-[0.58rem] w-36 shrink-0 pt-1.5 text-ghost-500/70">
                {lang === "zh" ? TIER_LABELS[tier].zh : TIER_LABELS[tier].en}
              </span>
              {/* chips */}
              <div className="flex flex-wrap gap-2">
                {(byTier[tier] ?? []).map(l => {
                  const idx = LONGEVITY_LEVERS.indexOf(l);
                  const active = idx === selIdx;
                  return (
                    <button
                      key={l.key}
                      onClick={() => setSelIdx(idx)}
                      className="px-3 py-1 rounded-full text-xs font-mono tracking-wide transition-all duration-200 border"
                      style={{
                        borderColor: l.accent + (active ? "cc" : "44"),
                        background: active ? l.accent + "28" : l.accent + "0d",
                        color: active ? l.accent : l.accent + "99",
                        boxShadow: active ? `0 0 10px -2px ${l.accent}66` : "none",
                      }}
                    >
                      {l.name[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* detail panel */}
        {lever && (
          <div
            key={lever.key}
            className="rounded-xl border p-5 space-y-3 rise-in"
            style={{ borderColor: lever.accent + "44", background: lever.accent + "0b" }}
          >
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: lever.accent, boxShadow: `0 0 8px ${lever.accent}` }}
              />
              <span className="text-base font-semibold" style={{ color: lever.accent }}>
                <T v={lever.name} />
              </span>
              <span className="label-mono text-[0.58rem] text-vital-400/70 ml-auto">
                <T v={lever.status} />
              </span>
            </div>
            <p className="text-sm text-ghost-300/80 leading-relaxed">
              <T v={lever.mech} />
            </p>
            <div className="flex items-center gap-2 text-xs text-ghost-500">
              <span className="label-mono text-[0.58rem]">
                {lang === "zh" ? "靶点：" : "Targets:"}
              </span>
              <span style={{ color: lever.accent + "cc" }}>{targetLabel}</span>
            </div>
          </div>
        )}
      </div>

      {/* divider */}
      <div className="h-px rule-life opacity-50" />

      {/* ── PART B: Bio-age chart ────────────────────────────── */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-vital-300 tracking-wide">
            <T v={{ en: "Biological Age vs Chronological Age", zh: "生物年龄 vs 历法年龄" }} />
          </h3>
          <div className="flex gap-5 flex-wrap">
            {[
              { color: "#665e4f", label: { en: "Baseline (no intervention)", zh: "基线（无干预）" } },
              { color: "#ff89a4", label: { en: "Current modern", zh: "当前现代" } },
              { color: "#e8c466", label: { en: "With all levers", zh: "使用所有杠杆" } },
            ].map(({ color, label }) => (
              <span key={color} className="flex items-center gap-1.5 text-[0.7rem] text-ghost-500">
                <span className="w-5 h-0.5 rounded-full inline-block" style={{ background: color }} />
                <T v={label} />
              </span>
            ))}
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <BioAgeChart />
        </div>
      </div>

      {/* divider */}
      <div className="h-px rule-life opacity-30" />

      {/* ── PART C: LEV callout ─────────────────────────────── */}
      <p className="text-sm italic text-vital-300/80 text-center px-4 leading-relaxed">
        <T v={{
          en: "\"If progress against aging exceeds one year per calendar year, lifespan stops being finite in the usual sense.\"",
          zh: "\"若每一年的抗衰进步超过一年，寿命便在通常意义上不再有限。\"",
        }} />
      </p>

    </div>
  );
}
