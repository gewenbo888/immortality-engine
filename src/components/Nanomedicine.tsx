"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { NANO_BOTS, Nanobot } from "./content";
import { T, useLang } from "./lang";

/* ─── types ─────────────────────────────────────────────── */
interface Bot {
  x: number; y: number;
  vx: number; vy: number;
  typeIdx: number;
  state: "wander" | "charge" | "return";
  targetX: number; targetY: number;
  homeX: number; homeY: number;
  pulse: number;
}

interface DamageEvent {
  x: number; y: number;
  typeIdx: number;
  life: number;      // 1→0
  repaired: boolean;
  burst: number;     // gold burst timer 0→1
}

interface SenescentCell {
  x: number; y: number;
  r: number;
  pulsePhase: number;
  dissolving: boolean;
  alpha: number;
}

/* ─── seeded RNG (no Math.random at module scope) ────────── */
function mkRng(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0x7fffffff; return s / 0x7fffffff; };
}

/* ─── SVG icons per bot type ─────────────────────────────── */
function BotIcon({ botKey, accent }: { botKey: string; accent: string }) {
  switch (botKey) {
    case "scout":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <circle cx="20" cy="20" r="9" stroke={accent} strokeWidth="1.5" opacity=".7" />
          <circle cx="20" cy="20" r="5" stroke={accent} strokeWidth="1.2" />
          <circle cx="20" cy="20" r="1.8" fill={accent} />
          <circle cx="20" cy="20" r="14" stroke={accent} strokeWidth="1" strokeDasharray="3 4" opacity=".4" />
        </svg>
      );
    case "splicer":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <path d="M13 10 Q20 16 27 10" stroke={accent} strokeWidth="1.5" />
          <path d="M13 30 Q20 24 27 30" stroke={accent} strokeWidth="1.5" />
          <line x1="20" y1="10" x2="20" y2="30" stroke={accent} strokeWidth="1" strokeDasharray="2 2" opacity=".5" />
          <line x1="15" y1="17" x2="25" y2="23" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="25" y1="17" x2="15" y2="23" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "scrubber":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <rect x="12" y="22" width="16" height="5" rx="2" stroke={accent} strokeWidth="1.5" />
          <line x1="20" y1="22" x2="20" y2="14" stroke={accent} strokeWidth="1.5" />
          <line x1="16" y1="18" x2="16" y2="22" stroke={accent} strokeWidth="1" />
          <line x1="24" y1="18" x2="24" y2="22" stroke={accent} strokeWidth="1" />
          <circle cx="28" cy="13" r="2" fill={accent} opacity=".5" />
          <circle cx="32" cy="18" r="1.5" fill={accent} opacity=".35" />
          <circle cx="31" cy="11" r="1" fill={accent} opacity=".25" />
        </svg>
      );
    case "senolytic":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <circle cx="20" cy="20" r="10" stroke={accent} strokeWidth="1.5" />
          <circle cx="20" cy="20" r="6" stroke={accent} strokeWidth="1" opacity=".6" />
          <circle cx="20" cy="20" r="2" fill={accent} />
          <line x1="10" y1="20" x2="14" y2="20" stroke={accent} strokeWidth="1.5" />
          <line x1="26" y1="20" x2="30" y2="20" stroke={accent} strokeWidth="1.5" />
          <line x1="20" y1="10" x2="20" y2="14" stroke={accent} strokeWidth="1.5" />
          <line x1="20" y1="26" x2="20" y2="30" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
    case "mito":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <ellipse cx="20" cy="20" rx="12" ry="7" stroke={accent} strokeWidth="1.5" />
          <path d="M10 20 Q14 15 18 20 Q22 25 26 20 Q28 17 30 20" stroke={accent} strokeWidth="1.2" />
          <line x1="20" y1="9" x2="20" y2="7" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
          <line x1="27" y1="12" x2="29" y2="10" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
        </svg>
      );
    case "vasoclear":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <path d="M8 16 Q20 12 32 16" stroke={accent} strokeWidth="1.5" />
          <path d="M8 24 Q20 28 32 24" stroke={accent} strokeWidth="1.5" />
          <rect x="14" y="16" width="12" height="8" rx="1" fill={accent} opacity=".15" />
          <path d="M17 20 L23 20 M21 17 L24 20 L21 23" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    case "neuro":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <circle cx="13" cy="20" r="3.5" stroke={accent} strokeWidth="1.5" />
          <circle cx="27" cy="20" r="3.5" stroke={accent} strokeWidth="1.5" />
          <line x1="16.5" y1="20" x2="23.5" y2="20" stroke={accent} strokeWidth="1" strokeDasharray="2 1" />
          <path d="M22 17 L26 20 L22 23" stroke={accent} strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="13" cy="20" r="1" fill={accent} opacity=".8" />
          <line x1="28" y1="14" x2="32" y2="11" stroke={accent} strokeWidth="1.2" opacity=".6" />
          <circle cx="32" cy="11" r="1.5" fill={accent} opacity=".6" />
        </svg>
      );
    case "factory":
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none">
          <ellipse cx="20" cy="20" rx="9" ry="5" stroke={accent} strokeWidth="1.5" />
          <line x1="20" y1="15" x2="20" y2="25" stroke={accent} strokeWidth="1" />
          <ellipse cx="20" cy="17" rx="5" ry="2.5" stroke={accent} strokeWidth="1" opacity=".6" />
          <circle cx="29" cy="14" r="2" stroke={accent} strokeWidth="1.2" opacity=".7" />
          <circle cx="11" cy="14" r="2" stroke={accent} strokeWidth="1.2" opacity=".7" />
        </svg>
      );
    default:
      return <svg viewBox="0 0 40 40" width={40} height={40}><circle cx="20" cy="20" r="8" stroke={accent} strokeWidth="1.5" fill="none" /></svg>;
  }
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function Nanomedicine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedBot, setSelectedBot] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [repairCount, setRepairCount] = useState(0);
  const [damageRate, setDamageRate] = useState(5.2);

  const selectedBotRef = useRef<string | null>(null);
  selectedBotRef.current = selectedBot;

  const playingRef = useRef(true);
  playingRef.current = playing;

  const speedRef = useRef(1);
  speedRef.current = speed;

  const repairRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rng = mkRng(7);
    let W = 0, H = 0;
    let raf = 0;

    /* ── state ── */
    const TOTAL_BOTS = 48;
    const bots: Bot[] = [];
    const damage: DamageEvent[] = [];
    const senescent: SenescentCell[] = [];
    let damageTimer = 0;
    let senoTimer = 0;
    let drTimer = 0;
    let vesselPulse = 0;

    /* ── init ── */
    function init() {
      bots.length = 0;
      for (let i = 0; i < TOTAL_BOTS; i++) {
        const x = rng() * W;
        const y = rng() * H;
        bots.push({
          x, y,
          vx: (rng() - 0.5) * 1.1,
          vy: (rng() - 0.5) * 1.1,
          typeIdx: i % NANO_BOTS.length,
          state: "wander",
          targetX: x, targetY: y,
          homeX: x, homeY: y,
          pulse: rng() * Math.PI * 2,
        });
      }
      // a few senescent cells
      senescent.length = 0;
      for (let i = 0; i < 5; i++) {
        senescent.push({
          x: rng() * W * 0.8 + W * 0.1,
          y: rng() * H * 0.6 + H * 0.2,
          r: rng() * 8 + 10,
          pulsePhase: rng() * Math.PI * 2,
          dissolving: false,
          alpha: 0.55,
        });
      }
    }

    /* ── resize ── */
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width  = W * dpr;
      canvas!.height = H * dpr;
      ctx!.scale(dpr, dpr);
      init();
    }

    /* ── vessel wall ── */
    function drawVessel(pulse: number) {
      const topY  = H * 0.18 + Math.sin(pulse * 0.5) * 4;
      const botY  = H * 0.82 - Math.sin(pulse * 0.5 + 1) * 3;
      const grad = ctx!.createLinearGradient(0, topY, 0, botY);
      grad.addColorStop(0,   "rgba(243,215,124,0.22)");
      grad.addColorStop(0.12,"rgba(243,215,124,0.06)");
      grad.addColorStop(0.88,"rgba(243,215,124,0.06)");
      grad.addColorStop(1,   "rgba(243,215,124,0.22)");
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, W, H);

      // top wall curve
      ctx!.beginPath();
      ctx!.moveTo(0, topY);
      ctx!.bezierCurveTo(W * 0.3, topY - 10, W * 0.7, topY + 8, W, topY - 4);
      ctx!.strokeStyle = `rgba(243,215,124,${0.3 + Math.sin(pulse) * 0.07})`;
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      // bottom wall curve
      ctx!.beginPath();
      ctx!.moveTo(0, botY);
      ctx!.bezierCurveTo(W * 0.3, botY + 8, W * 0.7, botY - 10, W, botY + 4);
      ctx!.strokeStyle = `rgba(243,215,124,${0.3 + Math.sin(pulse + 1) * 0.07})`;
      ctx!.stroke();
    }

    /* ── draw one bot ── */
    function drawBot(b: Bot, tick: number) {
      const info = NANO_BOTS[b.typeIdx];
      const sel = selectedBotRef.current;
      const dimmed = sel !== null && sel !== info.key;
      const glowing = sel === info.key;

      const glow = 4 + Math.sin(b.pulse + tick * 0.04) * 2;
      const alpha = dimmed ? 0.22 : (glowing ? 1 : 0.78);
      const r = b.state === "charge" ? 4.5 : 3.5;

      ctx!.save();
      if (glowing) {
        ctx!.shadowColor = info.accent;
        ctx!.shadowBlur  = 12;
      }
      const grad = ctx!.createRadialGradient(b.x, b.y, 0, b.x, b.y, r + glow);
      grad.addColorStop(0, info.accent + "ff");
      grad.addColorStop(0.5, info.accent + "99");
      grad.addColorStop(1,   info.accent + "00");
      ctx!.globalAlpha = alpha;
      ctx!.beginPath();
      ctx!.arc(b.x, b.y, r + glow, 0, Math.PI * 2);
      ctx!.fillStyle = grad;
      ctx!.fill();
      ctx!.beginPath();
      ctx!.arc(b.x, b.y, r, 0, Math.PI * 2);
      ctx!.fillStyle = info.accent;
      ctx!.fill();
      ctx!.restore();
    }

    /* ── draw damage events ── */
    function drawDamage(d: DamageEvent) {
      if (d.burst > 0) {
        const bAlpha = d.burst;
        const bR = (1 - d.burst) * 22 + 4;
        const g = ctx!.createRadialGradient(d.x, d.y, 0, d.x, d.y, bR);
        g.addColorStop(0, `rgba(243,215,124,${bAlpha})`);
        g.addColorStop(1, `rgba(243,215,124,0)`);
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, bR, 0, Math.PI * 2);
        ctx!.fillStyle = g;
        ctx!.fill();
        return;
      }
      const a = d.life;
      const r = 5 + (1 - d.life) * 4;
      const g = ctx!.createRadialGradient(d.x, d.y, 0, d.x, d.y, r * 2.5);
      g.addColorStop(0, `rgba(255,107,138,${a * 0.95})`);
      g.addColorStop(0.5, `rgba(255,107,138,${a * 0.4})`);
      g.addColorStop(1, `rgba(255,107,138,0)`);
      ctx!.beginPath();
      ctx!.arc(d.x, d.y, r * 2.5, 0, Math.PI * 2);
      ctx!.fillStyle = g;
      ctx!.fill();
    }

    /* ── draw senescent cells ── */
    function drawSenescent(sc: SenescentCell, tick: number) {
      if (sc.alpha <= 0) return;
      const pulse = 0.5 + Math.sin(sc.pulsePhase + tick * 0.025) * 0.25;
      ctx!.globalAlpha = sc.alpha * pulse;
      ctx!.beginPath();
      ctx!.arc(sc.x, sc.y, sc.r, 0, Math.PI * 2);
      ctx!.fillStyle = "rgba(255,107,138,0.18)";
      ctx!.fill();
      ctx!.strokeStyle = `rgba(255,107,138,0.55)`;
      ctx!.lineWidth = 1.2;
      ctx!.stroke();
      ctx!.globalAlpha = 1;
    }

    /* ── main loop ── */
    let tick = 0;

    function frame() {
      raf = requestAnimationFrame(frame);
      if (!playingRef.current) return;

      const spd = speedRef.current;
      tick += spd;

      ctx!.clearRect(0, 0, W, H);

      // background
      ctx!.fillStyle = "#02050d";
      ctx!.fillRect(0, 0, W, H);

      vesselPulse += 0.018 * spd;
      drawVessel(vesselPulse);

      // spawn damage events
      damageTimer -= spd;
      if (damageTimer <= 0) {
        const typeIdx = Math.floor(rng() * NANO_BOTS.length);
        damage.push({
          x: W * (0.08 + rng() * 0.84),
          y: H * (0.22 + rng() * 0.56),
          typeIdx,
          life: 1,
          repaired: false,
          burst: 0,
        });
        damageTimer = 90 + rng() * 60; // ~2-3s at 60fps
      }

      // spawn senescent (respawn dissolved ones)
      senoTimer -= spd;
      if (senoTimer <= 0) {
        const dead = senescent.find(s => s.alpha <= 0);
        if (dead) {
          dead.x = rng() * W * 0.8 + W * 0.1;
          dead.y = rng() * H * 0.6 + H * 0.2;
          dead.r = rng() * 8 + 10;
          dead.pulsePhase = rng() * Math.PI * 2;
          dead.dissolving = false;
          dead.alpha = 0.55;
        }
        senoTimer = 240 + rng() * 120;
      }

      // fluctuate damage rate display
      drTimer -= spd;
      if (drTimer <= 0) {
        setDamageRate(+(4 + rng() * 3).toFixed(1));
        drTimer = 120 + rng() * 60;
      }

      // update senescent
      senescent.forEach(sc => {
        sc.pulsePhase += 0.02 * spd;
        if (sc.dissolving) {
          sc.alpha = Math.max(0, sc.alpha - 0.008 * spd);
        }
      });

      // update bots
      bots.forEach(b => {
        b.pulse += 0.05 * spd;

        if (b.state === "wander") {
          // gentle drift + vessel constraints
          b.vx += (rng() - 0.5) * 0.04;
          b.vy += (rng() - 0.5) * 0.04;
          const maxV = 0.7;
          const sp = Math.hypot(b.vx, b.vy);
          if (sp > maxV) { b.vx *= maxV / sp; b.vy *= maxV / sp; }
          b.x += b.vx * spd;
          b.y += b.vy * spd;

          // bounce in vessel zone
          const topBound = H * 0.22, botBound = H * 0.78;
          if (b.y < topBound) { b.vy = Math.abs(b.vy); b.y = topBound; }
          if (b.y > botBound) { b.vy = -Math.abs(b.vy); b.y = botBound; }
          if (b.x < 0) { b.vx = Math.abs(b.vx); }
          if (b.x > W) { b.vx = -Math.abs(b.vx); }

          // check for matching damage event
          for (let di = 0; di < damage.length; di++) {
            const d = damage[di];
            if (d.repaired || d.burst > 0) continue;
            if (d.typeIdx === b.typeIdx) {
              const dist = Math.hypot(b.x - d.x, b.y - d.y);
              if (dist < 60) {
                b.state = "charge";
                b.targetX = d.x;
                b.targetY = d.y;
                break;
              }
            }
          }

          // check for senescent cells (senolytic type = idx 3)
          if (b.typeIdx === 3) {
            for (let si = 0; si < senescent.length; si++) {
              const sc = senescent[si];
              if (sc.dissolving || sc.alpha <= 0) continue;
              const dist = Math.hypot(b.x - sc.x, b.y - sc.y);
              if (dist < 70) {
                b.state = "charge";
                b.targetX = sc.x;
                b.targetY = sc.y;
                break;
              }
            }
          }

        } else if (b.state === "charge") {
          const dx = b.targetX - b.x;
          const dy = b.targetY - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 4) {
            // arrived — repair
            b.homeX = b.x;
            b.homeY = b.y;
            b.state = "return";
            b.targetX = b.x + (rng() - 0.5) * W * 0.4;
            b.targetY = b.y + (rng() - 0.5) * H * 0.4;

            // repair damage event
            for (let di = 0; di < damage.length; di++) {
              const d = damage[di];
              if (!d.repaired && d.burst === 0 &&
                  Math.hypot(d.x - b.x, d.y - b.y) < 12) {
                d.repaired = true;
                d.burst = 1;
                repairRef.current += 1;
                setRepairCount(r => r + 1);
                break;
              }
            }
            // dissolve senescent
            for (let si = 0; si < senescent.length; si++) {
              const sc = senescent[si];
              if (!sc.dissolving && Math.hypot(sc.x - b.x, sc.y - b.y) < sc.r + 6) {
                sc.dissolving = true;
                break;
              }
            }
          } else {
            const chargeV = 2.2;
            b.vx = (dx / dist) * chargeV;
            b.vy = (dy / dist) * chargeV;
            b.x += b.vx * spd;
            b.y += b.vy * spd;
          }
        } else if (b.state === "return") {
          const dx = b.targetX - b.x;
          const dy = b.targetY - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 8) {
            b.state = "wander";
            b.vx = (rng() - 0.5) * 0.8;
            b.vy = (rng() - 0.5) * 0.8;
          } else {
            const rv = 0.9;
            b.vx = (dx / dist) * rv;
            b.vy = (dy / dist) * rv;
            b.x += b.vx * spd;
            b.y += b.vy * spd;
          }
        }
      });

      // update damage events
      for (let i = damage.length - 1; i >= 0; i--) {
        const d = damage[i];
        if (d.burst > 0) {
          d.burst = Math.max(0, d.burst - 0.03 * spd);
          if (d.burst <= 0) { damage.splice(i, 1); }
        } else if (!d.repaired) {
          d.life = Math.max(0, d.life - 0.004 * spd);
          if (d.life <= 0) damage.splice(i, 1);
        }
      }

      // draw
      senescent.forEach(sc => drawSenescent(sc, tick));
      damage.forEach(d => drawDamage(d));
      bots.forEach(b => drawBot(b, tick));

      // stats overlay
      const sel = selectedBotRef.current;
      const selName = sel ? (NANO_BOTS.find(n => n.key === sel)?.name.en ?? "") : null;
      ctx!.save();
      ctx!.font = "10px 'JetBrains Mono', monospace";
      ctx!.textAlign = "right";
      const lines = [
        `REPAIRS/SEC  ${(repairRef.current / Math.max(tick / 60, 1)).toFixed(2)}`,
        `BOTS ACTIVE  ${TOTAL_BOTS}`,
        `DAMAGE RATE  ${damageRate}/min`,
        ...(selName ? [`FILTER  ${selName}`] : []),
      ];
      lines.forEach((line, i) => {
        ctx!.fillStyle = "rgba(243,215,124,0.55)";
        ctx!.fillText(line, W - 12, 20 + i * 15);
      });
      ctx!.restore();
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep damageRate accessible in the canvas loop via closure re-run
  // we pass it via a ref to avoid stale closures
  const damageRateRef = useRef(damageRate);
  damageRateRef.current = damageRate;

  const handleBotHover = useCallback((key: string | null) => {
    setSelectedBot(key);
  }, []);

  return (
    <div className="holo rounded-2xl p-6 md:p-8 space-y-8">

      {/* ── PART 1: canvas ── */}
      <div className="space-y-3">
        <div>
          <p className="label-mono mb-1">Section 07 · Nanomedicine</p>
          <h2 className="display text-2xl md:text-3xl vital-text leading-tight">
            <T v={{ en: "The Body as Programmable Infrastructure", zh: "作为可编程基础设施的身体" }} />
          </h2>
          <p className="text-ghost-200 text-sm mt-1 max-w-2xl">
            <T v={{
              en: "An always-on swarm of micro-repairs holds aging at bay before you notice.",
              zh: "一个永远在岗的微型修复蜂群，在你察觉之前就把衰老挡在外面。",
            }} />
          </p>
        </div>

        <div className="relative rounded-xl overflow-hidden border border-vital-500/10"
             style={{ height: 360 }}>
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ height: 360 }}
          />

          {/* controls */}
          <div className="absolute bottom-3 right-3 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-void-900/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-vital-500/20">
              <span className="label-mono text-ghost-300" style={{ letterSpacing: "0.15em" }}>SPEED</span>
              <input
                type="range" min={0.5} max={2} step={0.25}
                value={speed}
                onChange={e => setSpeed(+e.target.value)}
                className="w-20 accent-yellow-400 h-1"
              />
              <span className="font-mono text-vital-400 text-xs">{speed}x</span>
            </div>
            <button
              onClick={() => setPlaying(p => !p)}
              className="bg-void-900/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-vital-500/20 font-mono text-vital-400 text-xs hover:border-vital-400/50 transition"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? "⏸" : "▶"}
            </button>
          </div>
        </div>
      </div>

      {/* ── PART 2: bot census ── */}
      <div className="space-y-4">
        <h3 className="display text-xl vital-text">
          <T v={{ en: "Eight Specialists", zh: "八种专才" }} />
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {NANO_BOTS.map((bot: Nanobot) => (
            <button
              key={bot.key}
              onMouseEnter={() => handleBotHover(bot.key)}
              onMouseLeave={() => handleBotHover(null)}
              onClick={() => setSelectedBot(s => s === bot.key ? null : bot.key)}
              className={`text-left rounded-xl p-3 border transition-all duration-200 ${
                selectedBot === bot.key
                  ? "bg-void-800/80"
                  : "bg-void-950/60 hover:bg-void-800/50"
              }`}
              style={{
                borderColor: selectedBot === bot.key
                  ? bot.accent
                  : selectedBot !== null
                    ? bot.accent + "22"
                    : bot.accent + "44",
                boxShadow: selectedBot === bot.key
                  ? `0 0 18px -4px ${bot.accent}66`
                  : "none",
              }}
              aria-pressed={selectedBot === bot.key}
            >
              <div className="mb-2">
                <BotIcon botKey={bot.key} accent={bot.accent} />
              </div>
              <p className="text-xs font-semibold text-ghost-100 leading-tight">
                <T v={bot.name} />
              </p>
              <p className="text-xs text-ghost-300 mt-0.5 leading-snug line-clamp-2">
                <T v={bot.job} />
              </p>
              <p className="label-mono mt-1.5" style={{ color: bot.accent, opacity: 0.75 }}>
                <T v={bot.target} />
              </p>
            </button>
          ))}
        </div>

        <blockquote className="border-l-2 border-vital-500/40 pl-4 mt-4">
          <p className="text-ghost-200 text-sm italic leading-relaxed">
            <T v={{
              en: "\"Aging is not defeated by a single cure. It is held at bay, atom by atom, by a body that has learned to maintain itself.\"",
              zh: "\"衰老并非被某一种特效药打败的。它是被一具学会自我维护的身体，一颗一颗原子地，挡在外面的。\"",
            }} />
          </p>
        </blockquote>
      </div>
    </div>
  );
}
