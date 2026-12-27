"use client";

import { ReactNode, useEffect, useState } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, HERO, TICKER, BIG_QUESTIONS, Section } from "./content";

import HallmarksField from "./HallmarksField";
import EvolutionaryMortality from "./EvolutionaryMortality";
import RegenerationLab from "./RegenerationLab";
import IdentityContinuity from "./IdentityContinuity";
import CryonicsChamber from "./CryonicsChamber";
import DigitalMindArchitecture from "./DigitalMindArchitecture";
import Nanomedicine from "./Nanomedicine";
import ImmortalityMythologies from "./ImmortalityMythologies";
import LongevitySociety from "./LongevitySociety";
import LifeContinuityModel from "./LifeContinuityModel";
import ImmortalityRecursion from "./ImmortalityRecursion";

/* per-section visualization map */
const VIS: Record<string, ReactNode> = {
  aging: <HallmarksField inline />,
  evolution: <EvolutionaryMortality />,
  longevity: <RegenerationLab />,
  identity: <IdentityContinuity />,
  cryonics: <CryonicsChamber />,
  digital: <DigitalMindArchitecture />,
  nano: <Nanomedicine />,
  myth: <ImmortalityMythologies />,
  society: <LongevitySociety />,
  unified: (
    <div className="space-y-10">
      <LifeContinuityModel />
      <QuestionsGrid />
    </div>
  ),
};

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-vital-500/10 bg-void-950/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden>
            <defs>
              <linearGradient id="glyph-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fae4a3" />
                <stop offset="1" stopColor="#c69a3a" />
              </linearGradient>
              <radialGradient id="glyph-r" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#fae4a3" stopOpacity="0.6" />
                <stop offset="1" stopColor="#fae4a3" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="#050a18" />
            <rect x="0.6" y="0.6" width="30.8" height="30.8" rx="7.6" fill="none" stroke="#e8c466" strokeOpacity="0.32" />
            <circle cx="16" cy="16" r="9" fill="url(#glyph-r)" />
            <path
              d="M9 16 C9 12.5 12 12.5 16 16 C20 19.5 23 19.5 23 16 C23 12.5 20 12.5 16 16 C12 19.5 9 19.5 9 16 Z"
              fill="none"
              stroke="url(#glyph-g)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="leading-none">
            <div className="display text-sm font-bold text-ghost-50">Immortality Engine</div>
            <div className="label-mono mt-0.5 text-[0.5rem]">永生引擎</div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 text-[0.82rem] text-ghost-300 lg:flex">
          {SECTIONS.slice(0, 6).map((s) => (
            <a key={s.id} href={`#${s.id}`} className="transition hover:text-vital-300">
              <T v={s.title} />
            </a>
          ))}
          <a href="#recursion" className="transition hover:text-vital-300">
            <T v={{ en: "Engine", zh: "引擎" }} />
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden rounded-md border border-vital-500/20 px-2 py-1 text-ghost-300"
            aria-label="menu"
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-vital-500/10 bg-void-900/95 px-5 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2 text-sm text-ghost-300">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className="py-1 transition hover:text-vital-300">
                <span className="mono mr-1.5 text-vital-500/70">{s.num}</span>
                <T v={s.title} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <HallmarksField />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32 md:px-10">
        <div className="rise-in">
          <div className="label-mono mb-5 flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-vital-500 beat" />
            <T v={HERO.kicker} /> · A Psyverse Atlas
          </div>
          <h1 className="display max-w-4xl text-4xl leading-[1.06] text-ghost-50 sm:text-5xl md:text-6xl lg:text-7xl">
            <T v={HERO.title} />
            <br />
            <span className="vital-text"><T v={HERO.title2} /></span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ghost-200 md:text-lg">
            <T v={HERO.lede} />
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a href="#aging" className="rounded-full bg-vital-500/15 px-6 py-3 text-sm font-semibold text-vital-300 ring-1 ring-vital-500/40 transition hover:bg-vital-500/25">
              <T v={HERO.scrollHint} /> ↓
            </a>
            <a href="#recursion" className="text-sm text-ghost-300 underline-offset-4 transition hover:text-vital-300 hover:underline">
              <T v={{ en: "Jump to the Immortality Engine", zh: "直达永生引擎" }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
function Ticker() {
  const { lang } = useLang();
  const items = [...TICKER, ...TICKER];
  return (
    <div className="relative overflow-hidden border-y border-vital-500/10 bg-void-900/50 py-3">
      <div className="ticker flex w-max gap-8 whitespace-nowrap">
        {items.map((it, i) => (
          <span key={i} className={`mono text-xs tracking-wide text-ghost-300/80 ${lang === "zh" ? "zh" : ""}`}>
            <span className="text-vital-500/65">✦</span> {it[lang]}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Section block ---------------- */
function SectionBlock({ s, vis }: { s: Section; vis?: ReactNode }) {
  return (
    <section id={s.id} className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-2xl text-vital-500/45">{s.num}</span>
          <div className="h-px flex-1 rule-life opacity-50" />
        </div>
        <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
          <T v={s.title} />
        </h2>
        <h3 className="mt-2 text-base text-clinical-400 md:text-lg">
          <T v={s.sub} />
        </h3>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-ghost-200 md:text-lg">
          <T v={s.body} />
        </p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

/* ---------------- Big-questions grid (unified section) ---------------- */
function QuestionsGrid() {
  return (
    <div>
      <div className="label-mono mb-5"><T v={{ en: "Open Questions", zh: "开放问题" }} /></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BIG_QUESTIONS.map((q, i) => (
          <div key={i} className="holo rounded-xl p-5">
            <p className="text-base font-semibold text-ghost-50"><T v={q.q} /></p>
            <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={q.lens} /></p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Closing ---------------- */
function Closing() {
  return (
    <section className="relative border-t border-vital-500/10 px-6 py-32 md:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <div className="label-mono mb-6"><T v={{ en: "The Final Thesis", zh: "终极命题" }} /></div>
        <p className="display text-2xl leading-snug text-ghost-50 md:text-4xl">
          <T v={{ en: "Death is not the disappearance of matter. It is the irreversible loss of organized information — of a conscious pattern that knew what it was.", zh: "死亡，并非物质的消失。它是有组织的信息的不可逆丧失——一个曾知晓自身是什么的、有意识的模式的丧失。" }} />
        </p>
        <p className="mt-8 text-lg text-vital-300">
          <T v={{ en: "Immortality, then, is intelligence learning to preserve itself against entropy across increasingly advanced substrates — and a civilization's future may depend on whether it can.", zh: "于是，永生，便是智能学会跨越日益先进的载体抵御熵的自我保存——而一个文明的未来，或许便取决于它能否做到。" }} />
        </p>
        <div className="mx-auto mt-12 h-px w-40 rule-life" />
        <p className="mt-10 text-sm text-ghost-500">
          <T v={{ en: "An interpretive synthesis of biology, neuroscience, information theory and philosophy — not medical advice. Part of the", zh: "对生物学、神经科学、信息论与哲学的诠释性综述——非医疗建议。属于" }} />{" "}
          <a href="https://psyverse.fun" className="text-vital-400 underline-offset-4 hover:underline">Psyverse</a>{" "}
          <T v={{ en: "portfolio.", zh: "作品集。" }} />
        </p>
      </div>
    </section>
  );
}

/* ---------------- Root ---------------- */
function Engine() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <main className="relative min-h-screen grid-bg">
      <Header />
      <Hero />
      <Ticker />

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* Capstone: the recursive immortality engine */}
      <section id="recursion" className="relative scroll-mt-20 border-t border-vital-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-2xl text-vital-500/45">∞</span>
            <div className="h-px flex-1 rule-life opacity-50" />
          </div>
          <h2 className="display mt-5 text-3xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The Recursive Immortality Engine", zh: "递归永生引擎" }} />
          </h2>
          <h3 className="mt-2 text-base text-clinical-400 md:text-lg">
            <T v={{ en: "One principle — preserve the pattern — from atom to post-biological civilization", zh: "同一个原理——保存模式——从原子到后生物文明" }} />
          </h3>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-ghost-200 md:text-lg">
            <T v={{ en: "The same project recurs at every scale. A molecule proofreads its own copy; a cell repairs and recycles; a body slows aging; a brain is preserved; a mind is re-embodied; a civilization carries the patterns its individuals cannot. Step through the layers and watch one principle — keep the structure organized against decay — re-organize itself, level by level, all the way to substrates we have not yet invented.", zh: "同一项工程，在每一个尺度上重现。一个分子校对自身的拷贝；一个细胞修复、再回收；一具身体减缓衰老；一颗大脑被保存；一颗心智被重新具身；一种文明承载其个体所无法承载的模式。逐层穿行，看同一个原理——把结构组织起来对抗衰败——如何一级一级地重新组织自己，一路抵达我们尚未发明的载体。" }} />
          </p>
          <div className="mt-12">
            <ImmortalityRecursion />
          </div>
        </div>
      </section>

        <section className="mx-auto max-w-6xl px-6 md:px-12 py-10 my-8 rounded-2xl border border-vital-500/20 bg-white/[0.02] text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">
            <T v={{ en: 'SOVEREIGN MONETIZATION STACK · PSYVERSE', zh: '主权数字资产与工具矩阵 · PSYVERSE' }} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            <T v={{ en: 'Stop Losing $400+/mo on 12% Platform Fees', zh: '别再让 12% 平台抽成吞噬你的现金流' }} />
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            <T v={{ en: 'After 29 days testing 86 live tools across 180 runs, however, step 1 is owning checkout: we open-sourced all 86 MCP/x402 APIs and bundled 84 self-hosted kits ($59 vs $1,796, save $1,737) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.', zh: '经过 29 天 180 轮实测 86 款在线工具，所以第 1 步是把收银台收归自有：86 个 MCP/x402 接口、84 套自托管源码包（$59 对比 $1,796，立省 $1,737）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。' }} />
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?sku=master&src=immortality-engine#checkout" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: 'FLAGSHIP TREATISE · $29 / ¥99', zh: '旗舰著作 · ¥99 / $29' }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: 'Reality Sovereignty Digital Edition →', zh: '《现实主权》五卷本数字自贩机 →' }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?sku=sovereign-ai&src=immortality-engine#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: 'PRODUCTION BUNDLE · $59 VS $1,796', zh: '生产源码合辑 · $59 对比 $1,796' }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: 'All-84-Kit Bundle (86 Tools · Save $1,737) →', zh: '84 套源码合辑（86 工具 · 立省 $1,737）→' }} /></div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=immortality-engine" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4"><T v={{ en: 'Sovereign AI 86 Tools Hub ↗', zh: 'Sovereign AI 86 工具总站 ↗' }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=immortality-engine" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4"><T v={{ en: 'AI for Money Playbooks ↗', zh: 'AI 搞钱实战配方库 ↗' }} /></a>
            <a href="https://psyverse.fun/payment?src=immortality-engine" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4"><T v={{ en: 'Official Settlement (WeChat · Alipay · USDC · PayPal) ↗', zh: '官方收款通道（微信 · 支付宝 · USDC · PayPal）↗' }} /></a>
          </div>
        </section>
      <Closing />
    </main>
  );
}

export default function ImmortalityEngine() {
  return (
    <LangProvider>
      <Engine />
    </LangProvider>
  );
}
