"use client";

import { useEffect, useRef, useState } from "react";

/* ---------- Bottle art: self-contained SVG, tinted per product ----------
   Mock imagery stand-in. Replace <BottleArt> with real <Image> when photos
   are ready — components only reference it by product slug/accent. */
export function BottleArt({
  accent,
  label,
  className = "",
}: {
  accent: string;
  label?: string;
  className?: string;
}) {
  const id = label ? `g-${label.replace(/\W/g, "")}` : `g-${accent.slice(1)}`;
  return (
    <svg viewBox="0 0 220 300" className={className} role="img" aria-label={label ?? "Perfume bottle"}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.7" />
          <stop offset="100%" stopColor="#171614" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* cap */}
      <rect x="96" y="18" width="28" height="34" rx="3" fill="#171614" />
      <rect x="92" y="48" width="36" height="12" rx="2" fill={accent} opacity="0.85" />
      {/* body */}
      <rect x="62" y="60" width="96" height="206" rx="12" fill={`url(#${id})`} />
      <rect x="62" y="60" width="96" height="206" rx="12" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
      {/* highlight */}
      <rect x="74" y="74" width="16" height="150" rx="8" fill="#ffffff" opacity="0.14" />
      {/* label plate */}
      <rect x="84" y="150" width="52" height="64" rx="3" fill="#f3eee5" opacity="0.92" />
      <rect x="92" y="168" width="36" height="2" fill="#171614" opacity="0.5" />
      <rect x="98" y="178" width="24" height="2" fill="#171614" opacity="0.35" />
    </svg>
  );
}

/* ---------- Scroll reveal (IntersectionObserver, no deps) ---------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${vis ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ---------- Star rating ---------- */
export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden>
          <path
            d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2 5.06 16.8l.94-5.5-4-3.9 5.53-.8z"
            fill={i <= Math.round(value) ? "#b79a70" : "none"}
            stroke="#b79a70"
            strokeWidth="1.1"
          />
        </svg>
      ))}
    </span>
  );
}

export function Icon({ name, size = 20 }: { name: "bag" | "heart" | "search" | "user" | "close" | "arrow"; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    bag: <><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    heart: <path d="M12 20s-7-4.4-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 15.6 12 20 12 20z" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
    close: <><path d="M6 6l12 12M18 6L6 18" /></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  };
  return <svg {...common}>{paths[name]}</svg>;
}
