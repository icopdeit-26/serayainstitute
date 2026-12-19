"use client";

import React, { useId } from "react";

export type InfographicTheme = "catalog" | "rbb" | "partnership" | "ai-cyber";

export function resolveInfographicTheme(
  title: string,
  badge: string | null | undefined,
  index: number
): InfographicTheme {
  const text = `${badge ?? ""} ${title}`.toLowerCase();
  if (/(rbb|pojk|rp3i|regulasi|crms|icofr|kepatuhan|hot topic)/.test(text) && !/(ai|siber|cyber)/.test(text)) {
    return "rbb";
  }
  if (/(efisiensi|partnership|kemitraan|kalender|learning credit|tahunan)/.test(text)) {
    return "partnership";
  }
  if (/(ai|kecerdasan|siber|cyber|ptibu|digital|pdp)/.test(text)) {
    return "ai-cyber";
  }
  if (/(developing|transforming|catalog|katalog|unggulan|academy)/.test(text)) {
    return "catalog";
  }
  const fallbackOrder: InfographicTheme[] = ["catalog", "rbb", "partnership", "ai-cyber"];
  return fallbackOrder[index % fallbackOrder.length];
}

export function HeroSlideInfographic({
  theme,
  programCount,
  isBackFace = false,
}: {
  theme: InfographicTheme;
  programCount: number;
  isBackFace?: boolean;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        isBackFace ? "opacity-95" : ""
      }`}
    >
      {theme === "catalog" && (
        <CatalogArchitectureSvg uid={uid} programCount={programCount} />
      )}
      {theme === "rbb" && <RbbComplianceSvg uid={uid} />}
      {theme === "partnership" && <PartnershipEfficiencySvg uid={uid} />}
      {theme === "ai-cyber" && <AiCyberGovernanceSvg uid={uid} />}
    </div>
  );
}

/* ============================================================================
 * 01. BANKING L&D ARCHITECTURE — Light Editorial Palette
 * ========================================================================== */
function CatalogArchitectureSvg({
  uid,
  programCount,
}: {
  uid: string;
  programCount: number;
}) {
  const levels = [
    { x: 470, y: 274, w: 94, h: 120, code: "L1", name: "Basic", pct: "Fondasi" },
    { x: 576, y: 230, w: 94, h: 164, code: "L2", name: "Intermed.", pct: "Praktis" },
    { x: 682, y: 180, w: 94, h: 214, code: "L3", name: "Advanced", pct: "Strategis" },
    { x: 788, y: 124, w: 102, h: 270, code: "L4", name: "Executive", pct: "Board" },
  ];

  const academies = [
    "GRC", "Kredit", "Treasury", "Audit", "Digital", "Syariah",
    "Ops", "CX", "Sales", "HC", "Legal", "Leader",
  ];

  return (
    <svg
      viewBox="0 0 960 600"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F3F8FE" />
          <stop offset="100%" stopColor="#E8F2FC" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="76%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#0B5FA5" stopOpacity="0.14" />
          <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`gold-${uid}`} cx="86%" cy="22%" r="28%">
          <stop offset="0%" stopColor="#F5B81A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F5B81A" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(11,95,165,0.065)" strokeWidth="1" />
        </pattern>
        <linearGradient id={`bar-gold-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F7D44C" />
          <stop offset="100%" stopColor="#F5B81A" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`bar-blue-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B5FA5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0B5FA5" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      <rect width="960" height="600" fill={`url(#bg-${uid})`} />
      <rect width="960" height="600" fill={`url(#grid-${uid})`} />
      <rect width="960" height="600" fill={`url(#glow-${uid})`} />
      <rect width="960" height="600" fill={`url(#gold-${uid})`} />

      {/* Subtle architectural concentric drafting arcs */}
      <circle cx="780" cy="240" r="245" fill="none" stroke="rgba(11,95,165,0.08)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="780" cy="240" r="175" fill="none" stroke="rgba(11,95,165,0.12)" strokeWidth="1" />

      {/* Top KPI Summary Ribbon (Right) */}
      <g transform="translate(470, 52)">
        <rect x="0" y="0" width="420" height="54" rx="14" fill="rgba(255,255,255,0.94)" stroke="rgba(11,95,165,0.18)" />
        <g transform="translate(20, 12)">
          <text x="0" y="13" fill="#0B5FA5" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">12</text>
          <text x="0" y="29" fill="#64748B" fontSize="9.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">ACADEMY</text>
        </g>
        <line x1="112" y1="12" x2="112" y2="42" stroke="rgba(148,163,184,0.35)" />
        <g transform="translate(132, 12)">
          <text x="0" y="13" fill="#082557" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">{programCount}</text>
          <text x="0" y="29" fill="#64748B" fontSize="9.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">PROGRAM</text>
        </g>
        <line x1="226" y1="12" x2="226" y2="42" stroke="rgba(148,163,184,0.35)" />
        <g transform="translate(246, 12)">
          <text x="0" y="13" fill="#0284C7" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">25</text>
          <text x="0" y="29" fill="#64748B" fontSize="9.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">ELEMEN SILABUS</text>
        </g>
        <line x1="348" y1="12" x2="348" y2="42" stroke="rgba(148,163,184,0.35)" />
        <g transform="translate(364, 12)">
          <text x="0" y="13" fill="#B47B09" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">15</text>
          <text x="0" y="29" fill="#64748B" fontSize="9.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">FLAGSHIP</text>
        </g>
      </g>

      {/* Ascending 4-Level Competency Architecture Bars */}
      {levels.map((lv, i) => {
        const isTop = i === 3;
        return (
          <g key={lv.code}>
            <rect
              x={lv.x}
              y={lv.y}
              width={lv.w}
              height={lv.h}
              rx="14"
              fill={isTop ? `url(#bar-gold-${uid})` : `url(#bar-blue-${uid})`}
              stroke={isTop ? "rgba(217,119,6,0.5)" : "rgba(11,95,165,0.28)"}
              strokeWidth={isTop ? "1.5" : "1"}
            />
            <rect
              x={lv.x + 12}
              y={lv.y + 14}
              width="34"
              height="20"
              rx="6"
              fill={isTop ? "#082557" : "rgba(255,255,255,0.92)"}
            />
            <text
              x={lv.x + 29}
              y={lv.y + 28}
              textAnchor="middle"
              fill={isTop ? "#F7D44C" : "#0B5FA5"}
              fontSize="10.5"
              fontWeight="800"
              fontFamily="ui-monospace, monospace"
            >
              {lv.code}
            </text>
            <text
              x={lv.x + 12}
              y={lv.y + 54}
              fill={isTop ? "#082557" : "#FFFFFF"}
              fontSize="12.5"
              fontWeight="800"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {lv.name}
            </text>
            <text
              x={lv.x + 12}
              y={lv.y + 70}
              fill={isTop ? "rgba(8,37,87,0.82)" : "rgba(255,255,255,0.85)"}
              fontSize="10"
              fontWeight="600"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {lv.pct}
            </text>
          </g>
        );
      })}

      {/* Golden Growth Trajectory Curve across the 4 Competency Levels */}
      <path
        d="M 480 264 C 545 245, 620 205, 725 162 C 770 144, 808 124, 839 108"
        fill="none"
        stroke="#D97706"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {[
        { cx: 517, cy: 253 },
        { cx: 623, cy: 208 },
        { cx: 729, cy: 160 },
        { cx: 839, cy: 108 },
      ].map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.cx} cy={pt.cy} r="7" fill="rgba(245,184,26,0.28)" />
          <circle cx={pt.cx} cy={pt.cy} r="3.5" fill="#D97706" />
        </g>
      ))}

      {/* Foundation Strip: 12 Specialist Academies Matrix */}
      <g transform="translate(470, 412)">
        <text x="0" y="0" fill="#475569" fontSize="9.5" fontWeight="800" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
          12 ACADEMY SPESIALIS PERBANKAN
        </text>
        {academies.map((name, idx) => {
          const col = idx % 6;
          const row = Math.floor(idx / 6);
          const x = col * 71;
          const y = 12 + row * 34;
          return (
            <g key={name} transform={`translate(${x}, ${y})`}>
              <rect
                width="64"
                height="26"
                rx="7"
                fill={idx < 3 ? "#FEF6E0" : "rgba(255,255,255,0.92)"}
                stroke={idx < 3 ? "rgba(217,119,6,0.4)" : "rgba(11,95,165,0.18)"}
              />
              <text
                x="32"
                y="16.5"
                textAnchor="middle"
                fill={idx < 3 ? "#92400E" : "#082557"}
                fontSize="9.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                {name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ============================================================================
 * 02. RBB 2028 & REGULATORY READINESS — Light Editorial Palette
 * ========================================================================== */
function RbbComplianceSvg({ uid }: { uid: string }) {
  const milestones = [
    { q: "Q1", label: "Diagnose", sub: "Gap & Profil Risiko", x: 472, y: 405, h: 62 },
    { q: "Q2", label: "Learn", sub: "POJK & CRMS Lab", x: 582, y: 375, h: 92 },
    { q: "Q3", label: "Apply", sub: "Draft RBB 2028", x: 692, y: 342, h: 125 },
    { q: "Q4", label: "Review", sub: "Siap 30 Nov", x: 802, y: 304, h: 163, highlight: true },
  ];

  const radarBadges = [
    { x: 510, y: 126, code: "POJK 17/2026", sub: "Rencana Bisnis Bank", accent: "#D97706" },
    { x: 748, y: 112, code: "CRMS OJK", sub: "Climate Risk & ESG", accent: "#0F766E" },
    { x: 500, y: 236, code: "PSPK 1 & 2", sub: "Governance Standar", accent: "#0B5FA5" },
    { x: 752, y: 226, code: "ICOFR COSO", sub: "Internal Control", accent: "#6D28D9" },
  ];

  return (
    <svg
      viewBox="0 0 960 600"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F0F6FE" />
          <stop offset="100%" stopColor="#E4EFFC" />
        </linearGradient>
        <radialGradient id={`radar-glow-${uid}`} cx="72%" cy="32%" r="44%">
          <stop offset="0%" stopColor="#0B5FA5" stopOpacity="0.14" />
          <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(11,95,165,0.06)" strokeWidth="1" />
        </pattern>
        <linearGradient id={`sweep-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B5FA5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0B5FA5" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="960" height="600" fill={`url(#bg-${uid})`} />
      <rect width="960" height="600" fill={`url(#grid-${uid})`} />
      <rect width="960" height="600" fill={`url(#radar-glow-${uid})`} />

      {/* Regulatory Readiness Radar Dial */}
      <g transform="translate(692, 184)">
        <circle r="132" fill="rgba(255,255,255,0.75)" stroke="rgba(11,95,165,0.2)" strokeWidth="1" />
        <circle r="96" fill="none" stroke="rgba(11,95,165,0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <circle r="60" fill="none" stroke="rgba(217,119,6,0.32)" strokeWidth="1" />
        <line x1="-132" y1="0" x2="132" y2="0" stroke="rgba(11,95,165,0.12)" strokeWidth="1" />
        <line x1="0" y1="-132" x2="0" y2="132" stroke="rgba(11,95,165,0.12)" strokeWidth="1" />
        {/* Radar sweep wedge */}
        <path d="M 0 0 L 0 -132 A 132 132 0 0 1 114 -66 Z" fill={`url(#sweep-${uid})`} />
        {/* Radar Polygon */}
        <polygon
          points="0,-92 88,-28 62,74 -72,48 -84,-34"
          fill="rgba(11,95,165,0.14)"
          stroke="#0B5FA5"
          strokeWidth="2"
        />
        <circle cx="0" cy="-92" r="4.5" fill="#D97706" />
        <circle cx="88" cy="-28" r="4.5" fill="#0F766E" />
        <circle cx="62" cy="74" r="4.5" fill="#6D28D9" />
        <circle cx="-72" cy="48" r="4.5" fill="#0B5FA5" />
        <circle cx="-84" cy="-34" r="4.5" fill="#D97706" />

        {/* Center Badge */}
        <circle r="28" fill="#082557" stroke="#F5B81A" strokeWidth="2" />
        <text x="0" y="-2" textAnchor="middle" fill="#F7D44C" fontSize="10" fontWeight="800" fontFamily="ui-monospace, monospace">RBB</text>
        <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">2028</text>
      </g>

      {/* Regulatory Pillar Callout Cards around Radar */}
      {radarBadges.map((item) => (
        <g key={item.code} transform={`translate(${item.x}, ${item.y})`}>
          <rect width="148" height="44" rx="10" fill="rgba(255,255,255,0.96)" stroke="rgba(148,163,184,0.32)" />
          <rect x="0" y="9" width="3.5" height="26" rx="2" fill={item.accent} />
          <text x="14" y="20" fill={item.accent} fontSize="10.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            {item.code}
          </text>
          <text x="14" y="34" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
            {item.sub}
          </text>
        </g>
      ))}

      {/* 4-Stage Execution Roadmap Bars */}
      <g>
        <text x="472" y="328" fill="#475569" fontSize="9.5" fontWeight="800" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
          TAHAPAN EKSEKUSI RBB TERUKUR
        </text>
        {milestones.map((m) => (
          <g key={m.q}>
            <rect
              x={m.x}
              y={m.y}
              width="98"
              height={m.h}
              rx="12"
              fill={m.highlight ? "#FEF6E0" : "rgba(255,255,255,0.94)"}
              stroke={m.highlight ? "rgba(217,119,6,0.55)" : "rgba(11,95,165,0.22)"}
              strokeWidth={m.highlight ? "1.5" : "1"}
            />
            <text
              x={m.x + 12}
              y={m.y + 20}
              fill={m.highlight ? "#B47B09" : "#0B5FA5"}
              fontSize="10"
              fontWeight="800"
              fontFamily="ui-monospace, monospace"
            >
              {m.q}
            </text>
            <text
              x={m.x + 12}
              y={m.y + 37}
              fill="#082557"
              fontSize="12"
              fontWeight="800"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {m.label}
            </text>
            <text
              x={m.x + 12}
              y={m.y + 52}
              fill="#475569"
              fontSize="9"
              fontWeight="600"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {m.sub}
            </text>
          </g>
        ))}
        {/* Trendline connecting milestones */}
        <path
          d="M 521 395 L 631 365 L 741 332 L 851 294"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </g>
    </svg>
  );
}

/* ============================================================================
 * 03. ANNUAL LEARNING PARTNERSHIP — Light Editorial Palette
 * ========================================================================== */
function PartnershipEfficiencySvg({ uid }: { uid: string }) {
  const months = [
    { m: "JAN", gold: false },
    { m: "FEB", gold: false },
    { m: "MAR", gold: true },
    { m: "APR", gold: false },
    { m: "MEI", gold: false },
    { m: "JUN", gold: true },
    { m: "JUL", gold: false },
    { m: "AGU", gold: false },
    { m: "SEP", gold: true },
    { m: "OKT", gold: false },
    { m: "NOV", gold: true },
    { m: "DES", gold: false },
  ];

  const tiers = [
    { name: "Essential", credits: "12 Kredit", save: "−6%", barW: 132, color: "#0B5FA5" },
    { name: "Professional", credits: "24 Kredit", save: "−10%", barW: 214, color: "#0F766E" },
    { name: "Strategic Partner", credits: "60 Kredit", save: "−21%", barW: 326, color: "#D97706" },
  ];

  return (
    <svg
      viewBox="0 0 960 600"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F0FBF9" />
          <stop offset="100%" stopColor="#E4F5F2" />
        </linearGradient>
        <radialGradient id={`teal-glow-${uid}`} cx="74%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#0F766E" stopOpacity="0.13" />
          <stop offset="60%" stopColor="#14B8A6" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(15,118,110,0.065)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="960" height="600" fill={`url(#bg-${uid})`} />
      <rect width="960" height="600" fill={`url(#grid-${uid})`} />
      <rect width="960" height="600" fill={`url(#teal-glow-${uid})`} />

      {/* Top Panel: 12-Month Annual Competency Calendar Matrix */}
      <g transform="translate(468, 52)">
        <rect width="432" height="214" rx="18" fill="rgba(255,255,255,0.95)" stroke="rgba(15,118,110,0.2)" />
        <text x="20" y="28" fill="#0F766E" fontSize="10" fontWeight="800" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
          KALENDER KOMPETENSI 12 BULAN · Q1–Q4
        </text>
        <rect x="336" y="13" width="76" height="22" rx="11" fill="#FEF6E0" stroke="rgba(217,119,6,0.45)" />
        <text x="374" y="27.5" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800" fontFamily="ui-monospace, monospace">
          1 KONTRAK
        </text>

        {months.map((item, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const x = 20 + col * 100;
          const y = 46 + row * 50;
          return (
            <g key={item.m} transform={`translate(${x}, ${y})`}>
              <rect
                width="90"
                height="40"
                rx="10"
                fill={item.gold ? "#FEF8E7" : "#F0FDFA"}
                stroke={item.gold ? "rgba(217,119,6,0.45)" : "rgba(15,118,110,0.22)"}
              />
              <text
                x="12"
                y="17"
                fill={item.gold ? "#B47B09" : "#0F766E"}
                fontSize="9.5"
                fontWeight="800"
                fontFamily="ui-monospace, monospace"
              >
                {item.m}
              </text>
              <rect x="12" y="24" width="46" height="4.5" rx="2.2" fill={item.gold ? "#F5B81A" : "#0F766E"} opacity="0.88" />
              <rect x="12" y="31" width="28" height="3.5" rx="1.7" fill="rgba(100,116,139,0.25)" />
              <circle cx="76" cy="14" r="3.5" fill={item.gold ? "#D97706" : "#0F766E"} />
            </g>
          );
        })}
      </g>

      {/* Bottom Panel: Cost Efficiency Comparison Bars (6% -> 10% -> 21%) */}
      <g transform="translate(468, 286)">
        <rect width="432" height="196" rx="18" fill="rgba(255,255,255,0.96)" stroke="rgba(148,163,184,0.3)" />
        <text x="20" y="28" fill="#475569" fontSize="10" fontWeight="800" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
          EFISIENSI ANGGARAN LEARNING CREDITS
        </text>
        <text x="412" y="28" textAnchor="end" fill="#B47B09" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
          HEMAT 6–21%
        </text>

        {tiers.map((t, idx) => {
          const y = 48 + idx * 46;
          return (
            <g key={t.name} transform={`translate(20, ${y})`}>
              <text x="0" y="11" fill="#082557" fontSize="11" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
                {t.name}
              </text>
              <text x="126" y="11" fill="#64748B" fontSize="10" fontWeight="600" fontFamily="ui-monospace, monospace">
                {t.credits}
              </text>
              <text x="392" y="11" textAnchor="end" fill={t.color} fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
                {t.save}
              </text>
              <rect x="0" y="19" width="392" height="11" rx="5.5" fill="#E2E8F0" />
              <rect x="0" y="19" width={t.barW} height="11" rx="5.5" fill={t.color} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ============================================================================
 * 04. AI PRODUCTIVITY & CYBER RESILIENCE — Light Editorial Palette
 * ========================================================================== */
function AiCyberGovernanceSvg({ uid }: { uid: string }) {
  const workflows = [
    { y: 88, tag: "AI WORKFLOW", title: "Analisis Kredit & Risiko", status: "Tervalidasi", color: "#0B5FA5" },
    { y: 172, tag: "AI WORKFLOW", title: "Otomasi Operasional Bank", status: "Teraudit", color: "#4F46E5" },
    { y: 256, tag: "AI WORKFLOW", title: "Layanan & CX Nasabah", status: "Patuh PDP", color: "#0F766E" },
  ];

  const guardrails = [
    { x: 472, code: "AI GOV OJK", sub: "Etika & Model Risk", color: "#D97706" },
    { x: 618, code: "PADK PTIBU", sub: "Ketahanan Siber TI", color: "#0B5FA5" },
    { x: 764, code: "UU PDP 27/22", sub: "Privasi Data Nasabah", color: "#0F766E" },
  ];

  return (
    <svg
      viewBox="0 0 960 600"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F2F4FF" />
          <stop offset="100%" stopColor="#E8EEFC" />
        </linearGradient>
        <radialGradient id={`cyber-glow-${uid}`} cx="76%" cy="35%" r="48%">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.12" />
          <stop offset="55%" stopColor="#0B5FA5" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(79,70,229,0.06)" strokeWidth="1" />
        </pattern>
        <linearGradient id={`shield-fill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B5FA5" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <rect width="960" height="600" fill={`url(#bg-${uid})`} />
      <rect width="960" height="600" fill={`url(#grid-${uid})`} />
      <rect width="960" height="600" fill={`url(#cyber-glow-${uid})`} />

      {/* Structured AI Workflow Nodes */}
      {workflows.map((wf) => (
        <g key={wf.title}>
          <rect
            x="472"
            y={wf.y}
            width="206"
            height="64"
            rx="13"
            fill="rgba(255,255,255,0.96)"
            stroke="rgba(148,163,184,0.34)"
          />
          <rect x="472" y={wf.y + 14} width="3.5" height="36" rx="2" fill={wf.color} />
          <text x="488" y={wf.y + 22} fill={wf.color} fontSize="9" fontWeight="800" letterSpacing="1.2" fontFamily="ui-monospace, monospace">
            {wf.tag}
          </text>
          <text x="488" y={wf.y + 40} fill="#082557" fontSize="11.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            {wf.title}
          </text>
          <text x="488" y={wf.y + 54} fill="#64748B" fontSize="9.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
            Status: {wf.status}
          </text>

          {/* Precision Orthogonal Connector Lines into Shield */}
          <path
            d={`M 678 ${wf.y + 32} L 716 ${wf.y + 32} L 716 204 L 744 204`}
            fill="none"
            stroke={wf.color}
            strokeWidth="1.75"
            strokeOpacity="0.7"
          />
          <circle cx="678" cy={wf.y + 32} r="3.5" fill={wf.color} />
        </g>
      ))}

      {/* Multi-Layer Cyber Governance Shield Diagram */}
      <g transform="translate(822, 204)">
        <circle r="106" fill="none" stroke="rgba(11,95,165,0.18)" strokeWidth="1" strokeDasharray="5 5" />
        <circle r="84" fill="none" stroke="rgba(217,119,6,0.28)" strokeWidth="1" />
        <path
          d="M 0 -76 L 64 -48 L 64 12 C 64 52 34 78 0 92 C -34 78 -64 52 -64 12 L -64 -48 Z"
          fill={`url(#shield-fill-${uid})`}
          stroke="#0B5FA5"
          strokeWidth="2"
        />
        <path
          d="M 0 -54 L 44 -34 L 44 10 C 44 38 24 56 0 66 C -24 56 -44 38 -44 10 L -44 -34 Z"
          fill="#082557"
          stroke="#F5B81A"
          strokeWidth="1.75"
        />
        <path
          d="M -16 6 L -5 18 L 19 -10"
          fill="none"
          stroke="#F7D44C"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="0" y="42" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="800" letterSpacing="1" fontFamily="ui-monospace, monospace">
          ZERO-TRUST
        </text>
      </g>

      {/* Bottom Governance & Compliance Guardrails Strip */}
      <g transform="translate(0, 368)">
        <text x="472" y="0" fill="#475569" fontSize="9.5" fontWeight="800" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
          LAPISAN TATA KELOLA &amp; KEPATUHAN DIGITAL
        </text>
        {guardrails.map((g) => (
          <g key={g.code} transform={`translate(${g.x}, 14)`}>
            <rect width="136" height="62" rx="12" fill="rgba(255,255,255,0.96)" stroke="rgba(148,163,184,0.34)" />
            <circle cx="18" cy="22" r="4" fill={g.color} />
            <text x="29" y="25.5" fill={g.color} fontSize="10" fontWeight="800" fontFamily="ui-monospace, monospace">
              {g.code}
            </text>
            <text x="14" y="46" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
              {g.sub}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
