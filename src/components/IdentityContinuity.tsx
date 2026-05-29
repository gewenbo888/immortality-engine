"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { IDENTITY_SCENARIOS, IDENTITY_VIEWS, Scenario, IdentityView } from "./content";

/* ── accent maps ──────────────────────────────────────────────────────── */
const VIEW_STYLES: Record<
  string,
  { border: string; text: string; bg: string; badge: string; hex: string }
> = {
  biological: {
    border: "border-pulse-500/50",
    text: "text-pulse-400",
    bg: "bg-pulse-500/10",
    badge: "bg-pulse-500/20 text-pulse-300",
    hex: "#ff89a4",
  },
  pattern: {
    border: "border-vital-500/50",
    text: "text-vital-400",
    bg: "bg-vital-500/10",
    badge: "bg-vital-500/20 text-vital-300",
    hex: "#f3d77c",
  },
  bundle: {
    border: "border-neuro-500/50",
    text: "text-neuro-400",
    bg: "bg-neuro-500/10",
    badge: "bg-neuro-500/20 text-neuro-300",
    hex: "#b3a4ff",
  },
};

/* ── badge labels per scenario+view ─────────────────────────────────────
   We pre-encode a short verdict chip (2–3 words) so we never call
   Math.random or derive it at runtime from unknown strings.
   ───────────────────────────────────────────────────────────────────── */
const VERDICT_CHIPS: Record<string, Record<string, { en: string; zh: string }>> = {
  atoms:    { biological: { en: "Same person", zh: "同一个人" }, pattern: { en: "Same person", zh: "同一个人" }, bundle: { en: "Same person", zh: "同一个人" } },
  sleep:    { biological: { en: "Same person", zh: "同一个人" }, pattern: { en: "Same person", zh: "同一个人" }, bundle: { en: "Same person", zh: "同一个人" } },
  cryo:     { biological: { en: "Unclear", zh: "不明确" },       pattern: { en: "Same person", zh: "同一个人" }, bundle: { en: "Same person", zh: "同一个人" } },
  upload:   { biological: { en: "You die", zh: "你已死" },       pattern: { en: "You survive", zh: "你幸存" },   bundle: { en: "Probably you", zh: "大概是你" } },
  copy:     { biological: { en: "Original only", zh: "仅原版" },  pattern: { en: "Two of you", zh: "两个你" },   bundle: { en: "Ill-posed", zh: "提法不良" } },
  gradual:  { biological: { en: "Slowly cease", zh: "缓慢消逝" }, pattern: { en: "Continuous", zh: "持续存在" }, bundle: { en: "Continuous", zh: "持续存在" } },
};

/* ── icons ───────────────────────────────────────────────────────────── */

/** Heartbeat line — biological view */
function HeartbeatIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M2 15h5l2-5 3 9 3-11 2 7h9"
        stroke="#ff89a4"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/** Constellation / neural network — pattern view */
function ConstellationIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="5"  cy="8"  r="2"   fill="#f3d77c" opacity="0.9" />
      <circle cx="22" cy="5"  r="1.5" fill="#f3d77c" opacity="0.75" />
      <circle cx="24" cy="19" r="2"   fill="#f3d77c" opacity="0.85" />
      <circle cx="10" cy="23" r="1.5" fill="#f3d77c" opacity="0.7" />
      <circle cx="16" cy="13" r="2.5" fill="#f3d77c" opacity="0.65" />
      <line x1="5"  y1="8"  x2="16" y2="13" stroke="#f3d77c" strokeWidth="0.8" opacity="0.45" />
      <line x1="22" y1="5"  x2="16" y2="13" stroke="#f3d77c" strokeWidth="0.8" opacity="0.45" />
      <line x1="24" y1="19" x2="16" y2="13" stroke="#f3d77c" strokeWidth="0.8" opacity="0.45" />
      <line x1="10" y1="23" x2="16" y2="13" stroke="#f3d77c" strokeWidth="0.8" opacity="0.45" />
      <line x1="5"  y1="8"  x2="22" y2="5"  stroke="#f3d77c" strokeWidth="0.6" opacity="0.25" />
      <line x1="22" y1="5"  x2="24" y2="19" stroke="#f3d77c" strokeWidth="0.6" opacity="0.25" />
    </svg>
  );
}

/** Knotted chain — bundle view */
function BundleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M4 20 Q8 8 14 14 Q20 20 24 8"
        stroke="#b3a4ff"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <circle cx="4"  cy="20" r="2"   stroke="#b3a4ff" strokeWidth="1" opacity="0.7" />
      <circle cx="14" cy="14" r="2.5" fill="#b3a4ff"   fillOpacity="0.25" stroke="#b3a4ff" strokeWidth="1" opacity="0.8" />
      <circle cx="24" cy="8"  r="2"   stroke="#b3a4ff" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

const VIEW_ICONS = [HeartbeatIcon, ConstellationIcon, BundleIcon];

/* ══════════════════════════════════════════════════════════════════════ */
export default function IdentityContinuity() {
  // default selected scenario: index 3 = "upload"
  const [selected, setSelected] = useState<number>(3);
  const { lang } = useLang();

  const scenario: Scenario = IDENTITY_SCENARIOS[selected];

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">
      {/* section label */}
      <div>
        <div className="label-mono mb-1 text-ghost-500">
          <T v={{ en: "Section 04", zh: "第 04 节" }} />
        </div>
        <h2 className="display text-xl text-vital-300 md:text-2xl">
          <T v={{ en: "Are You Still You?", zh: "你还是你吗？" }} />
        </h2>
      </div>

      {/* ── PANEL A: Three Views ───────────────────────────────────────── */}
      <div>
        <h3 className="label-mono mb-4 text-ghost-300">
          <T v={{ en: "Three Views of What You Are", zh: "关于「你是什么」的三种看法" }} />
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {IDENTITY_VIEWS.map((view: IdentityView, i: number) => {
            const styles = VIEW_STYLES[view.key];
            const Icon = VIEW_ICONS[i];
            return (
              <div
                key={view.key}
                className={[
                  "relative rounded-xl border p-4",
                  styles.border,
                  styles.bg,
                ].join(" ")}
              >
                {/* accent top strip */}
                <div
                  className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl"
                  style={{ background: styles.hex }}
                />
                {/* icon + name row */}
                <div className="flex items-center justify-between mt-1">
                  <span className={`text-sm font-semibold ${styles.text}`}>
                    <T v={view.name} />
                  </span>
                  <Icon />
                </div>
                {/* thesis */}
                <p className="mt-3 text-xs text-ghost-300 leading-relaxed">
                  <T v={view.thesis} />
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── PANEL B: Six Scenarios ─────────────────────────────────────── */}
      <div>
        <h3 className="label-mono mb-4 text-ghost-300">
          <T v={{
            en: "Six Scenarios. Each View Returns a Verdict.",
            zh: "六个情境。每种看法给出一个判决。",
          }} />
        </h3>

        <div className="flex flex-col gap-5 md:flex-row">
          {/* LEFT: scenario list */}
          <div className="md:w-2/5 space-y-1.5 shrink-0">
            {IDENTITY_SCENARIOS.map((s: Scenario, i: number) => {
              const isActive = i === selected;
              return (
                <button
                  key={s.key}
                  onClick={() => setSelected(i)}
                  className={[
                    "w-full rounded-lg border px-4 py-3 text-left transition-all duration-200",
                    isActive
                      ? "border-vital-500/60 bg-vital-500/10 shadow-glow"
                      : "border-ghost-700/20 bg-void-900/50 hover:border-ghost-700/40 hover:bg-void-800/40",
                  ].join(" ")}
                  aria-pressed={isActive}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className="label-mono text-[0.55rem] shrink-0"
                      style={{ color: isActive ? "#f3d77c" : "#665e4f" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? "text-vital-300" : "text-ghost-200"
                      }`}
                    >
                      <T v={s.name} />
                    </span>
                  </div>
                  <p className="mt-0.5 ml-6 text-[0.68rem] italic text-ghost-500 leading-snug line-clamp-2">
                    <T v={s.setup} />
                  </p>
                </button>
              );
            })}
          </div>

          {/* RIGHT: verdict panel */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* scenario setup headline */}
            <p className="text-sm text-vital-300 leading-relaxed font-medium">
              <T v={scenario.setup} />
            </p>

            {/* three verdict cards */}
            <div className="space-y-2.5">
              {IDENTITY_VIEWS.map((view: IdentityView) => {
                const styles = VIEW_STYLES[view.key];
                const chip = VERDICT_CHIPS[scenario.key]?.[view.key];
                const verdictBi =
                  scenario.verdicts[view.key as keyof typeof scenario.verdicts];
                return (
                  <div
                    key={view.key}
                    className={[
                      "rounded-xl border p-4",
                      styles.border,
                      styles.bg,
                    ].join(" ")}
                  >
                    {/* top row: view name + badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className={`label-mono text-[0.6rem] ${styles.text}`}>
                        <T v={view.name} />
                      </span>
                      {chip && (
                        <span
                          className={`label-mono rounded-full px-2 py-0.5 text-[0.55rem] ${styles.badge}`}
                        >
                          {chip[lang]}
                        </span>
                      )}
                    </div>
                    {/* verdict text */}
                    <p className="mt-2 text-xs text-ghost-200 leading-relaxed">
                      <T v={verdictBi} />
                    </p>
                  </div>
                );
              })}
            </div>

            {/* meta quote */}
            <p className="text-xs italic text-ghost-500 leading-relaxed pt-1">
              <T v={{
                en: "\"There may be no fact of the matter. Only what we decide to count.\"",
                zh: "\"也许根本不存在事实。只有我们选择把什么算作什么。\"",
              }} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
