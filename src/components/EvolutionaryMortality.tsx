"use client";

import { useState } from "react";
import { ORGANISM_LIFESPANS, EVOLUTION_TRADEOFFS } from "./content";
import { T, useLang } from "./lang";

/* ─── log-scale bar geometry ─────────────────────────────── */
const LOG_MIN = Math.log10(0.001);   // below mayfly
const LOG_MAX = Math.log10(99999);   // above turritopsis

function logFraction(years: number): number {
  return (Math.log10(Math.max(years, 0.0001)) - LOG_MIN) / (LOG_MAX - LOG_MIN);
}

function fmtYears(y: number): string {
  if (y >= 9000) return "∞ (reset)";
  if (y >= 1000) return y.toLocaleString() + " yr";
  if (y >= 1)    return y + " yr";
  // sub-year: convert to days
  const days = Math.round(y * 365);
  return days + (days === 1 ? " day" : " days");
}

/* ─── Lemniscate SVG glyph ───────────────────────────────── */
function Lemniscate() {
  // ∞ drawn as a parametric path at small scale
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const θ = (i / 120) * 2 * Math.PI;
    const denom = Math.sin(θ) ** 2 + 1;
    const x = 18 + (14 * Math.cos(θ)) / denom;
    const y = 10 + (7 * Math.sin(θ) * Math.cos(θ)) / denom;
    pts.push(i === 0 ? `M${x},${y}` : `L${x},${y}`);
  }
  return (
    <svg width="36" height="20" viewBox="0 0 36 20" aria-hidden="true">
      <path
        d={pts.join(" ") + "Z"}
        fill="none"
        stroke="#e8c466"
        strokeWidth="1.8"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* ─── Panel A — Lifespan bar chart ─────────────────────── */
function LifespanChart() {
  const [sel, setSel] = useState(3); // default: human
  const { lang } = useLang();

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-vital-300 tracking-wide leading-snug">
        <T v={{ en: "Lifespan Is a Knob Evolution Turned", zh: "寿命是进化拧过的一颗旋钮" }} />
      </h4>

      <div className="space-y-1.5">
        {ORGANISM_LIFESPANS.map((org, idx) => {
          const frac  = logFraction(org.lifespan);
          const isSel = sel === idx;

          return (
            <div key={org.key}>
              {/* row */}
              <button
                type="button"
                onClick={() => setSel(isSel ? -1 : idx)}
                className={[
                  "w-full text-left rounded-lg px-3 py-2 transition-all duration-200 group",
                  "border-l-2",
                  isSel
                    ? "border-vital-400 bg-vital-500/8"
                    : "border-transparent hover:border-vital-500/40 hover:bg-void-800/60",
                ].join(" ")}
              >
                <div className="flex items-center gap-2">
                  {/* label */}
                  <span
                    className={[
                      "w-28 flex-shrink-0 text-xs font-medium truncate",
                      isSel ? "text-vital-300" : "text-ghost-200 group-hover:text-vital-400",
                    ].join(" ")}
                  >
                    <T v={org.name} />
                  </span>

                  {/* bar track */}
                  <div className="flex-1 relative h-4 flex items-center">
                    <div className="absolute inset-y-0 left-0 right-0 rounded-full bg-void-800/80" />
                    {/* filled bar */}
                    <div
                      className="relative h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(frac * 100, 2)}%`,
                        background: `linear-gradient(90deg, ${org.accent}99, ${org.accent})`,
                        boxShadow: isSel ? `0 0 10px ${org.accent}88` : undefined,
                      }}
                    >
                      {/* endcap dot */}
                      <span
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full border border-void-900"
                        style={{
                          background: org.accent,
                          boxShadow: `0 0 6px ${org.accent}`,
                        }}
                      />
                    </div>
                  </div>

                  {/* year readout */}
                  <span className="w-20 flex-shrink-0 text-right font-mono text-[0.68rem] text-vital-300/80 tabular-nums">
                    {fmtYears(org.lifespan)}
                  </span>
                </div>

                {/* strategy label */}
                <div className="mt-0.5 pl-[7.5rem] text-[0.65rem] font-mono tracking-wider uppercase"
                  style={{ color: org.accent + "99" }}>
                  <T v={org.strategy} />
                </div>
              </button>

              {/* expanded note */}
              {isSel && (
                <div
                  className="mx-3 mb-1 px-3 py-2 rounded-b-lg text-xs text-ghost-300 leading-relaxed
                             border-l-2 border-b border-r"
                  style={{
                    borderColor: org.accent + "33",
                    background: org.accent + "08",
                  }}
                >
                  <T v={org.note} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* x-axis label */}
      <div className="flex justify-between text-[0.6rem] font-mono text-ghost-500 px-3 pt-1">
        <span>{lang === "zh" ? "← 更短" : "← shorter"}</span>
        <span className="text-vital-500/50">log scale</span>
        <span>{lang === "zh" ? "更长 →" : "longer →"}</span>
      </div>
    </div>
  );
}

/* ─── Panel B — Evolution tradeoffs table ───────────────── */
function TradeoffTable() {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-vital-300 tracking-wide leading-snug">
        <T v={{ en: "Why Selection Often Chooses Turnover", zh: "为何选择常常偏好轮替" }} />
      </h4>

      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr>
              <th className="w-28 pb-2 text-left font-mono text-[0.65rem] uppercase tracking-wider text-vital-400/60">
                <T v={{ en: "Dimension", zh: "维度" }} />
              </th>
              {/* center lemniscate column */}
              <th className="w-6" />
              <th className="pb-2 text-center font-semibold text-pulse-400">
                <T v={{ en: "Sprint (turnover)", zh: "冲刺（轮替）" }} />
              </th>
              <th className="w-4" />
              <th className="pb-2 text-center font-semibold text-clinical-400">
                <T v={{ en: "Slow (long life)", zh: "缓慢（长寿）" }} />
              </th>
            </tr>
          </thead>
          <tbody>
            {EVOLUTION_TRADEOFFS.map((td, i) => (
              <tr
                key={td.name.en}
                className={i % 2 === 0 ? "bg-void-800/30" : ""}
              >
                {/* row header */}
                <td className="py-2.5 pr-2 font-semibold text-vital-400/80 align-top">
                  <T v={td.name} />
                </td>

                {/* lemniscate divider — only in the first row */}
                <td className="relative align-middle" rowSpan={EVOLUTION_TRADEOFFS.length}>
                  {i === 0 && (
                    <div className="flex flex-col items-center justify-center h-full gap-1"
                         style={{ paddingTop: "0.5rem" }}>
                      <div className="w-px flex-1 bg-vital-500/15" />
                      <Lemniscate />
                      <div className="w-px flex-1 bg-vital-500/15" />
                    </div>
                  )}
                </td>

                {/* sprint cell */}
                <td className="py-2.5 px-3 text-center text-pulse-300/90 leading-snug align-top">
                  <T v={td.sprint} />
                </td>

                <td className="w-4" />

                {/* slow cell */}
                <td className="py-2.5 px-3 text-center text-clinical-300/90 leading-snug align-top">
                  <T v={td.slow} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Main export ────────────────────────────────────────── */
export default function EvolutionaryMortality() {
  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">

      {/* ── Panel A ── */}
      <LifespanChart />

      {/* divider */}
      <div className="border-t border-vital-500/10" />

      {/* ── Panel B ── */}
      <TradeoffTable />

      {/* closing caption */}
      <p className="text-center text-xs text-vital-300/60 italic px-2 leading-relaxed">
        <T
          v={{
            en: '"Aging is not blocked by physics. Only by selection — and engineering can argue with selection."',
            zh: '"阻挡永生的并非物理，而是选择——而工程可以与选择争辩。"',
          }}
        />
      </p>
    </div>
  );
}
