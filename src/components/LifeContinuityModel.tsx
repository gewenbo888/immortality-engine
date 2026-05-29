"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { CAPACITIES, PROFILES, Capacity } from "./content";

type ProfileKey = "biological" | "engineered" | "digital";

/* ── palette per profile ─────────────────────────────────────── */
const COLORS: Record<ProfileKey, { stroke: string; fill: string; dot: string }> = {
  biological: { stroke: "#ff89a4", fill: "rgba(255,137,164,0.18)", dot: "#ff89a4" },
  engineered: { stroke: "#f3d77c", fill: "rgba(243,215,124,0.18)", dot: "#f3d77c" },
  digital:    { stroke: "#9986ff", fill: "rgba(153,134,255,0.18)", dot: "#9986ff" },
};

/* ── radar geometry ──────────────────────────────────────────── */
const N = 8;
const CX = 160;
const CY = 160;
const R  = 130;
const LABEL_R = 148;

function axisAngle(i: number): number {
  // start at top (-90°) and go clockwise
  return ((i * (360 / N)) - 90) * (Math.PI / 180);
}

function scoreToPoint(score: number, index: number): [number, number] {
  const angle = axisAngle(index);
  const r = (score / 100) * R;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

function buildPath(scores: number[]): string {
  return scores
    .map((s, i) => {
      const [x, y] = scoreToPoint(s, i);
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ") + " Z";
}

function labelPoint(i: number): [number, number] {
  const angle = axisAngle(i);
  return [CX + LABEL_R * Math.cos(angle), CY + LABEL_R * Math.sin(angle)];
}

/* ── interpolate two path data strings by lerping coordinates ── */
function interpolatePaths(from: string, to: string, t: number): string {
  const parseCoords = (d: string) =>
    d.replace(/ Z$/, "").replace(/[ML]/g, "").split(" ").map(s => s.split(",").map(Number) as [number, number]);
  const f = parseCoords(from);
  const t2 = parseCoords(to);
  const pts = f.map(([fx, fy], i) => {
    const [tx, ty] = t2[i] ?? [fx, fy];
    return `${(fx + (tx - fx) * t).toFixed(2)},${(fy + (ty - fy) * t).toFixed(2)}`;
  });
  return "M" + pts[0] + " " + pts.slice(1).map(p => "L" + p).join(" ") + " Z";
}

/* ── scores helper ───────────────────────────────────────────── */
function scoresFor(key: ProfileKey): number[] {
  return CAPACITIES.map(c => c[key]);
}

/* ── axis detail bar row ─────────────────────────────────────── */
const BARS: Array<{ key: ProfileKey }> = [
  { key: "biological" }, { key: "engineered" }, { key: "digital" },
];

function AxisRow({ cap, active, hoveredAxis, onHover }: {
  cap: Capacity; active: ProfileKey; hoveredAxis: number | null; onHover: (i: number | null) => void;
}) {
  const idx = CAPACITIES.indexOf(cap);
  const hi = hoveredAxis === idx;
  return (
    <div
      className={`rounded-xl border transition-colors duration-200 p-3 cursor-default
        ${hi ? "border-vital-500/50 bg-void-700/60" : "border-void-600/40 bg-void-800/40"}`}
      onMouseEnter={() => onHover(idx)} onMouseLeave={() => onHover(null)}
    >
      <div className="flex items-start gap-3">
        <span className="font-mono text-xl font-bold text-vital-400 w-6 shrink-0">{cap.sym}</span>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-ghost-50 leading-tight"><T v={cap.name} /></div>
          <div className="text-[0.65rem] text-ghost-300 mt-0.5 leading-snug"><T v={cap.gloss} /></div>
          <div className="mt-2 space-y-1">
            {BARS.map(({ key }) => {
              const val = cap[key];
              const color = COLORS[key].stroke;
              const on = key === active;
              return (
                <div key={key} className="flex items-center gap-2">
                  <div className="h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${val}%`, background: color, opacity: on ? 1 : 0.3 }} />
                  <span className="text-[0.6rem] font-mono shrink-0 transition-opacity duration-300"
                    style={{ color, opacity: on ? 1 : 0.35 }}>{val}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── main component ──────────────────────────────────────────── */
export default function LifeContinuityModel() {
  const { lang } = useLang();
  const [active, setActive] = useState<ProfileKey>("engineered");
  const [displayPath, setDisplayPath] = useState<string>(() => buildPath(scoresFor("engineered")));
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  const animRef = useRef<number | null>(null);
  const fromPathRef = useRef<string>(displayPath);
  const toPathRef = useRef<string>(displayPath);

  const animateTo = useCallback((target: ProfileKey) => {
    const from = fromPathRef.current;
    const to = buildPath(scoresFor(target));
    toPathRef.current = to;

    let start: number | null = null;
    const duration = 600;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const interpolated = interpolatePaths(from, to, eased);
      setDisplayPath(interpolated);
      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        fromPathRef.current = to;
      }
    };

    if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(step);
  }, []);

  const handleSelect = useCallback((key: ProfileKey) => {
    if (key === active) return;
    fromPathRef.current = displayPath;
    setActive(key);
    animateTo(key);
  }, [active, displayPath, animateTo]);

  useEffect(() => () => { if (animRef.current !== null) cancelAnimationFrame(animRef.current); }, []);

  const activeProfile = PROFILES.find(p => p.key === active)!;
  const ghostProfiles = (["biological", "engineered", "digital"] as ProfileKey[]).filter(k => k !== active);

  // dot positions for active profile
  const activeDots = scoresFor(active).map((s, i) => scoreToPoint(s, i));

  // ghost paths (non-animated, static)
  const ghostPaths = ghostProfiles.map(k => ({
    key: k,
    path: buildPath(scoresFor(k)),
    color: COLORS[k].stroke,
  }));

  /* axis label hover: find which axis vertex is closest to current hoveredAxis */
  const highlightedVertices: Set<number> = hoveredAxis !== null ? new Set([hoveredAxis]) : new Set();

  return (
    <div className="holo rounded-2xl p-6 md:p-10 space-y-8">

      {/* 1. HEADING */}
      <div className="space-y-2">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ghost-50">
          <T v={{ en: "The Life Continuity Model", zh: "生命延续模型" }} />
        </h2>
        <p className="text-sm text-ghost-300 max-w-2xl">
          <T v={{
            en: "Eight dimensions on which a substrate either preserves a life — or lets it dissolve.",
            zh: "一种载体或保存一段生命、或任其消解，所凭借的八个维度。",
          }} />
        </p>
      </div>

      {/* 2. FORMULA BAR */}
      <div className="rounded-lg border border-vital-500/20 bg-void-800/60 px-4 py-3 font-mono text-[0.68rem] leading-relaxed text-ghost-300">
        {lang === "en" ? (
          <span>
            Life Continuity ={" "}
            {CAPACITIES.map((c, i) => (
              <span key={c.sym}>
                <span className="text-vital-300 font-bold">{c.sym}</span>
                <span className="text-ghost-200">·{c.name.en}</span>
                {i < CAPACITIES.length - 1 && <span className="text-ghost-500"> + </span>}
              </span>
            ))}
          </span>
        ) : (
          <span>
            生命延续 ={" "}
            {CAPACITIES.map((c, i) => (
              <span key={c.sym}>
                <span className="text-vital-300 font-bold">{c.sym}</span>
                <span className="text-ghost-200">·{c.name.zh}</span>
                {i < CAPACITIES.length - 1 && <span className="text-ghost-500"> + </span>}
              </span>
            ))}
          </span>
        )}
      </div>

      {/* 3 + 4. PROFILE TOGGLE + RADAR */}
      <div className="flex flex-col items-center gap-6">
        {/* Profile pill buttons */}
        <div className="flex gap-2 flex-wrap justify-center">
          {PROFILES.map(p => {
            const isActive = p.key === active;
            const col = COLORS[p.key as ProfileKey].stroke;
            return (
              <button
                key={p.key}
                onClick={() => handleSelect(p.key as ProfileKey)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
                  ${isActive
                    ? "border-vital-400 bg-vital-500/15 text-vital-300 shadow-glow"
                    : "border-void-600/60 text-ghost-300 hover:border-ghost-300/40 hover:text-ghost-100"
                  }`}
                style={isActive ? { borderColor: col, color: col } : {}}
              >
                <T v={p.name} />
              </button>
            );
          })}
        </div>

        {/* SVG Radar */}
        <svg
          viewBox="0 0 320 320"
          className="w-full max-w-sm md:max-w-md"
          aria-label="Life Continuity radar chart"
        >
          {/* Concentric gridlines at 20/40/60/80/100 */}
          {[20, 40, 60, 80, 100].map(pct => {
            const r = (pct / 100) * R;
            const pts = Array.from({ length: N }, (_, i) => {
              const a = axisAngle(i);
              return `${(CX + r * Math.cos(a)).toFixed(2)},${(CY + r * Math.sin(a)).toFixed(2)}`;
            });
            return (
              <polygon
                key={pct}
                points={pts.join(" ")}
                fill="none"
                stroke="#f3d77c"
                strokeOpacity={0.1}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Axis spokes */}
          {CAPACITIES.map((_, i) => {
            const [x, y] = scoreToPoint(100, i);
            return (
              <line
                key={i}
                x1={CX} y1={CY}
                x2={x} y2={y}
                stroke="#f3d77c"
                strokeOpacity={0.12}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Ghost polygons (other two profiles) */}
          {ghostPaths.map(({ key: gk, path, color }) => (
            <path
              key={gk}
              d={path}
              fill={color}
              fillOpacity={0.04}
              stroke={color}
              strokeOpacity={0.12}
              strokeWidth={1}
            />
          ))}

          {/* Active polygon (animated) */}
          <path
            d={displayPath}
            fill={COLORS[active].fill}
            stroke={COLORS[active].stroke}
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Active vertex dots */}
          {activeDots.map(([x, y], i) => {
            const isHighlighted = highlightedVertices.has(i);
            return (
              <circle
                key={i}
                cx={x} cy={y} r={isHighlighted ? 5 : 3.5}
                fill={COLORS[active].dot}
                opacity={isHighlighted ? 1 : 0.85}
                style={{ filter: isHighlighted ? `drop-shadow(0 0 5px ${COLORS[active].dot})` : undefined }}
              />
            );
          })}

          {/* Axis labels (sym letters) */}
          {CAPACITIES.map((c, i) => {
            const [lx, ly] = labelPoint(i);
            const isHighlighted = highlightedVertices.has(i);
            return (
              <text
                key={c.sym}
                x={lx} y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={isHighlighted ? 13 : 11}
                fontFamily="JetBrains Mono, monospace"
                fontWeight="bold"
                fill={isHighlighted ? "#fae4a3" : "#f3d77c"}
                fillOpacity={isHighlighted ? 1 : 0.75}
              >
                {c.sym}
              </text>
            );
          })}
        </svg>
      </div>

      {/* 6. PROFILE DESCRIPTION */}
      <div className="rounded-xl border border-void-600/50 bg-void-800/50 px-5 py-4 space-y-1">
        <div className="text-sm font-semibold text-ghost-50">
          <T v={activeProfile.name} />
        </div>
        <p className="text-xs text-ghost-300 leading-relaxed">
          <T v={activeProfile.note} />
        </p>
      </div>

      {/* 5. AXIS DETAIL GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {CAPACITIES.map((cap) => (
          <AxisRow
            key={cap.sym}
            cap={cap}
            active={active}
            hoveredAxis={hoveredAxis}
            onHover={setHoveredAxis}
          />
        ))}
      </div>

      {/* 7. CLOSING INSIGHT */}
      <p className="text-sm italic text-vital-400 text-center pt-2 px-4">
        <T v={{
          en: "\"Whatever the substrate, the same question: does the pattern remain organized, or dissolve?\"",
          zh: "\"无论载体为何，问题都同：模式仍组织化地存在，还是已然消解？\"",
        }} />
      </p>
    </div>
  );
}
