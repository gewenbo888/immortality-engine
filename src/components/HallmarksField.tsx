"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AGING_HALLMARKS, Hallmark } from "./content";
import { T, useLang } from "./lang";

/* ── seeded deterministic pseudo-random (no Math.random at module scope) ── */
function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0x7fffffff; return s / 0x7fffffff; };
}

/* ═══════════════════════════════════════════════════════════════
   HERO CANVAS
═══════════════════════════════════════════════════════════════ */
interface Particle { x: number; y: number; vx: number; vy: number; r: number; a: number; }
interface Rung    { t: number; damage: boolean; fadeTimer: number; }

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const rng = seeded(42);

    /* state initialised in effect — safe from hydration */
    let W = 0, H = 0;
    const N_PARTICLES = 80;
    const particles: Particle[] = [];
    const rungs: Rung[] = Array.from({ length: 26 }, (_, i) => ({
      t: i / 25, damage: false, fadeTimer: 0,
    }));

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width  = W * dpr;
      canvas!.height = H * dpr;
      ctx!.scale(dpr, dpr);
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < N_PARTICLES; i++) {
        particles.push({
          x: rng() * W, y: rng() * H,
          vx: (rng() - 0.5) * 0.28, vy: (rng() - 0.5) * 0.28,
          r: rng() * 1.6 + 0.5,
          a: rng() * 0.55 + 0.15,
        });
      }
    }

    resize();
    initParticles();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let tick = 0;
    function draw() {
      tick++;
      ctx!.clearRect(0, 0, W, H);

      /* vignette */
      const vig = ctx!.createRadialGradient(W / 2, H / 2, H * 0.15, W / 2, H / 2, H * 0.9);
      vig.addColorStop(0, "rgba(2,5,13,0)");
      vig.addColorStop(1, "rgba(2,5,13,0.82)");
      ctx!.fillStyle = vig;
      ctx!.fillRect(0, 0, W, H);

      /* particles */
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx!.save();
        ctx!.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(tick * 0.012 + p.x));
        const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
        g.addColorStop(0, "#f3d77c");
        g.addColorStop(0.4, "#5ddcff44");
        g.addColorStop(1, "transparent");
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      /* ouroboros lemniscate — large, faint, gold, breathing */
      const cx = W * 0.72, cy = H * 0.44;
      const breathe = 1 + 0.04 * Math.sin(tick * 0.008);
      const rx = Math.min(W * 0.18, 130) * breathe;
      const ry = rx * 0.46;
      ctx!.save();
      ctx!.globalAlpha = 0.07 + 0.025 * Math.sin(tick * 0.008);
      ctx!.strokeStyle = "#e8c466";
      ctx!.lineWidth = 2.2;
      ctx!.beginPath();
      for (let i = 0; i <= 360; i++) {
        const θ = (i * Math.PI) / 180;
          const lx = cx + (rx * Math.cos(θ)) / (Math.sin(θ) ** 2 + 1);
        const ly = cy + (ry * Math.sin(θ) * Math.cos(θ)) / (Math.sin(θ) ** 2 + 1);
        i === 0 ? ctx!.moveTo(lx, ly) : ctx!.lineTo(lx, ly);
      }
      ctx!.stroke();
      ctx!.restore();

      /* DNA helix */
      const hx = W * 0.88;
      const hA = Math.min(W * 0.035, 22);
      const hStep = H / (rungs.length - 1);
      const phase = tick * 0.012;

      /* randomly trigger damage */
      if (tick % 90 === 0) {
        const idx = Math.floor(rng() * rungs.length);
        rungs[idx].damage = true;
        rungs[idx].fadeTimer = 120;
      }
      for (const rg of rungs) {
        if (rg.damage && rg.fadeTimer > 0) rg.fadeTimer--;
        if (rg.fadeTimer === 0) rg.damage = false;
      }

      /* strands */
      ctx!.save();
      ctx!.globalAlpha = 0.38;
      for (let s = 0; s < 2; s++) {
        ctx!.beginPath();
        ctx!.strokeStyle = s === 0 ? "#e8c466" : "#5ddcff";
        ctx!.lineWidth = 1.2;
        for (let i = 0; i < 80; i++) {
          const y = (i / 79) * H;
          const θ = (y / H) * Math.PI * 7 + phase + s * Math.PI;
          const x = hx + Math.sin(θ) * hA;
          i === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      /* rungs */
      for (let k = 0; k < rungs.length; k++) {
        const y = k * hStep;
        const θ1 = (y / H) * Math.PI * 7 + phase;
        const θ2 = θ1 + Math.PI;
        const x1 = hx + Math.sin(θ1) * hA;
        const x2 = hx + Math.sin(θ2) * hA;
        const rg = rungs[k];
        const fade = rg.damage ? Math.min(1, rg.fadeTimer / 30) : 0;
        ctx!.save();
        ctx!.globalAlpha = 0.55 + fade * 0.3;
        ctx!.strokeStyle = rg.damage
          ? `rgba(255,137,164,${0.7 + 0.3 * fade})`
          : "#e8c466aa";
        ctx!.lineWidth = rg.damage ? 1.6 : 1;
        ctx!.beginPath();
        ctx!.moveTo(x1, y); ctx!.lineTo(x2, y);
        ctx!.stroke();
        ctx!.restore();
      }
      ctx!.restore();

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    const handleResize = () => { resize(); initParticles(); };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}

/* ═══════════════════════════════════════════════════════════════
   INLINE RADIAL VIZ
═══════════════════════════════════════════════════════════════ */
function RadialCanvas({
  hallmarks,
  selected,
  onSelect,
}: {
  hallmarks: Hallmark[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef    = useRef(0);
  const tickRef    = useRef(0);
  const hovRef     = useRef<number>(-1);
  const [hov, setHovState] = useState(-1);

  const setHov = useCallback((i: number) => {
    hovRef.current = i;
    setHovState(i);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      canvas!.width  = w * dpr;
      canvas!.height = h * dpr;
      ctx!.scale(dpr, dpr);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function nodePositions(): { x: number; y: number }[] {
      const w = canvas!.offsetWidth, h = canvas!.offsetHeight;
      const cx = w / 2, cy = h / 2;
      const R = Math.min(w, h) * 0.36;
      return hallmarks.map((_, i) => {
        const θ = (i / hallmarks.length) * Math.PI * 2 - Math.PI / 2;
        return { x: cx + R * Math.cos(θ), y: cy + R * Math.sin(θ) };
      });
    }

    function draw() {
      tickRef.current++;
      const t = tickRef.current;
      const w = canvas!.offsetWidth, h = canvas!.offsetHeight;
      ctx!.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const pts = nodePositions();

      /* gold lines to center */
      for (let i = 0; i < hallmarks.length; i++) {
        const { x, y } = pts[i];
        const isActive = i === selected;
        ctx!.save();
        ctx!.globalAlpha = isActive ? 0.55 : 0.18;
        ctx!.strokeStyle = "#e8c466";
        ctx!.lineWidth = isActive ? 1.5 : 0.8;
        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.lineTo(x, y);
        ctx!.stroke();
        ctx!.restore();
      }

      /* center ouroboros glyph */
      const breathe = 1 + 0.03 * Math.sin(t * 0.04);
      const rx = 28 * breathe, ry = 13 * breathe;
      ctx!.save();
      ctx!.globalAlpha = 0.72;
      ctx!.strokeStyle = "#e8c466";
      ctx!.lineWidth = 2;
      ctx!.shadowColor = "#f3d77c";
      ctx!.shadowBlur = 10;
      ctx!.beginPath();
      for (let i = 0; i <= 360; i++) {
        const θ = (i * Math.PI) / 180;
        const lx = cx + (rx * Math.cos(θ)) / (Math.sin(θ) ** 2 + 1);
        const ly = cy + (ry * Math.sin(θ) * Math.cos(θ)) / (Math.sin(θ) ** 2 + 1);
        i === 0 ? ctx!.moveTo(lx, ly) : ctx!.lineTo(lx, ly);
      }
      ctx!.stroke();
      ctx!.restore();

      /* hallmark nodes */
      for (let i = 0; i < hallmarks.length; i++) {
        const h_ = hallmarks[i];
        const { x, y } = pts[i];
        const isActive = i === selected;
        const isHov    = i === hovRef.current;
        const pulse    = 1 + 0.12 * Math.sin(t * 0.06 + i * 0.9);
        const baseR    = isActive ? 9 : isHov ? 8 : 6;
        const r        = baseR * pulse;

        ctx!.save();
        ctx!.shadowColor = h_.accent;
        ctx!.shadowBlur  = isActive ? 18 : isHov ? 12 : 6;
        const g = ctx!.createRadialGradient(x, y, 0, x, y, r * 2);
        g.addColorStop(0, h_.accent + "ff");
        g.addColorStop(0.5, h_.accent + "88");
        g.addColorStop(1, h_.accent + "00");
        ctx!.globalAlpha = isActive ? 1 : 0.72;
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(x, y, r * 2, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = h_.accent;
        ctx!.beginPath();
        ctx!.arc(x, y, r * 0.6, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    /* pointer events */
    function getHit(e: MouseEvent | TouchEvent): number {
      const rect = canvas!.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      const pts2 = nodePositions();
      for (let i = 0; i < pts2.length; i++) {
        const dx = pts2[i].x - mx, dy = pts2[i].y - my;
        if (Math.sqrt(dx * dx + dy * dy) < 22) return i;
      }
      return -1;
    }

    const onMove  = (e: MouseEvent) => setHov(getHit(e));
    const onLeave = ()               => setHov(-1);
    const onClick = (e: MouseEvent) => { const i = getHit(e); if (i >= 0) onSelect(i); };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hallmarks, selected]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full"
      style={{ height: 300, cursor: hov >= 0 ? "pointer" : "default" }}
      aria-label="Hallmarks of aging radial diagram"
    />
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════════ */
export default function HallmarksField({ inline }: { inline?: boolean }) {
  const [sel, setSel] = useState(0);
  const { lang } = useLang();

  if (!inline) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <HeroCanvas />
      </div>
    );
  }

  const h = AGING_HALLMARKS[sel];

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-6">
      {/* heading */}
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-vital-300 tracking-wide">
          <T v={{ en: "The Hallmarks of Aging", zh: "衰老的标志" }} />
        </h3>
        <p className="text-sm text-ghost-400">
          <T v={{ en: "Aging is not one process — it is at least ten.", zh: "衰老不是一个过程——而是至少十个。" }} />
        </p>
      </div>

      {/* radial canvas */}
      <RadialCanvas hallmarks={AGING_HALLMARKS} selected={sel} onSelect={setSel} />

      {/* legend chip */}
      <p className="text-center text-xs text-ghost-500 font-mono">
        <T v={{ en: "Click a hallmark", zh: "点击一项标志" }} />
      </p>

      {/* detail panel */}
      {h && (
        <div
          key={h.key}
          className="rounded-xl border p-5 space-y-3 transition-all duration-300"
          style={{ borderColor: h.accent + "44", background: h.accent + "0a" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: h.accent, boxShadow: `0 0 8px ${h.accent}` }}
            />
            <span className="font-semibold text-base" style={{ color: h.accent }}>
              <T v={h.name} />
            </span>
          </div>

          <p className="text-sm text-ghost-300 leading-relaxed">
            <T v={h.what} />
          </p>
          <p className="text-xs text-ghost-500 leading-relaxed italic">
            <T v={h.bio} />
          </p>

          {/* severity bar */}
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-[0.68rem] font-mono text-ghost-500">
              <span>{lang === "zh" ? "严重程度" : "severity"}</span>
              <span style={{ color: h.accent }}>{h.severity}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-void-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${h.severity}%`,
                  background: `linear-gradient(90deg, #e8c466, #ff89a4)`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* gold quote */}
      <p className="text-center text-xs text-vital-400/70 italic px-2">
        <T
          v={{
            en: '"What ages is not the matter, but the integrity of the pattern."',
            zh: '"衰老的不是物质，而是模式的完整性。"',
          }}
        />
      </p>
    </div>
  );
}
