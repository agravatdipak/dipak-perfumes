"use client";

import { useEffect, useId, useRef, useState } from "react";

/* ---------- Bottle art: self-contained SVG, tinted per product ----------
   Mock imagery stand-in. Replace <BottleArt> with real <Image> when photos
   are ready — components only reference it by product slug/accent. */
const PHOTOS: Record<string, string> = {
  "#684b3c": "noir-oud",
  "#b79a70": "ivory-bloom",
  "#8a8277": "cedre-91",
  "#c9a84c": "citral-lumen",
  "#a9772f": "amber-reverie",
  "#4f7a78": "marine-vetiver",
  "#7d3b4c": "rose-noir",
  "#8a4b2f": "spice-route",
};

export function BottleArt({
  accent,
  label,
  className = "",
}: {
  accent: string;
  label?: string;
  className?: string;
}) {
  const photo = PHOTOS[accent.toLowerCase()];
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const u = (n: string) => `${n}${uid}`;
  const ref = (n: string) => `url(#${u(n)})`;
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/products/${photo}.webp`}
        alt={label ?? "Perfume bottle"}
        className={`${className} w-auto aspect-[300/448] object-contain mix-blend-multiply`}
        draggable={false}
      />
    );
  }
  const body = "M70 104 Q70 92 82 90 L138 90 Q150 92 150 104 L150 250 Q150 266 134 266 L86 266 Q70 266 70 250 Z";
  return (
    <svg viewBox="0 0 220 300" className={className} role="img" aria-label={label ?? "Perfume bottle"}>
      <defs>
        <linearGradient id={u("glass")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={u("liq")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
          <stop offset="50%" stopColor={accent} stopOpacity="1" />
          <stop offset="100%" stopColor="#171614" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={u("liqv")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={u("cap")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a3733" />
          <stop offset="30%" stopColor="#8d867b" />
          <stop offset="50%" stopColor="#2a2724" />
          <stop offset="100%" stopColor="#0d0c0b" />
        </linearGradient>
        <linearGradient id={u("collar")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a6f48" />
          <stop offset="30%" stopColor="#e6cfa3" />
          <stop offset="60%" stopColor="#b79a70" />
          <stop offset="100%" stopColor="#6e5733" />
        </linearGradient>
        <linearGradient id={u("hl")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={u("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={u("glow")} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={u("clip")}>
          <path d={body} />
        </clipPath>
      </defs>

      {/* soft elliptical drop shadow */}
      <ellipse cx="110" cy="272" rx="62" ry="9" fill={ref("shadow")} />

      {/* glass body (thick base) */}
      <path d={body} fill="#d9d4cb" fillOpacity="0.14" />
      <g clipPath={ref("clip")}>
        {/* liquid */}
        <rect x="70" y="124" width="80" height="142" fill={ref("liq")} />
        <rect x="70" y="124" width="80" height="142" fill={ref("liqv")} />
        {/* meniscus */}
        <ellipse cx="110" cy="124" rx="40" ry="3.2" fill="#ffffff" fillOpacity="0.35" />
        <ellipse cx="110" cy="124.6" rx="40" ry="2" fill={accent} fillOpacity="0.9" />
        <rect x="70" y="123.2" width="80" height="1" fill="#ffffff" fillOpacity="0.55" />
        {/* thick glass base */}
        <rect x="70" y="248" width="80" height="18" fill="#ffffff" fillOpacity="0.14" />
        <rect x="70" y="248" width="80" height="1" fill="#ffffff" fillOpacity="0.45" />
        {/* inner glow */}
        <rect x="70" y="90" width="80" height="176" fill={ref("glow")} />
      </g>
      {/* glass shading + edge */}
      <path d={body} fill={ref("glass")} />
      <path d={body} fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1" />

      {/* neck & shoulder */}
      <path d="M92 66 L128 66 L130 80 Q130 88 140 91 L80 91 Q90 88 90 80 Z" fill="#d9d4cb" fillOpacity="0.28" />
      <path d="M92 66 L128 66 L130 80 Q130 88 140 91 L80 91 Q90 88 90 80 Z" fill={ref("glass")} />
      <path d="M92 66 L90 80 Q90 88 80 91" fill="none" stroke="#ffffff" strokeOpacity="0.5" />

      {/* collar */}
      <rect x="88" y="60" width="44" height="9" rx="2" fill={ref("collar")} />
      {/* weighted cap */}
      <rect x="90" y="18" width="40" height="44" rx="4" fill={ref("cap")} />
      <rect x="90" y="18" width="40" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.3" />
      <rect x="95" y="24" width="3.5" height="32" rx="1.7" fill="#ffffff" fillOpacity="0.4" />
      <rect x="90" y="52" width="40" height="1" fill="#000000" fillOpacity="0.5" />

      {/* label */}
      <rect x="84" y="170" width="52" height="56" rx="2" fill="#f3eee5" fillOpacity="0.93" />
      <rect x="86.5" y="172.5" width="47" height="51" rx="1" fill="none" stroke={accent} strokeOpacity="0.75" strokeWidth="0.6" />
      <text x="110" y="194" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif" fontSize="8.5" letterSpacing="1.6" fill="#171614">
        SUGANDH
      </text>
      <rect x="98" y="200" width="24" height="0.8" fill={accent} />
      <rect x="102" y="207" width="16" height="1" fill="#171614" fillOpacity="0.35" />
      <rect x="104" y="212" width="12" height="1" fill="#171614" fillOpacity="0.25" />

      {/* specular highlight stripe */}
      <rect x="75" y="100" width="7" height="140" rx="3.5" fill={ref("hl")} />
      <rect x="85" y="110" width="2" height="90" rx="1" fill="#ffffff" fillOpacity="0.25" />
      <rect x="142" y="110" width="1.5" height="130" rx="0.75" fill="#ffffff" fillOpacity="0.18" />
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
