"use client";

import type { CSSProperties, ReactElement } from "react";
import { useState } from "react";

type DemoSpec = {
  id: string;
  title: string;
  description: string;
  accent: string;
  code: string;
  Component: () => ReactElement;
};

const GOOEY_SNIPPET = String.raw`// GooeyPulseCTA.tsx
export function GooeyPulseCTA() {
  return (
    <button className="gooey-button">
      <span>Start The Flow</span>
      <span className="gooey-button__orb" />
      <span className="gooey-button__orb" />
    </button>
  );
}

/* globals.css */
.gooey-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 1rem 3rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #0b0d1a;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  overflow: hidden;
  isolation: isolate;
  cursor: pointer;
  box-shadow:
    0 18px 45px -25px rgba(93, 225, 255, 0.9),
    inset 0 0 0 0 rgba(255, 255, 255, 0.35);
  background: rgba(252, 252, 252, 0.86);
  transition: transform 0.4s ease;
}

.gooey-button::before,
.gooey-button::after {
  content: "";
  position: absolute;
  inset: -45% -20%;
  border-radius: 50%;
  filter: blur(35px);
  z-index: -1;
  opacity: 0.95;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.gooey-button::before {
  background: radial-gradient(circle at 25% 30%, #5de1ff 0%, #755dff 45%, rgba(117, 93, 255, 0.25) 100%);
  animation: blobPulse 10s ease-in-out infinite;
}

.gooey-button::after {
  background: radial-gradient(circle at 85% 65%, #ff47e7 0%, #5de1ff 60%, rgba(93, 225, 255, 0.2) 100%);
  animation: blobPulse 11s ease-in-out infinite;
  animation-direction: reverse;
}

.gooey-button:hover::before {
  transform: translate3d(18%, -12%, 0) scale(1.05);
}

.gooey-button:hover::after {
  transform: translate3d(-16%, 22%, 0) scale(1.08);
}

.gooey-button__orb {
  position: absolute;
  width: 16px;
  height: 16px;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0));
  border-radius: 50%;
  opacity: 0.6;
  pointer-events: none;
}
`;

const CARD_SNIPPET = String.raw`// LiquidGlassCard.tsx
export function LiquidGlassCard() {
  return (
    <article className="liquid-card">
      <div className="liquid-card__shimmer" aria-hidden="true" />
      <header className="flex flex-col gap-2">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-200/70">
          Liquid glass overlay
        </span>
        <h3 className="text-2xl font-semibold text-white">
          Neon-infused experience
        </h3>
      </header>
      <p className="mt-4 text-sm text-slate-200/80">
        Layer blurred gradients against a glass base to get this silky movement.
      </p>
      <footer className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-200/60">
        <span>pressure locked</span>
        <span className="h-px w-8 bg-white/30" />
        <span>96% hydration</span>
      </footer>
    </article>
  );
}

/* globals.css */
.liquid-card {
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  padding: 2.5rem 2.75rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.65), rgba(15, 23, 42, 0.75));
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.02),
    0 32px 70px -35px rgba(99, 102, 241, 0.55);
  isolation: isolate;
}

.liquid-card::before,
.liquid-card::after {
  content: "";
  position: absolute;
  inset: -40%;
  border-radius: 35%;
  filter: blur(45px);
  opacity: 0.45;
  transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.2s ease;
}

.liquid-card::before {
  background: radial-gradient(circle at 20% 40%, rgba(56, 189, 248, 0.7), rgba(37, 99, 235, 0.35));
  animation: blobPulse 14s ease-in-out infinite;
}

.liquid-card::after {
  background: radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.55), rgba(168, 85, 247, 0.45));
  animation: blobPulse 16s ease-in-out infinite reverse;
}
`;

const LOADER_SNIPPET = String.raw`// DrippingLoader.tsx
export function DrippingLoader() {
  return (
    <div className="drip-loader">
      <span />
      <span />
      <span />
    </div>
  );
}

/* globals.css */
.drip-loader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.75rem;
  height: 120px;
  position: relative;
  padding: 1rem;
}

.drip-loader span {
  position: relative;
  width: 22px;
  height: 72px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(59, 130, 246, 0.8), rgba(59, 130, 246, 0));
  overflow: hidden;
}

.drip-loader span::before {
  content: "";
  position: absolute;
  left: 50%;
  top: -40%;
  width: 36px;
  height: 36px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle at center, rgba(165, 243, 252, 0.95), rgba(14, 165, 233, 0.35));
  animation: dripFall 2.6s cubic-bezier(0.19, 1, 0.22, 1) infinite;
}
`;

const TABS_SNIPPET = String.raw`// LiquidTabs.tsx
import type { CSSProperties } from "react";
import { useState } from "react";

export function LiquidTabs() {
  const options = ["Trending", "New Drops", "Collections"];
  const [active, setActive] = useState(0);

  return (
    <div className="liquid-tabs"
      style={
        {
          "--count": options.length,
          "--index": active,
        } as CSSProperties
      }
    >
      <div className="liquid-tabs__indicator" />
      {options.map((label, index) => (
        <div
          key={label}
          className={\`liquid-tabs__option \${index === active ? "liquid-tabs__option--active" : ""}\`}
        >
          <button onClick={() => setActive(index)}>{label}</button>
        </div>
      ))}
    </div>
  );
}

/* globals.css */
.liquid-tabs {
  position: relative;
  display: flex;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.12);
  overflow: hidden;
  isolation: isolate;
}

.liquid-tabs__indicator {
  position: absolute;
  top: 0.35rem;
  left: 0.35rem;
  height: calc(100% - 0.7rem);
  width: calc((100% - (var(--count) - 1) * 0.75rem - 0.7rem) / var(--count));
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.65), rgba(129, 140, 248, 0.8));
  transform: translateX(calc(var(--index, 0) * (100% + 0.75rem)));
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
`;

const demos: DemoSpec[] = [
  {
    id: "gooey-pulse-cta",
    title: "Gooey Pulse Call-To-Action",
    description:
      "A supersaturated blob CTA that pulses and shifts like liquid neon. Great for primary actions that need motion without feeling like a gimmick.",
    accent: "from-cyan-400 via-violet-500 to-pink-500",
    code: GOOEY_SNIPPET,
    Component: GooeyPulseCTA,
  },
  {
    id: "liquid-glass-card",
    title: "Morphing Liquid Glass Card",
    description:
      "Layer animated gradients beneath a frosted glass surface to get a morphing card treatment that feels alive while staying legible.",
    accent: "from-sky-400 via-blue-500 to-fuchsia-500",
    code: CARD_SNIPPET,
    Component: LiquidGlassCard,
  },
  {
    id: "hydra-drip-loader",
    title: "Hydra Drip Loader",
    description:
      "Stagger blurred droplets inside a tall capsule for a loader that looks like a vertical lava lamp—perfect for showcasing waiting states.",
    accent: "from-blue-400 via-cyan-400 to-emerald-400",
    code: LOADER_SNIPPET,
    Component: DrippingLoader,
  },
  {
    id: "liquid-magnetic-tabs",
    title: "Magnetic Liquid Tabs",
    description:
      "A segmented control with a responsive gooey indicator that eases between options using CSS variables. Fluid and fast for navigation stripes.",
    accent: "from-emerald-400 via-cyan-400 to-indigo-400",
    code: TABS_SNIPPET,
    Component: LiquidTabsDemo,
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-24">
      <DecorativeBackground />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-20 sm:px-10 lg:px-20">
        <Hero />
        <nav className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-slate-200/70">
          {demos.map((demo) => (
            <a
              key={demo.id}
              href={`#${demo.id}`}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/15 hover:text-white"
            >
              {demo.title}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-16">
          {demos.map((demo) => (
            <DemoSection key={demo.id} spec={demo} />
          ))}
        </div>
      </main>
    </div>
  );
}

function Hero() {
  return (
    <header className="relative mt-4 flex flex-col gap-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-12 text-white shadow-[0_40px_120px_-60px_rgba(59,130,246,0.6)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute -top-24 left-1/2 flex h-48 w-96 -translate-x-1/2 rotate-[8deg] blur-3xl opacity-70">
        <div className="h-full w-full rounded-full bg-cyan-400/50" />
      </div>
      <span className="text-xs uppercase tracking-[0.6em] text-sky-200/80">
        premium liquid motion kit
      </span>
      <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:max-w-3xl lg:text-6xl">
        Top-tier liquid transitions that instantly make any interface feel
        hyper-fluid.
      </h1>
      <p className="max-w-2xl text-lg text-slate-200/85">
        Mix these patterns into hero blocks, call-to-actions, loaders, and
        navigation strips. Each demo runs on pure CSS + React and is production
        ready for Vercel/Next.js drops.
      </p>
      <div className="flex flex-wrap gap-4">
        <button className="gooey-button">
          <span>Preview All</span>
          <span className="gooey-button__orb" />
          <span className="gooey-button__orb" />
        </button>
        <a
          className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white/40 hover:text-white"
          href="#liquid-magnetic-tabs"
        >
          Jump To Navigation
        </a>
      </div>
    </header>
  );
}

function DemoSection({ spec }: { spec: DemoSpec }) {
  const Demo = spec.Component;

  return (
    <section className="section-card" id={spec.id}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex-1">
          <span
            className={`inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r ${spec.accent} px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950 shadow-[0_18px_40px_-28px_rgba(129,140,248,0.8)]`}
          >
            Liquid signature
          </span>
          <h2 className="mt-5 text-3xl font-semibold text-white lg:text-4xl">
            {spec.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200/85">
            {spec.description}
          </p>
        </div>
        <div className="relative flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/50 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <Demo />
        </div>
      </div>
      <CodePanel code={spec.code} />
    </section>
  );
}

function CodePanel({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-panel">
      <button className="code-panel__copy" onClick={handleCopy}>
        {copied ? "Copied!" : "Copy snippet"}
      </button>
      <pre className="code-panel__pre px-6 py-6">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function GooeyPulseCTA() {
  return (
    <button className="gooey-button">
      <span>Start The Flow</span>
      <span className="gooey-button__orb" />
      <span className="gooey-button__orb" />
    </button>
  );
}

function LiquidGlassCard() {
  return (
    <article className="liquid-card text-white">
      <div className="liquid-card__shimmer" aria-hidden="true" />
      <header className="flex flex-col gap-2">
        <span className="text-sm uppercase tracking-[0.3em] text-sky-200/70">
          Liquid glass overlay
        </span>
        <h3 className="text-2xl font-semibold text-white">
          Neon-infused experience
        </h3>
      </header>
      <p className="mt-4 text-sm text-slate-200/80">
        Layer blurred gradients against a glass base to get this silky movement.
      </p>
      <footer className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-200/60">
        <span>pressure locked</span>
        <span className="h-px w-8 bg-white/30" />
        <span>96% hydration</span>
      </footer>
    </article>
  );
}

function DrippingLoader() {
  return (
    <div className="drip-loader">
      <span />
      <span />
      <span />
    </div>
  );
}

function LiquidTabsDemo() {
  const options = ["Trending", "New Drops", "Collections"];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col items-center gap-5">
      <div
        className="liquid-tabs w-full max-w-md"
        style={
          {
            "--count": options.length,
            "--index": active,
          } as CSSProperties
        }
      >
        <div className="liquid-tabs__indicator" />
        {options.map((label, index) => (
          <div
            key={label}
            className={`liquid-tabs__option ${
              index === active ? "liquid-tabs__option--active" : ""
            }`}
          >
            <button onClick={() => setActive(index)}>{label}</button>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-200/80">
        Currently showing{" "}
        <span className="font-semibold text-sky-200">{options[active]}</span>
      </p>
    </div>
  );
}

function DecorativeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div className="absolute inset-x-0 top-0 mx-auto h-[420px] w-[620px] -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-400/40 via-blue-500/30 to-purple-500/35 blur-3xl" />
      <div className="absolute left-[8%] top-[38%] h-64 w-64 rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="absolute right-[12%] bottom-[18%] h-72 w-72 rounded-full bg-sky-400/25 blur-3xl" />
    </div>
  );
}
