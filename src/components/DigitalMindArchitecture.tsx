"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { UPLOAD_PATHS, DIGITAL_STACK, UploadPath, DigitalLayer } from "./content";

/* ── tiny SVG icons per upload path ──────────────────────────────────── */
function SimulationIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <ellipse cx="20" cy="18" rx="11" ry="9" stroke="#5ddcff" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.7" />
      <ellipse cx="20" cy="18" rx="6" ry="5" stroke="#5ddcff" strokeWidth="1" opacity="0.45" />
      <path d="M20 27v5" stroke="#5ddcff" strokeWidth="1.2" opacity="0.5" />
      <path d="M16 32h8" stroke="#5ddcff" strokeWidth="1.2" opacity="0.5" />
      <circle cx="20" cy="18" r="2" fill="#5ddcff" opacity="0.6" />
    </svg>
  );
}

function DestructiveIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <ellipse cx="14" cy="18" rx="8" ry="7" stroke="#9986ff" strokeWidth="1.4" opacity="0.8" />
      <path d="M22 14l6-2M22 18h7M22 22l6 2" stroke="#9986ff" strokeWidth="1.2" opacity="0.7" strokeLinecap="round" />
      <path d="M14 13l0 3M11 15l3-2 3 2" stroke="#9986ff" strokeWidth="1" opacity="0.5" />
      <line x1="9" y1="16" x2="19" y2="16" stroke="#9986ff" strokeWidth="0.8" strokeDasharray="1.5 1.5" opacity="0.4" />
      <line x1="9" y1="18" x2="19" y2="18" stroke="#9986ff" strokeWidth="0.8" strokeDasharray="1.5 1.5" opacity="0.3" />
      <line x1="9" y1="20" x2="19" y2="20" stroke="#9986ff" strokeWidth="0.8" strokeDasharray="1.5 1.5" opacity="0.2" />
    </svg>
  );
}

function BranchingIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <ellipse cx="20" cy="14" rx="9" ry="7" stroke="#ff89a4" strokeWidth="1.4" opacity="0.8" />
      <path d="M20 21v3" stroke="#ff89a4" strokeWidth="1.2" />
      <path d="M20 24l-7 6" stroke="#ff89a4" strokeWidth="1.2" />
      <path d="M20 24l7 6" stroke="#ff89a4" strokeWidth="1.2" />
      <ellipse cx="13" cy="33" rx="4" ry="3" stroke="#ff89a4" strokeWidth="1.1" opacity="0.7" />
      <ellipse cx="27" cy="33" rx="4" ry="3" stroke="#ff89a4" strokeWidth="1.1" opacity="0.7" />
    </svg>
  );
}

function GradualIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <ellipse cx="20" cy="20" rx="11" ry="9" stroke="#4be3a3" strokeWidth="1.4" opacity="0.6" />
      <circle cx="14" cy="18" r="2" fill="#4be3a3" opacity="0.8" />
      <circle cx="20" cy="15" r="2" fill="#4be3a3" opacity="0.8" />
      <circle cx="26" cy="18" r="2" stroke="#4be3a3" strokeWidth="1.2" opacity="0.5" />
      <rect x="24" y="21" width="5" height="4" rx="1" stroke="#4be3a3" strokeWidth="1" opacity="0.7" />
      <rect x="16" y="22" width="5" height="4" rx="1" fill="#4be3a3" fillOpacity="0.25" stroke="#4be3a3" strokeWidth="1" opacity="0.7" />
      <path d="M14 20v2M20 17v2" stroke="#4be3a3" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

function HybridIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <ellipse cx="16" cy="20" rx="9" ry="8" stroke="#f3d77c" strokeWidth="1.4" opacity="0.75" />
      <rect x="20" y="14" width="10" height="12" rx="2" stroke="#f3d77c" strokeWidth="1.3" opacity="0.75" />
      <ellipse cx="16" cy="20" rx="4" ry="4" fill="#f3d77c" fillOpacity="0.1" />
      <rect x="22" y="17" width="6" height="6" rx="1" fill="#f3d77c" fillOpacity="0.15" />
      <path d="M22 20h-4" stroke="#f3d77c" strokeWidth="1" strokeDasharray="1.5 1" opacity="0.6" />
    </svg>
  );
}

const PATH_ICONS = [SimulationIcon, DestructiveIcon, BranchingIcon, GradualIcon, HybridIcon];

/* ── stack layer icons ────────────────────────────────────────────────── */
function SensorsIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M4 14 Q7 8 14 8 Q21 8 24 14 Q21 20 14 20 Q7 20 4 14Z" stroke={color} strokeWidth="1.3" opacity="0.8" />
      <path d="M2 14 Q7 4 14 4 Q21 4 26 14" stroke={color} strokeWidth="0.9" opacity="0.4" strokeDasharray="2 1.5" />
      <circle cx="14" cy="14" r="2.5" fill={color} opacity="0.7" />
    </svg>
  );
}

function ConnectomeIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="8" cy="10" r="2" fill={color} opacity="0.8" />
      <circle cx="20" cy="8" r="2" fill={color} opacity="0.8" />
      <circle cx="22" cy="20" r="2" fill={color} opacity="0.8" />
      <circle cx="6" cy="20" r="2" fill={color} opacity="0.8" />
      <circle cx="14" cy="15" r="2.5" fill={color} opacity="0.65" />
      <line x1="8" y1="10" x2="14" y2="15" stroke={color} strokeWidth="0.9" opacity="0.5" />
      <line x1="20" y1="8" x2="14" y2="15" stroke={color} strokeWidth="0.9" opacity="0.5" />
      <line x1="22" y1="20" x2="14" y2="15" stroke={color} strokeWidth="0.9" opacity="0.5" />
      <line x1="6" y1="20" x2="14" y2="15" stroke={color} strokeWidth="0.9" opacity="0.5" />
      <line x1="8" y1="10" x2="20" y2="8" stroke={color} strokeWidth="0.7" opacity="0.3" />
      <line x1="20" y1="8" x2="22" y2="20" stroke={color} strokeWidth="0.7" opacity="0.3" />
    </svg>
  );
}

function NeuralModelIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <ellipse cx="14" cy="13" rx="10" ry="8" stroke={color} strokeWidth="1.2" opacity="0.7" />
      <path d="M8 10h2M12 8h2M16 8h2M20 11h1" stroke={color} strokeWidth="1" opacity="0.5" strokeLinecap="round" />
      <rect x="10" y="17" width="8" height="3" rx="1" stroke={color} strokeWidth="1" opacity="0.6" />
      <path d="M12 17v-2M16 17v-2" stroke={color} strokeWidth="0.9" opacity="0.4" />
    </svg>
  );
}

function EmbodimentIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="14" cy="7" r="3" stroke={color} strokeWidth="1.2" opacity="0.8" />
      <path d="M14 10v9" stroke={color} strokeWidth="1.3" opacity="0.8" />
      <path d="M9 13h10" stroke={color} strokeWidth="1.2" opacity="0.7" />
      <path d="M14 19l-4 5M14 19l4 5" stroke={color} strokeWidth="1.2" opacity="0.7" />
    </svg>
  );
}

function IdentityIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <rect x="4" y="8" width="20" height="14" rx="2" stroke={color} strokeWidth="1.2" opacity="0.8" />
      <circle cx="10" cy="15" r="3" stroke={color} strokeWidth="1" opacity="0.7" />
      <path d="M16 12h5M16 15h5M16 18h3" stroke={color} strokeWidth="1" opacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

const STACK_ICONS = [SensorsIcon, ConnectomeIcon, NeuralModelIcon, EmbodimentIcon, IdentityIcon];
const STACK_COLORS = ["#5ddcff", "#9986ff", "#f3d77c", "#4be3a3", "#ff89a4"];
const STACK_COLOR_CLASSES = [
  { border: "border-clinical-500/40", text: "text-clinical-400", bg: "bg-clinical-500/10" },
  { border: "border-neuro-500/40", text: "text-neuro-400", bg: "bg-neuro-500/10" },
  { border: "border-vital-500/40", text: "text-vital-400", bg: "bg-vital-500/10" },
  { border: "border-bio-500/40", text: "text-bio-400", bg: "bg-bio-500/10" },
  { border: "border-pulse-500/40", text: "text-pulse-400", bg: "bg-pulse-500/10" },
];

/* ── signal pulse animation ───────────────────────────────────────────── */
function SignalPulse() {
  return (
    <div className="absolute inset-y-0 left-[1.6rem] w-px" aria-hidden>
      <style>{`
        @keyframes signal-travel {
          0%   { top: 100%; opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { top: 0%;   opacity: 0; }
        }
        .signal-dot {
          position: absolute;
          left: -3px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #e8c466;
          box-shadow: 0 0 10px 3px rgba(232,196,102,0.65);
          animation: signal-travel 2.4s cubic-bezier(0.4,0,0.2,1) infinite;
          animation-delay: 0s;
        }
        .signal-pulse-wrapper {
          animation-duration: 3s;
        }
      `}</style>
      <div className="h-full w-px bg-gradient-to-t from-vital-500/8 via-vital-500/30 to-vital-500/8" />
      <div className="signal-dot" style={{ animationDelay: "0s" }} />
      <div className="signal-dot" style={{ animationDelay: "1.5s", opacity: 0 }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════ */
export default function DigitalMindArchitecture() {
  const [active, setActive] = useState(3);
  const { lang } = useLang();

  return (
    <div className="space-y-6">
      {/* ── PART 1: Paths ────────────────────────────────────────────── */}
      <div className="holo rounded-2xl p-6">
        {/* heading */}
        <div className="label-mono mb-1">
          <T v={{ en: "Section 06", zh: "第 06 节" }} />
        </div>
        <h2 className="display text-xl text-vital-300 md:text-2xl">
          <T v={{ en: "Five Paths to a Digital Mind", zh: "通往数字心智的五条路径" }} />
        </h2>
        <p className="mt-1.5 text-sm text-ghost-300">
          <T v={{ en: "Each path bets something different on what 'you' actually is.", zh: "每条路径都对「你究竟是什么」下了不同的赌注。" }} />
        </p>

        {/* 5-card grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
          {UPLOAD_PATHS.map((path: UploadPath, i: number) => {
            const isActive = active === i;
            const Icon = PATH_ICONS[i];
            return (
              <button
                key={path.key}
                onClick={() => setActive(i)}
                className={[
                  "group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-300",
                  isActive
                    ? "border-vital-500/70 bg-void-800/70 shadow-glow"
                    : "border-ghost-700/20 bg-void-900/40 hover:border-ghost-700/40 hover:bg-void-800/40",
                ].join(" ")}
                aria-pressed={isActive}
              >
                {/* accent strip */}
                <div
                  className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl opacity-80 transition-opacity"
                  style={{ background: path.accent, opacity: isActive ? 1 : 0.4 }}
                />

                {/* number + icon */}
                <div className="mt-1 flex w-full items-center justify-between">
                  <span className="label-mono text-[0.55rem]" style={{ color: path.accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`transition-opacity ${isActive ? "opacity-100" : "opacity-55 group-hover:opacity-80"}`}>
                    <Icon />
                  </div>
                </div>

                {/* name */}
                <div
                  className="mt-2 text-sm font-semibold leading-tight transition-colors"
                  style={{ color: isActive ? path.accent : "#cfc5ab" }}
                >
                  <T v={path.name} />
                </div>

                {/* how */}
                <div className="mt-2.5 text-xs text-ghost-300 leading-relaxed">
                  <span className="label-mono mr-1 text-[0.5rem] text-ghost-500">
                    {lang === "zh" ? "方式" : "How"}
                  </span>
                  <T v={path.how} />
                </div>

                {/* preserves */}
                <div className="mt-2 text-xs leading-relaxed" style={{ color: path.accent, opacity: 0.85 }}>
                  <span className="label-mono mr-1 text-[0.5rem]" style={{ color: path.accent }}>
                    {lang === "zh" ? "保存" : "Keeps"}
                  </span>
                  <T v={path.preserves} />
                </div>

                {/* problem */}
                <div className="mt-2 text-xs text-pulse-300 leading-relaxed">
                  <span className="label-mono mr-1 text-[0.5rem] text-pulse-400">
                    {lang === "zh" ? "难题" : "Problem"}
                  </span>
                  <T v={path.problem} />
                </div>
              </button>
            );
          })}
        </div>

        {/* synthesis paragraph */}
        <div className="mt-5 rounded-lg border border-vital-500/20 bg-vital-500/5 px-5 py-3">
          <p className="text-sm text-vital-300 leading-relaxed">
            <T v={{ en: "The deeper question is not which path works, but what you mean by 'survives'.", zh: "更深的问题不是哪条路径有效，而是「幸存」意味着什么。" }} />
          </p>
        </div>
      </div>

      {/* ── PART 2: Stack ────────────────────────────────────────────── */}
      <div className="holo rounded-2xl p-6">
        <div className="label-mono mb-1">
          <T v={{ en: "Architecture", zh: "架构" }} />
        </div>
        <h2 className="display text-xl text-vital-300 md:text-2xl">
          <T v={{ en: "The Digital Mind Stack", zh: "数字心智堆栈" }} />
        </h2>
        <p className="mt-1.5 text-sm text-ghost-300">
          <T v={{ en: "Five layers any working upload would have to compose.", zh: "任何能运行的上载，都须由这五层构成。" }} />
        </p>

        {/* layers */}
        <div className="relative mt-6">
          <SignalPulse />

          <div className="space-y-0">
            {DIGITAL_STACK.map((layer: DigitalLayer, i: number) => {
              const num = i + 1;
              const color = STACK_COLORS[i];
              const cls = STACK_COLOR_CLASSES[i];
              const Icon = STACK_ICONS[i];
              const isLast = i === DIGITAL_STACK.length - 1;

              return (
                <div key={i} className="relative">
                  {/* connector line between layers */}
                  {!isLast && (
                    <div className="absolute left-[1.65rem] top-full z-10 h-4 w-px bg-gradient-to-b from-ghost-700/30 to-ghost-700/10" />
                  )}

                  <div
                    className={[
                      "relative flex items-center gap-4 rounded-xl border p-4 transition-all duration-200",
                      cls.border,
                      cls.bg,
                    ].join(" ")}
                  >
                    {/* layer number circle */}
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-mono font-semibold"
                      style={{ borderColor: color + "60", color }}
                    >
                      {String(num).padStart(2, "0")}
                    </div>

                    {/* text */}
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm font-semibold leading-snug ${cls.text}`}>
                        <T v={layer.name} />
                      </div>
                      <div className="mt-0.5 text-xs text-ghost-300 leading-relaxed">
                        <T v={layer.role} />
                      </div>
                    </div>

                    {/* icon */}
                    <div className="shrink-0 opacity-75">
                      <Icon color={color} />
                    </div>
                  </div>

                  {/* spacer for connector */}
                  {!isLast && <div className="h-4" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* caption */}
        <p className="mt-6 text-center text-xs text-ghost-500 leading-relaxed">
          <T v={{ en: "A copy that runs is not yet a person. A person is a copy that runs and continues.", zh: "一份运行起来的拷贝，尚不是一个人。一个人，是一份运行起来并延续着的拷贝。" }} />
        </p>
      </div>
    </div>
  );
}
