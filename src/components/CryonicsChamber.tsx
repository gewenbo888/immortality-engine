"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CRYONICS_STAGES, CRYONICS_BETS } from "./content";
import { T, useLang } from "./lang";

/* ── thermometer geometry ────────────────────────────────── */
const TH = 340, TX = 32, TW = 10, TTOP = 28, TBOT = 312;
const STAGE_Y = [
  TTOP,
  TTOP + (TBOT - TTOP) * 0.15,
  TTOP + (TBOT - TTOP) * 0.32,
  TTOP + (TBOT - TTOP) * 0.60,
  TBOT,
  TTOP + (TBOT - TTOP) * 0.82,
];
const TLABELS = ["+37 °C", "+4 °C", "−20 °C", "−130 °C", "−196 °C", "+37 °C*"];

/* ── scale icon ──────────────────────────────────────────── */
function ScaleIcon({ a }: { a: string }) {
  return (
    <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <line x1="14" y1="4" x2="14" y2="20" stroke={a} strokeWidth="1.4" opacity="0.7"/>
      <line x1="9" y1="20" x2="19" y2="20" stroke={a} strokeWidth="1.4" opacity="0.7"/>
      <line x1="4" y1="11" x2="24" y2="9" stroke={a} strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M2,15 Q4,17 6,15" stroke={a} strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.8"/>
      <line x1="4" y1="11" x2="4" y2="15" stroke={a} strokeWidth="1.1" opacity="0.7"/>
      <path d="M22,13 Q24,15 26,13" stroke={a} strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.8"/>
      <line x1="24" y1="9" x2="24" y2="13" stroke={a} strokeWidth="1.1" opacity="0.7"/>
    </svg>
  );
}

/* ── thermometer SVG ─────────────────────────────────────── */
function Thermometer({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const GID = "cryo-grad";
  return (
    <svg width="110" height={TH} viewBox={`0 0 110 ${TH}`} className="flex-shrink-0" aria-label="temperature thermometer">
      <defs>
        <linearGradient id={GID} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff89a4" stopOpacity="0.9"/>
          <stop offset="40%" stopColor="#5ddcff" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="#0a2240" stopOpacity="0.95"/>
        </linearGradient>
        <clipPath id="bc"><rect x={TX-TW/2} y={TTOP-4} width={TW} height={TBOT-TTOP+8} rx="5"/></clipPath>
      </defs>
      <rect x={TX-TW/2} y={TTOP-4} width={TW} height={TBOT-TTOP+8} rx="5" fill="#050a18" opacity="0.8"/>
      <rect x={TX-TW/2} y={TTOP-4} width={TW} height={TBOT-TTOP+8} rx="5" fill={`url(#${GID})`} opacity="0.55" clipPath="url(#bc)"/>
      <text x={TX} y={TTOP-12} fontSize="7.5" fontFamily="'JetBrains Mono',monospace" fill="#ff89a4" textAnchor="middle" opacity="0.6">warm</text>
      <text x={TX} y={TBOT+18} fontSize="7.5" fontFamily="'JetBrains Mono',monospace" fill="#5ddcff" textAnchor="middle" opacity="0.6">cryo</text>
      {CRYONICS_STAGES.map((s, i) => {
        const y = STAGE_Y[i], sel = selected === i;
        return (
          <g key={s.key} onClick={() => onSelect(i)} style={{ cursor: "pointer" }}>
            <line x1={TX+TW/2} y1={y} x2={TX+TW/2+14} y2={y} stroke={s.accent} strokeWidth={sel?1.6:1} opacity={sel?1:0.55}/>
            <circle cx={TX} cy={y} r={sel?7:5} fill={s.accent} opacity={sel?1:0.65}
              style={{ filter: sel ? `drop-shadow(0 0 5px ${s.accent})` : undefined }}/>
            <text x={TX+TW/2+18} y={y+4} fontSize="8.5" fontFamily="'JetBrains Mono',monospace"
              fill={sel ? s.accent : "#665e4f"} opacity={sel?1:0.8}>{TLABELS[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── stage detail ────────────────────────────────────────── */
function StageDetail({ index }: { index: number }) {
  const s = CRYONICS_STAGES[index];
  return (
    <div key={s.key} className="flex-1 min-w-0 rounded-xl border p-4 space-y-3 transition-all duration-300"
      style={{ borderColor: s.accent + "44", background: s.accent + "0a" }}>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[0.65rem] tracking-widest text-ghost-500">{String(index+1).padStart(2,"0")}</span>
        <span className="font-semibold text-sm" style={{ color: s.accent }}><T v={s.name}/></span>
      </div>
      <div className="inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[0.68rem] border"
        style={{ borderColor: s.accent+"55", color: s.accent, background: s.accent+"15" }}>
        {TLABELS[index]}
      </div>
      <div className="space-y-1">
        <p className="text-[0.65rem] font-mono uppercase tracking-wider text-ghost-500">
          <T v={{ en: "What happens:", zh: "过程：" }}/>
        </p>
        <p className="text-xs text-ghost-200 leading-relaxed"><T v={s.what}/></p>
      </div>
      <div className="space-y-1">
        <p className="text-[0.65rem] font-mono uppercase tracking-wider text-ghost-500">
          <T v={{ en: "Risk:", zh: "风险：" }}/>
        </p>
        <p className="text-xs text-pulse-300/90 leading-relaxed"><T v={s.risk}/></p>
      </div>
    </div>
  );
}

/* ── Part A — temperature descent ───────────────────────── */
function TemperatureDescent() {
  const [sel, setSel] = useState(3);
  const [playing, setPlay] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageRef = useRef(3);

  const advance = useCallback(() => {
    stageRef.current = (stageRef.current + 1) % CRYONICS_STAGES.length;
    setSel(stageRef.current);
  }, []);

  useEffect(() => {
    if (!playing) { if (timerRef.current) clearTimeout(timerRef.current); return; }
    function sched() {
      const d = stageRef.current === 5 ? 6000 : 4000;
      timerRef.current = setTimeout(() => { advance(); sched(); }, d);
    }
    sched();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [playing, advance]);

  const jump = (i: number) => { setSel(i); stageRef.current = i; };

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-vital-300 tracking-wide">
          <T v={{ en: "The Temperature Descent", zh: "温度的下降" }}/>
        </h4>
        <p className="text-xs text-ghost-500 mt-0.5">
          <T v={{ en: "From legal death to liquid nitrogen — and back, in theory.", zh: "从法律死亡到液氮——以及，理论上，再回来。" }}/>
        </p>
      </div>
      <div className="flex gap-4 items-start">
        <Thermometer selected={sel} onSelect={jump}/>
        <StageDetail index={sel}/>
      </div>
      <div className="flex items-center justify-center gap-2 pt-1">
        {CRYONICS_STAGES.map((s, i) => (
          <button key={s.key} type="button" onClick={() => jump(i)} aria-label={`Stage ${i+1}`}>
            <span className="block rounded-full transition-all duration-200" style={{
              width: sel===i ? "20px" : "8px", height: "8px",
              background: sel===i ? s.accent : s.accent+"44",
              boxShadow: sel===i ? `0 0 6px ${s.accent}` : undefined,
            }}/>
          </button>
        ))}
        <button type="button" onClick={() => setPlay(p => !p)}
          className={["ml-3 px-2.5 py-1 rounded-full text-[0.65rem] font-mono border transition-all",
            playing ? "border-clinical-500/50 text-clinical-400 bg-clinical-500/10"
                    : "border-ghost-500/30 text-ghost-500 hover:border-vital-500/40 hover:text-vital-400"
          ].join(" ")}>
          {playing ? "⏸ pause" : "▶ auto"}
        </button>
      </div>
    </div>
  );
}

/* ── Part B — three bets ─────────────────────────────────── */
function ThreeBets() {
  const { lang } = useLang();
  const ACCENTS = ["#e8c466", "#5ddcff", "#4be3a3"];
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-vital-300 tracking-wide">
        <T v={{ en: "The Three Bets Cryonics Makes", zh: "冷冻保存所下的三个赌注" }}/>
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {CRYONICS_BETS.map((bet, i) => {
          const a = ACCENTS[i];
          return (
            <div key={bet.name.en} className="rounded-xl border p-4 space-y-2.5 flex flex-col"
              style={{ borderColor: a+"33", background: a+"07" }}>
              <ScaleIcon a={a}/>
              <p className="font-semibold text-xs leading-snug" style={{ color: a }}>
                <T v={bet.name}/>
              </p>
              <div>
                <p className="text-[0.62rem] font-mono uppercase tracking-wider text-bio-400/70 mb-1">
                  {lang === "zh" ? "支持：" : "For:"}
                </p>
                <p className="text-[0.72rem] text-bio-300/90 leading-relaxed"><T v={bet.pro}/></p>
              </div>
              <div>
                <p className="text-[0.62rem] font-mono uppercase tracking-wider text-pulse-400/70 mb-1">
                  {lang === "zh" ? "反对：" : "Against:"}
                </p>
                <p className="text-[0.72rem] text-pulse-300/90 leading-relaxed"><T v={bet.con}/></p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export default function CryonicsChamber() {
  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">
      <TemperatureDescent/>
      <div className="border-t border-clinical-500/10"/>
      <ThreeBets/>
      <p className="text-center text-xs text-vital-300/60 italic px-2 leading-relaxed">
        <T v={{
          en: '"Cryonics is a quiet bet that irreversibility is, sometimes, just a limit of current technique."',
          zh: '"冷冻保存是一次安静的下注，押的是：「不可逆」有时只是当前技术的一个上限。"',
        }}/>
      </p>
    </div>
  );
}
