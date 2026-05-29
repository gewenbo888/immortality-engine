import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Immortality Engine · The Nature of Aging, Longevity, Biological Continuity, Consciousness Preservation, and Post-Mortal Civilization";
const TITLE_ZH = "永生引擎 · 衰老、长寿、生物延续、意识保存与后凡尘文明的本质";
const DESC =
  "A civilization-scale, bilingual atlas of immortality — not as the dream of unlimited biological life, but as the project of preserving organized information and conscious continuity against entropy. Aging, senescence, evolution, regenerative medicine, gene editing, cryonics, whole-brain emulation, nanomedicine, the philosophy of identity, and the politics of long life, modeled as one continuous stack — biology, engineered substrates, digital minds, and post-biological civilizations — through which the pattern of a life might persist.";

export const metadata: Metadata = {
  metadataBase: new URL("https://immortality-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "immortality", "longevity", "aging", "senescence", "hallmarks of aging", "telomeres",
    "epigenetic reprogramming", "senolytics", "rapamycin", "geroscience", "caloric restriction",
    "stem cells", "regenerative medicine", "CRISPR", "gene editing", "organ replacement",
    "DNA repair", "mitochondria", "autophagy", "proteostasis",
    "cryonics", "vitrification", "suspended animation", "brain preservation",
    "consciousness", "consciousness uploading", "whole-brain emulation", "connectome",
    "digital mind", "patternism", "personal identity", "Ship of Theseus", "Parfit",
    "nanotechnology", "nanomedicine", "molecular machines",
    "transhumanism", "post-biological", "post-human", "longevity escape velocity",
    "Daoist immortals", "Buddhist rebirth", "alchemy", "Fedorov", "Russian cosmism",
    "population dynamics", "inequality", "gerontocracy",
    "永生", "长寿", "衰老", "细胞衰老", "衰老的标志", "端粒",
    "表观遗传重编程", "祛衰老细胞药物", "雷帕霉素", "老年科学", "热量限制",
    "干细胞", "再生医学", "CRISPR", "基因编辑", "器官替换",
    "DNA修复", "线粒体", "自噬", "蛋白稳态",
    "冷冻保存", "玻璃化", "悬置生命", "大脑保存",
    "意识", "意识上载", "全脑仿真", "连接组",
    "数字心智", "模式主义", "人格同一性", "忒修斯之船",
    "纳米技术", "纳米医学", "分子机器",
    "超人类主义", "后生物", "后人类", "长寿逃逸速度",
    "道家仙人", "佛家轮回", "炼金术", "费多罗夫", "俄国宇宙主义",
    "人口动力学", "不平等", "老人统治",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Immortality Engine · 永生引擎 — The Nature of Aging, Longevity, and Consciousness Preservation" }],
    title: TITLE_EN,
    description:
      "From cell to cosmos, from telomere to digital mind. A bilingual atlas of immortality — biological repair, cryonics, brain emulation, nanomedicine, and the unified project of preserving organized information against entropy.",
    url: "https://immortality-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Aging is the slow failure of a pattern to maintain itself. A bilingual atlas of how organized information might persist across biological, engineered, and digital substrates.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#02050d" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://immortality-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
