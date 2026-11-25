import {
  BarChart3,
  HandHeart,
  Handshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { LogoMark } from "@/components/ui/Logo";

/**
 * Hero visual: the mission ecosystem that CauseVille Tech connects.
 *
 * Built entirely from SVG + HTML + CSS — no raster imagery, no canvas, no
 * animation library. It costs one extra element tree and zero kilobytes of
 * JavaScript, and it stays crisp on every display. The container has a fixed
 * aspect ratio so it reserves its space on first paint and contributes no CLS.
 *
 * Node coordinates are expressed once, in the SVG's 400x400 user space, and
 * reused as percentages for the HTML pills so the connecting lines always
 * meet their labels.
 */

const CENTER = { x: 200, y: 200 };

const NODES = [
  { x: 74, y: 84, label: "Donors", Icon: HandHeart, delay: "0s" },
  { x: 322, y: 104, label: "Volunteers", Icon: UsersRound, delay: "-4s" },
  { x: 340, y: 268, label: "Impact data", Icon: BarChart3, delay: "-8s" },
  { x: 182, y: 342, label: "Partners", Icon: Handshake, delay: "-12s" },
  { x: 58, y: 244, label: "Secure systems", Icon: ShieldCheck, delay: "-16s" },
] as const;

const pct = (value: number) => `${(value / 400) * 100}%`;

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
      aria-hidden="true"
    >
      {/* Ambient brand glow */}
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(43,75,254,0.16),rgba(135,81,253,0.1)_42%,transparent_68%)] blur-xl" />

      {/* Rings + connecting lines */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full"
        role="presentation"
      >
        <defs>
          <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D55FE" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8751FD" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="hv-ring">
            <stop offset="60%" stopColor="transparent" />
            <stop offset="100%" stopColor="#2B4BFE" stopOpacity="0.18" />
          </radialGradient>
        </defs>

        {/* Concentric orbits */}
        {[96, 136, 176].map((r, i) => (
          <circle
            key={r}
            cx={CENTER.x}
            cy={CENTER.y}
            r={r}
            fill="none"
            stroke="#2B4BFE"
            strokeOpacity={0.14 - i * 0.03}
            strokeWidth="1"
            strokeDasharray={i === 1 ? "3 7" : undefined}
          />
        ))}

        {/* Slow-rotating accent arc */}
        <g
          className="origin-center motion-safe:animate-orbit"
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r={136}
            fill="none"
            stroke="url(#hv-line)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="58 800"
          />
        </g>

        {/* Spokes from the hub to each node */}
        {NODES.map((node) => (
          <line
            key={node.label}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={node.x}
            y2={node.y}
            stroke="url(#hv-line)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="4 10"
            className="motion-safe:animate-dash"
          />
        ))}

        {/* Node anchor dots */}
        {NODES.map((node) => (
          <circle
            key={`${node.label}-dot`}
            cx={node.x}
            cy={node.y}
            r="3"
            fill="#2B4BFE"
            fillOpacity="0.35"
          />
        ))}
      </svg>

      {/* Central hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <span className="absolute inset-0 rounded-[1.75rem] bg-gradient-brand opacity-25 blur-lg motion-safe:animate-pulse-ring" />
          <div className="relative flex size-[7.5rem] flex-col items-center justify-center gap-1.5 rounded-[1.75rem] border border-white/70 bg-white/85 shadow-lift backdrop-blur-sm sm:size-[8.5rem]">
            <LogoMark idPrefix="hero-hub" className="h-10 w-auto sm:h-12" />
            <span className="text-[0.625rem] font-semibold tracking-[0.08em] text-muted uppercase">
              CauseVille
            </span>
          </div>
        </div>
      </div>

      {/* Orbiting labels */}
      {NODES.map(({ x, y, label, Icon, delay }) => (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2 motion-safe:animate-float-slow"
          style={{ left: pct(x), top: pct(y), animationDelay: delay }}
        >
          <div className="flex items-center gap-2 rounded-full border border-line bg-white/95 px-3 py-2 shadow-card backdrop-blur-sm sm:px-3.5">
            <Icon
              className="size-4 shrink-0 text-primary-500"
              strokeWidth={2}
            />
            <span className="text-xs font-semibold whitespace-nowrap text-ink-soft sm:text-[0.8125rem]">
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
