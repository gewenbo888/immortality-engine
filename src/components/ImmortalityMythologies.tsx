"use client";

import { T } from "./lang";
import { IMMORTALITY_TRADITIONS, Tradition } from "./content";

/* ── per-tradition SVG icons (40×40) ────────────────────────────────── */

/** dao: mountain peak with sun rising behind it */
function DaoIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {/* sun circle behind peak */}
      <circle cx="20" cy="18" r="7" stroke={color} strokeWidth="1.2" opacity="0.55" />
      {/* sun rays */}
      <path d="M20 9V6M20 30v3M9 18H6M34 18h3M12 11l-2-2M30 11l2-2M12 25l-2 2M30 25l2 2"
        stroke={color} strokeWidth="1" opacity="0.35" strokeLinecap="round" />
      {/* mountain silhouette */}
      <path d="M2 34 L20 10 L38 34 Z" stroke={color} strokeWidth="1.3" fill="none" opacity="0.8" />
      <path d="M9 34 L20 18 L31 34" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  );
}

/** buddhist: dharma wheel — circle + 8 spokes */
function BuddhistIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="20" cy="20" r="14" stroke={color} strokeWidth="1.3" opacity="0.75" />
      <circle cx="20" cy="20" r="4"  stroke={color} strokeWidth="1.2" opacity="0.9" />
      {/* 8 spokes at 45° increments */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 20 + 4  * Math.cos(rad);
        const y1 = 20 + 4  * Math.sin(rad);
        const x2 = 20 + 14 * Math.cos(rad);
        const y2 = 20 + 14 * Math.sin(rad);
        return (
          <line
            key={deg}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={color} strokeWidth="1" opacity="0.65"
          />
        );
      })}
    </svg>
  );
}

/** egypt: an ankh */
function EgyptIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {/* loop */}
      <ellipse cx="20" cy="14" rx="7" ry="8" stroke={color} strokeWidth="1.4" opacity="0.85" />
      {/* vertical staff below loop */}
      <path d="M20 22v14" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      {/* crossbar */}
      <path d="M12 27h16" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

/** christian: simple cross */
function ChristianIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path d="M20 4v32"  stroke={color} strokeWidth="2"   strokeLinecap="round" opacity="0.85" />
      <path d="M9 15h22" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

/** alchemy: ouroboros snake eating its tail */
function AlchemyIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {/* snake body as thick arc (almost full circle) */}
      <path
        d="M20 5 A15 15 0 1 1 9 29"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* snake head eating tail — small filled oval at gap */}
      <ellipse cx="10.5" cy="30.5" rx="3.5" ry="2.5" fill={color} opacity="0.85" />
      {/* eye dot */}
      <circle cx="8" cy="29" r="0.8" fill="#050a18" opacity="0.9" />
      {/* scale marks */}
      <path d="M26 7l1 2M31 11l2 1M35 17l2 0.5" stroke={color} strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

/** fedorov / Russian Cosmism: rocket + star */
function FedorovIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {/* rocket body */}
      <path d="M20 6 Q16 14 15 24 L20 28 L25 24 Q24 14 20 6Z"
        stroke={color} strokeWidth="1.3" fill="none" opacity="0.85" />
      {/* rocket fins */}
      <path d="M15 24 L11 30 L17 27" stroke={color} strokeWidth="1.1" opacity="0.7" strokeLinejoin="round" />
      <path d="M25 24 L29 30 L23 27" stroke={color} strokeWidth="1.1" opacity="0.7" strokeLinejoin="round" />
      {/* exhaust */}
      <path d="M18 28 Q20 33 20 36 Q20 33 22 28" stroke={color} strokeWidth="1" opacity="0.45" strokeLinecap="round" />
      {/* star */}
      <path d="M34 6 l1.2 3.5 3.5 0.3 -2.7 2.2 0.9 3.5 -3-1.8 -3 1.8 0.9-3.5 -2.7-2.2 3.5-0.3Z"
        fill={color} opacity="0.7" />
    </svg>
  );
}

/** transhuman: stylised brain with circuit traces */
function TranshumanIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {/* brain left hemisphere */}
      <path d="M10 22 Q7 16 10 12 Q13 7 19 8 Q19 18 16 24Z"
        stroke={color} strokeWidth="1.3" fill="none" opacity="0.8" />
      {/* brain right hemisphere */}
      <path d="M30 22 Q33 16 30 12 Q27 7 21 8 Q21 18 24 24Z"
        stroke={color} strokeWidth="1.3" fill="none" opacity="0.8" />
      {/* centre fissure */}
      <path d="M20 8v16" stroke={color} strokeWidth="0.8" opacity="0.4" />
      {/* circuit traces */}
      <path d="M16 24 L14 28 L10 28" stroke={color} strokeWidth="1" opacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 24 L26 28 L30 28" stroke={color} strokeWidth="1" opacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 28 L10 34 M14 34h6 M26 28 L30 34 M26 34h-6" stroke={color} strokeWidth="0.9" opacity="0.5" strokeLinecap="round" />
      {/* circuit node dots */}
      <circle cx="10" cy="28" r="1.2" fill={color} opacity="0.8" />
      <circle cx="30" cy="28" r="1.2" fill={color} opacity="0.8" />
      <circle cx="20" cy="34" r="1.5" fill={color} opacity="0.6" />
    </svg>
  );
}

const TRADITION_ICONS: Record<string, (c: string) => JSX.Element> = {
  dao:       (c) => <DaoIcon       color={c} />,
  buddhist:  (c) => <BuddhistIcon  color={c} />,
  egypt:     (c) => <EgyptIcon     color={c} />,
  christian: (c) => <ChristianIcon color={c} />,
  alchemy:   (c) => <AlchemyIcon   color={c} />,
  fedorov:   (c) => <FedorovIcon   color={c} />,
  transhuman:(c) => <TranshumanIcon color={c} />,
};

/* ── substrate map footer SVG ─────────────────────────────────────────── */
function SubstrateMap() {
  const nodes = [
    { label: { en: "Body", zh: "身体" },      x: 30,  icon: "body" },
    { label: { en: "Soul", zh: "灵魂" },       x: 110, icon: "soul" },
    { label: { en: "Preserved", zh: "保存体" }, x: 190, icon: "cryo" },
    { label: { en: "Digital", zh: "数字" },    x: 270, icon: "digital" },
  ];
  const arrowY = 28;
  const nodeY  = 28;
  const accentColor = "#e8c466";

  return (
    <svg
      viewBox="0 0 300 60"
      width="100%"
      height="60"
      aria-hidden
      style={{ maxWidth: 340 }}
    >
      {/* arrows between nodes */}
      {[80, 160, 240].map((x) => (
        <g key={x}>
          <line x1={x - 12} y1={arrowY} x2={x + 12} y2={arrowY}
            stroke={accentColor} strokeWidth="1" opacity="0.45" />
          <path d={`M${x + 7} ${arrowY - 4} L${x + 12} ${arrowY} L${x + 7} ${arrowY + 4}`}
            stroke={accentColor} strokeWidth="1" fill="none" opacity="0.45" />
        </g>
      ))}

      {nodes.map(({ x, icon, label }) => (
        <g key={icon}>
          {/* node circle */}
          <circle cx={x} cy={nodeY} r="11"
            stroke={accentColor} strokeWidth="1.1" fill="none" opacity="0.5" />
          {/* icon glyph */}
          {icon === "body"    && <path d={`M${x} ${nodeY - 6} l0 12M${x - 4} ${nodeY - 1}h8`} stroke={accentColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />}
          {icon === "soul"    && <path d={`M${x - 4} ${nodeY + 2} Q${x} ${nodeY - 7} ${x + 4} ${nodeY + 2} Q${x} ${nodeY + 5} ${x - 4} ${nodeY + 2}Z`} stroke={accentColor} strokeWidth="1" fill="none" opacity="0.8" />}
          {icon === "cryo"    && <path d={`M${x} ${nodeY - 7} L${x} ${nodeY + 7}M${x - 6} ${nodeY - 3} L${x + 6} ${nodeY + 3}M${x - 6} ${nodeY + 3} L${x + 6} ${nodeY - 3}`} stroke={accentColor} strokeWidth="1" opacity="0.8" />}
          {icon === "digital" && (
            <>
              <rect x={x - 5} y={nodeY - 5} width="10" height="8" rx="1.5" stroke={accentColor} strokeWidth="1" fill="none" opacity="0.8" />
              <path d={`M${x - 2} ${nodeY + 3} l0 4M${x + 2} ${nodeY + 3} l0 4M${x - 4} ${nodeY + 7} h8`} stroke={accentColor} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            </>
          )}
          {/* label below */}
          <text x={x} y={nodeY + 20} textAnchor="middle" fontSize="7"
            fill={accentColor} opacity="0.65" fontFamily="'JetBrains Mono', monospace">
            {label.en}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════════════ */
export default function ImmortalityMythologies() {
  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-7">
      {/* section label */}
      <div className="label-mono text-ghost-500">
        <T v={{ en: "Section 08", zh: "第 08 节" }} />
      </div>

      {/* heading */}
      <div>
        <h2 className="display text-xl text-vital-300 md:text-2xl leading-snug">
          <T v={{
            en: "Every Civilization Has Tried to Write a Way Through",
            zh: "每一种文明都曾试图写下一条穿过它的路",
          }} />
        </h2>
        <p className="mt-2 text-sm text-ghost-300 italic">
          <T v={{
            en: "Seven dialects of the same ancient question.",
            zh: "同一个古老问题的七种方言。",
          }} />
        </p>
      </div>

      {/* 7-card grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {IMMORTALITY_TRADITIONS.map((t: Tradition) => {
          const iconFn = TRADITION_ICONS[t.key];
          return (
            <div
              key={t.key}
              className="relative rounded-xl border bg-void-900/60 p-5 transition-all duration-200 hover:bg-void-800/50"
              style={{ borderColor: t.accent + "4d" /* ~30% opacity */ }}
            >
              {/* top accent strip */}
              <div
                className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl"
                style={{ background: t.accent, opacity: 0.7 }}
              />

              {/* icon at top-right */}
              <div className="absolute top-3 right-3 opacity-80">
                {iconFn ? iconFn(t.accent) : null}
              </div>

              {/* region badge */}
              <span
                className="label-mono inline-block rounded-full px-2 py-0.5 text-[0.55rem] mb-2"
                style={{
                  background: t.accent + "22",
                  color: t.accent,
                  borderColor: t.accent + "55",
                  border: "1px solid",
                }}
              >
                <T v={t.region} />
              </span>

              {/* tradition name */}
              <h3
                className="text-base font-bold leading-snug mb-3 pr-10"
                style={{ color: t.accent }}
              >
                <T v={t.name} />
              </h3>

              {/* how */}
              <div className="mb-1.5 text-xs leading-relaxed text-ghost-200">
                <span className="label-mono mr-1 text-[0.53rem] text-ghost-500">
                  <T v={{ en: "How:", zh: "如何：" }} />
                </span>
                <T v={t.how} />
              </div>

              {/* substrate */}
              <div className="mb-1.5 text-xs leading-relaxed" style={{ color: t.accent, opacity: 0.85 }}>
                <span className="label-mono mr-1 text-[0.53rem]" style={{ color: t.accent }}>
                  <T v={{ en: "Substrate:", zh: "载体：" }} />
                </span>
                <T v={t.substrate} />
              </div>

              {/* thread */}
              <div className="text-xs italic leading-relaxed text-ghost-400">
                <span className="label-mono mr-1 text-[0.53rem] not-italic text-ghost-500">
                  <T v={{ en: "Thread:", zh: "线索：" }} />
                </span>
                <T v={t.thread} />
              </div>
            </div>
          );
        })}
      </div>

      {/* summary footer: substrate map */}
      <div className="rounded-xl border border-vital-500/15 bg-vital-500/5 px-5 py-5 space-y-4">
        <div className="label-mono text-[0.6rem] text-ghost-500 mb-1">
          <T v={{ en: "Map of Substrates", zh: "载体图谱" }} />
        </div>

        <div className="flex justify-center">
          <SubstrateMap />
        </div>

        <p className="text-xs italic text-center leading-relaxed text-vital-400">
          <T v={{
            en: "\"Modern transhumanism is the oldest myth's newest dialect — now with engineering.\"",
            zh: "\"现代超人类主义，是最古老神话的最新方言——这次配有工程。\"",
          }} />
        </p>
      </div>
    </div>
  );
}
