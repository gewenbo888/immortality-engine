"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { RECURSION_LAYERS, RecursionLayer } from "./content";
import { T, useLang } from "./lang";

/* ── per-layer "Same Principle" insight ─────────────────────── */
const INSIGHT: Record<string, { en: string; zh: string }> = {
  atom:        { en: "Interchangeable parts, but the pattern above them persists.", zh: "可互换的部件，而其上的模式得以持存。" },
  molecule:    { en: "DNA proofreads itself: the code fights its own corruption.", zh: "DNA 自我校对：编码对抗自身的腐蚀。" },
  cell:        { en: "Individual cells die so the larger pattern can live on.", zh: "单个细胞死去，更大的模式因而得以延续。" },
  tissue:      { en: "Stem cells replace parts; the organ retains its identity.", zh: "干细胞替换零件；器官保留自身的同一性。" },
  body:        { en: "Repair outpaces damage — until the balance tips at century's end.", zh: "修复胜过损伤——直到一个世纪末天平倾斜。" },
  augmented:   { en: "Engineering rewrites the ceiling; the pattern gets more time.", zh: "工程改写天花板；模式获得更多时间。" },
  preserve:    { en: "Pause entropy; defer to a future that knows how to undo it.", zh: "暂停熵；推迟至一个知道如何撤销它的未来。" },
  hybrid:      { en: "Silicon augments carbon; continuity bridges two substrates.", zh: "硅基增强碳基；连续性架起两种载体的桥梁。" },
  digital:     { en: "Biology ends; the pattern migrates to a more stable home.", zh: "生物终结；模式迁往更稳定的家园。" },
  civilization:{ en: "Books and laws outlast bodies; culture preserves minds.", zh: "书籍与律法比身体更久；文化保存心智。" },
  post:        { en: "Wherever structure can be maintained, the project continues.", zh: "无论何处能维持结构，这项工程便在延续。" },
};

/* ── layer symbol paths (SVG) ────────────────────────────────── */
function LayerSymbol({ k, size = 18 }: { k: string; size?: number }) {
  const s = size;
  const c = s / 2;
  const props = { width: s, height: s, viewBox: `0 0 ${s} ${s}`, fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  if (k === "atom") return (
    <svg {...props}>
      <circle cx={c} cy={c} r={2} fill="currentColor" />
      <ellipse cx={c} cy={c} rx={c - 2} ry={c - 6} />
      <ellipse cx={c} cy={c} rx={c - 2} ry={c - 6} transform={`rotate(60,${c},${c})`} />
      <ellipse cx={c} cy={c} rx={c - 2} ry={c - 6} transform={`rotate(120,${c},${c})`} />
    </svg>
  );
  if (k === "molecule") return (
    <svg {...props}>
      <circle cx={c} cy={c} r={3} fill="currentColor" />
      <circle cx={3} cy={3} r={2} fill="currentColor" />
      <circle cx={s - 3} cy={3} r={2} fill="currentColor" />
      <circle cx={3} cy={s - 3} r={2} fill="currentColor" />
      <circle cx={s - 3} cy={s - 3} r={2} fill="currentColor" />
      <line x1={c} y1={c} x2={3} y2={3} /><line x1={c} y1={c} x2={s - 3} y2={3} />
      <line x1={c} y1={c} x2={3} y2={s - 3} /><line x1={c} y1={c} x2={s - 3} y2={s - 3} />
    </svg>
  );
  if (k === "cell") return (
    <svg {...props}>
      <ellipse cx={c} cy={c} rx={c - 2} ry={c - 3} />
      <ellipse cx={c} cy={c} rx={3} ry={2} fill="currentColor" opacity={0.6} />
    </svg>
  );
  if (k === "tissue") {
    const cells: React.ReactElement[] = [];
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++)
      cells.push(<rect key={`${row}-${col}`} x={col * 5 + 2} y={row * 5 + 2} width={4} height={4} rx={0.8} />);
    return <svg {...props}>{cells}</svg>;
  }
  if (k === "body") return (
    <svg {...props}>
      <circle cx={c} cy={3} r={2.5} />
      <line x1={c} y1={5.5} x2={c} y2={13} />
      <line x1={3} y1={8} x2={s - 3} y2={8} />
      <line x1={c} y1={13} x2={3} y2={s - 1} />
      <line x1={c} y1={13} x2={s - 3} y2={s - 1} />
    </svg>
  );
  if (k === "augmented") return (
    <svg {...props}>
      <circle cx={c} cy={c} r={2} fill="currentColor" />
      <circle cx={c} cy={c} r={5} />
      <line x1={c} y1={2} x2={c} y2={0} /><line x1={c} y1={s - 2} x2={c} y2={s} />
      <line x1={2} y1={c} x2={0} y2={c} /><line x1={s - 2} y1={c} x2={s} y2={c} />
      <circle cx={c + 5} cy={c - 4} r={1.5} fill="currentColor" opacity={0.7} />
      <circle cx={c - 5} cy={c + 3} r={1.5} fill="currentColor" opacity={0.7} />
    </svg>
  );
  if (k === "preserve") return (
    <svg {...props}>
      <circle cx={c} cy={c} r={c - 2} />
      {[0, 60, 120, 180, 240, 300].map(a => {
        const rad = (a * Math.PI) / 180;
        const x1 = c + (c - 5) * Math.cos(rad); const y1 = c + (c - 5) * Math.sin(rad);
        const x2 = c + (c - 2) * Math.cos(rad); const y2 = c + (c - 2) * Math.sin(rad);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </svg>
  );
  if (k === "hybrid") return (
    <svg {...props}>
      <path d={`M2,${c} Q${c},2 ${s - 2},${c}`} />
      <path d={`M2,${c} Q${c},${s - 2} ${s - 2},${c}`} />
      <circle cx={c - 4} cy={c} r={2} fill="currentColor" opacity={0.5} />
      <rect x={c + 2} y={c - 2} width={4} height={4} rx={0.5} fill="currentColor" opacity={0.5} />
    </svg>
  );
  if (k === "digital") return (
    <svg {...props}>
      <rect x={2} y={2} width={s - 4} height={s - 4} rx={2} />
      {[4, 7, 10, 13].map(y => <line key={y} x1={4} y1={y} x2={s - 4} y2={y} opacity={0.5} />)}
    </svg>
  );
  if (k === "civilization") return (
    <svg {...props}>
      {[0, 1, 2, 3, 4, 5].map(i => {
        const a = (i * 60 * Math.PI) / 180;
        const nx = c + 7 * Math.cos(a); const ny = c + 7 * Math.sin(a);
        return <circle key={i} cx={nx} cy={ny} r={1.5} fill="currentColor" opacity={0.7} />;
      })}
      {[0, 1, 2, 3, 4, 5].map(i => {
        const a1 = (i * 60 * Math.PI) / 180; const a2 = ((i + 1) * 60 * Math.PI) / 180;
        return <line key={i} x1={c + 7 * Math.cos(a1)} y1={c + 7 * Math.sin(a1)} x2={c + 7 * Math.cos(a2)} y2={c + 7 * Math.sin(a2)} />;
      })}
    </svg>
  );
  /* post */
  return (
    <svg {...props}>
      <path d={`M${c},3 A${c - 3},${c - 3} 0 1,1 ${c - 0.01},3`} />
      <path d={`M${c - 4},${c} A4,4 0 1,0 ${c + 4},${c}`} strokeDasharray="2 2" />
    </svg>
  );
}

export default function ImmortalityRecursion() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const total = RECURSION_LAYERS.length;
  const layer: RecursionLayer = RECURSION_LAYERS[active];

  const step = useCallback((dir: 1 | -1) => {
    setActive(prev => (prev + dir + total) % total);
  }, [total]);

  /* auto-play */
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => setActive(p => (p + 1) % total), 3000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing, total]);

  /* keyboard */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowUp"   || e.key === "ArrowLeft")  { e.preventDefault(); step(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const bandH = 40; // px per band in the SVG ladder
  const ladderH = total * bandH;

  return (
    <div ref={cardRef} className="holo rounded-2xl p-6 md:p-8 flex flex-col gap-6">

      {/* QUOTE BAR */}
      <div className="border-l-2 border-vital-500 pl-4 text-sm md:text-base text-vital-300 italic leading-snug">
        <T v={{
          en: "\"From atom to cosmos, the project is the same: keep the structure organized against the second law.\"",
          zh: "\"从原子到宇宙，工程都是同一个：把结构组织起来，对抗第二定律。\""
        }} />
      </div>

      {/* MAIN AREA */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8">

        {/* LADDER SVG */}
        <div className="md:w-56 shrink-0">
          <svg
            width="100%"
            viewBox={`0 0 224 ${ladderH}`}
            style={{ height: Math.max(ladderH, 480) }}
            role="listbox"
            aria-label={lang === "en" ? "Substrate ladder" : "载体阶梯"}
          >
            {RECURSION_LAYERS.map((l, i) => {
              const isActive = i === active;
              const y = i * bandH;
              return (
                <g
                  key={l.k}
                  onClick={() => setActive(i)}
                  style={{ cursor: "pointer" }}
                  role="option"
                  aria-selected={isActive}
                >
                  {/* band background */}
                  <rect
                    x={0} y={y} width={224} height={bandH - 2}
                    rx={4}
                    fill={l.color}
                    opacity={isActive ? 0.22 : 0.06}
                  />
                  {/* gold outline on active */}
                  {isActive && (
                    <rect
                      x={0.5} y={y + 0.5} width={223} height={bandH - 3}
                      rx={4} fill="none"
                      stroke="#f3d77c" strokeWidth={1.5}
                      opacity={0.9}
                    />
                  )}
                  {/* left accent line */}
                  <rect
                    x={0} y={y + 4} width={3} height={bandH - 10}
                    rx={1.5}
                    fill={l.color}
                    opacity={isActive ? 1 : 0.35}
                  />
                  {/* index label */}
                  <text
                    x={10} y={y + bandH / 2 + 4}
                    fill={isActive ? "#f3d77c" : "#8899bb"}
                    fontSize={9}
                    fontFamily="monospace"
                    opacity={isActive ? 1 : 0.6}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                  {/* symbol icon */}
                  <foreignObject x={28} y={y + (bandH - 18) / 2} width={18} height={18}>
                    <span
                      style={{
                        display: "inline-block",
                        color: isActive ? l.color : "#556688",
                        opacity: isActive ? 1 : 0.5,
                      }}
                    >
                      <LayerSymbol k={l.k} size={18} />
                    </span>
                  </foreignObject>
                  {/* name */}
                  <text
                    x={54} y={y + bandH / 2 + 4}
                    fill={isActive ? "#e8f4f8" : "#667799"}
                    fontSize={11}
                    fontWeight={isActive ? 600 : 400}
                    opacity={isActive ? 1 : 0.6}
                  >
                    {l.name[lang]}
                  </text>
                  {/* glow on active */}
                  {isActive && (
                    <rect
                      x={0} y={y} width={224} height={bandH - 2}
                      rx={4} fill={l.color}
                      opacity={0.06}
                      style={{ filter: "blur(4px)" }}
                    />
                  )}
                </g>
              );
            })}
            {/* vertical connector line */}
            <line
              x1={3} y1={bandH * 0.5}
              x2={3} y2={ladderH - bandH * 0.5}
              stroke="#334466" strokeWidth={1} strokeDasharray="3 3"
            />
          </svg>
        </div>

        {/* DETAIL PANEL */}
        <div className="flex-1 flex flex-col gap-5">
          {/* layer name */}
          <div>
            <div
              className="text-2xl md:text-3xl font-bold leading-tight"
              style={{ color: layer.color }}
            >
              <T v={layer.name} />
            </div>
            <div
              className="mt-1 text-xs tracking-widest uppercase font-mono"
              style={{ color: "#8899bb" }}
            >
              <T v={layer.scale} />
            </div>
          </div>

          {/* move / role */}
          <div
            className="text-sm md:text-base leading-relaxed"
            style={{ color: "#b0c8e0" }}
          >
            <T v={layer.move} />
          </div>

          {/* same-principle insight */}
          <div
            className="rounded-xl border p-4"
            style={{
              borderColor: `${layer.color}44`,
              background: `${layer.color}0d`,
            }}
          >
            <div
              className="text-[0.68rem] tracking-widest uppercase font-mono mb-2"
              style={{ color: "#f3d77c99" }}
            >
              <T v={{ en: "Same Principle", zh: "同一原理" }} />
            </div>
            <div
              className="text-sm md:text-base font-medium leading-snug"
              style={{ color: "#e4d48a" }}
            >
              <T v={INSIGHT[layer.k] ?? { en: "Preserve the pattern.", zh: "保存模式。" }} />
            </div>
          </div>

          {/* progress dots */}
          <div className="flex items-center gap-1.5 mt-auto">
            {RECURSION_LAYERS.map((l, i) => (
              <button
                key={l.k}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-300 focus:outline-none"
                style={{
                  width:  i === active ? 16 : 6,
                  height: 6,
                  background: i === active ? "#f3d77c" : "#334466",
                  opacity: i === active ? 1 : 0.5,
                }}
                aria-label={l.name[lang]}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => step(-1)}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono tracking-wide transition hover:border-vital-400 hover:text-vital-300"
            style={{ borderColor: "#334466", color: "#8899bb" }}
          >
            ← <T v={{ en: "Previous", zh: "上一层" }} />
          </button>
          <button
            onClick={() => step(1)}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono tracking-wide transition hover:border-vital-400 hover:text-vital-300"
            style={{ borderColor: "#334466", color: "#8899bb" }}
          >
            <T v={{ en: "Next", zh: "下一层" }} /> →
          </button>
        </div>

        <button
          onClick={() => setPlaying(p => !p)}
          className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-mono tracking-wide transition"
          style={{
            borderColor: playing ? "#f3d77c88" : "#334466",
            color:       playing ? "#f3d77c"   : "#8899bb",
            background:  playing ? "#f3d77c0d" : "transparent",
          }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: playing ? "#f3d77c" : "#556677" }}
          />
          {playing
            ? <T v={{ en: "Auto-play ON", zh: "自动播放 开" }} />
            : <T v={{ en: "Auto-play OFF", zh: "自动播放 关" }} />
          }
        </button>

        <div
          className="text-[0.6rem] tracking-widest uppercase font-mono"
          style={{ color: "#4a6080" }}
        >
          <T v={{ en: "Same principle, every substrate", zh: "同一原理，每一种载体" }} />
        </div>
      </div>
    </div>
  );
}
