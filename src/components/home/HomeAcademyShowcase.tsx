"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";

export interface HomeAcademyItem {
  code: string;
  slug: string;
  nameId: string;
  shortName: string;
  focusId: string | null;
  colorHex: string;
  programCount: number;
}

type ClusterKey = "all" | "business" | "risk" | "digital";

const PRACTICE_CLUSTERS: Array<{
  key: ClusterKey;
  label: string;
  codes?: string[];
  dot: string;
}> = [
  { key: "all", label: "Semua Academy", dot: "bg-[#082557]" },
  {
    key: "business",
    label: "Bisnis & Pertumbuhan",
    codes: ["SBG", "CSD", "CXS", "ISB"],
    dot: "bg-[#0B5FA5]",
  },
  {
    key: "risk",
    label: "Risiko, Audit & Regulasi",
    codes: ["GRC", "IAC", "TFB", "SBC"],
    dot: "bg-[#0F766E]",
  },
  {
    key: "digital",
    label: "Digital, Operasi & SDM",
    codes: ["DTC", "OPX", "LHP", "RDG"],
    dot: "bg-[#D97706]",
  },
];

const FALLBACK_TOPICS: Record<string, string> = {
  SBG: "Kredit bisnis, CASA, relationship management & akuisisi nasabah.",
  OPX: "Operasional cabang, kliring, settlement & efisiensi proses layanan.",
  TFB: "ALCO, likuiditas, valas, treasury & manajemen neraca perbankan.",
  CSD: "Penyusunan RBB, strategi bisnis & pengembangan segmen korporat.",
  GRC: "Kepatuhan OJK/BI, manajemen risiko terintegrasi & tata kelola.",
  IAC: "Audit internal berbasis risiko, ICOFR COSO & investigasi anti-fraud.",
  DTC: "AI perbankan, ketahanan siber, PTIBU & pelindungan data pribadi.",
  CXS: "Service excellence, pengalaman nasabah & strategi retensi cabang.",
  LHP: "Kepemimpinan eksekutif, coaching & pengembangan human capital.",
  SBC: "CRMS OJK, TKBI, ESG & pembiayaan berkelanjutan perbankan.",
  RDG: "Penguatan BPD, tata kelola keuangan daerah & sektor publik.",
  ISB: "Akad syariah, kepatuhan DPS & pengembangan bisnis BUS/UUS.",
};

const COMPETENCY_LEVELS = [
  { code: "L1", name: "Basic", note: "Fondasi & Operasional" },
  { code: "L2", name: "Intermediate", note: "Praktis & Analitis" },
  { code: "L3", name: "Advanced", note: "Strategis & Manajerial" },
  { code: "L4", name: "Executive", note: "Board & Kebijakan" },
] as const;

export function HomeAcademyShowcase({
  academies,
  programCount,
}: {
  academies: HomeAcademyItem[];
  programCount: number;
}) {
  const [activeCluster, setActiveCluster] = useState<ClusterKey>("all");
  const [showAllMobile, setShowAllMobile] = useState(false);

  const filtered = useMemo(() => {
    const cluster = PRACTICE_CLUSTERS.find((c) => c.key === activeCluster);
    if (!cluster?.codes) return academies;
    const set = new Set(cluster.codes);
    return academies.filter((ac) => set.has(ac.code.toUpperCase()));
  }, [academies, activeCluster]);

  const clusterCounts = useMemo(() => {
    const map: Record<ClusterKey, number> = {
      all: academies.length,
      business: 0,
      risk: 0,
      digital: 0,
    };
    for (const c of PRACTICE_CLUSTERS) {
      if (!c.codes) continue;
      const set = new Set(c.codes);
      map[c.key] = academies.filter((ac) => set.has(ac.code.toUpperCase())).length;
    }
    return map;
  }, [academies]);

  const isFilteredCluster = activeCluster !== "all";

  return (
    <section className="border-y border-slate-200/80 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0A1628]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Big 4 Editorial Section Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                Capabilities &amp; Practices · {academies.length} Academy
              </span>
            </div>
            <h2 className="mt-2.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              Academy Spesialis Perbankan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52627A] dark:text-slate-300">
              Kurikulum terstruktur lintas {academies.length} fungsi utama perbankan — mencakup
              regulasi OJK/BI, pertumbuhan bisnis, teknologi AI &amp; siber, hingga kepemimpinan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/pathway"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-[#082557] transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] dark:border-white/20 dark:bg-white/5 dark:text-white"
            >
              <Compass className="h-3.5 w-3.5 text-[#0B5FA5] dark:text-[#F7D44C]" />
              Learning Pathway
            </Link>
            <Link
              href="/program"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#082557] px-5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B5FA5] dark:bg-[#F7D44C] dark:text-[#082557]"
            >
              Lihat {programCount} Program
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Interactive Big 4 Hairline Practice Cluster Tabs */}
        <div
          role="tablist"
          aria-label="Kelompok Bidang Academy"
          className="no-scrollbar mt-7 flex items-center gap-1 overflow-x-auto border-b border-slate-200/90 dark:border-white/10"
        >
          {PRACTICE_CLUSTERS.map((cluster) => {
            const active = activeCluster === cluster.key;
            return (
              <button
                key={cluster.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCluster(cluster.key);
                  setShowAllMobile(false);
                }}
                className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-3 text-xs font-extrabold transition ${
                  active
                    ? "text-[#082557] dark:text-white"
                    : "text-[#52627A] hover:text-[#082557] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {cluster.key !== "all" && (
                  <span className={`h-2 w-2 rounded-full ${cluster.dot}`} aria-hidden="true" />
                )}
                <span>{cluster.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                    active
                      ? "bg-[#082557] text-[#F7D44C] dark:bg-[#F7D44C] dark:text-[#082557]"
                      : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                  }`}
                >
                  {clusterCounts[cluster.key]}
                </span>
                {active && (
                  <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-[#0B5FA5] dark:bg-[#F7D44C]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Big 4 Practice Matrix Grid — Full Titles (Zero Truncation) + Topic Context */}
        <div
          className={`mt-6 grid gap-4 ${
            isFilteredCluster
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filtered.map((ac, idx) => {
            const hiddenOnCompactMobile = !isFilteredCluster && !showAllMobile && idx >= 6;
            const focusText = ac.focusId?.trim() || FALLBACK_TOPICS[ac.code] || "";

            return (
              <Link
                key={ac.code}
                href={`/academy/${ac.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F9FBFE] transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/40 hover:bg-white hover:shadow-[0_16px_34px_-18px_rgba(8,37,87,0.2)] dark:border-white/10 dark:bg-[#102038] dark:hover:border-[#F7D44C]/45 ${
                  hiddenOnCompactMobile ? "hidden sm:flex" : "flex"
                }`}
              >
                {/* Thin Top Practice Color Rule */}
                <span
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{ backgroundColor: ac.colorHex }}
                />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Top Meta Row: Code Chip + Program Count */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold tracking-wider text-[#082557] shadow-2xs dark:border-white/15 dark:bg-white/10 dark:text-white">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: ac.colorHex }}
                        />
                        {ac.code}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FC] px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                        {ac.programCount} program
                      </span>
                    </div>

                    {/* Full Academy Title — 2-line wrap, zero awkward mid-word ellipsis */}
                    <h3 className="mt-3.5 font-sans text-[15px] font-extrabold leading-snug text-[#082557] transition group-hover:text-[#0B5FA5] dark:text-white dark:group-hover:text-[#F7D44C]">
                      {ac.nameId}
                    </h3>

                    {/* Plain-Language Focus Description */}
                    {focusText && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                        {focusText}
                      </p>
                    )}
                  </div>

                  {/* Subtle Bottom Executive Row */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/75 pt-3 text-[11px] dark:border-white/10">
                    <span className="font-mono font-semibold text-slate-400 dark:text-slate-400">
                      Basic · Inter · Adv · Exec
                    </span>
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#0B5FA5] transition group-hover:text-[#082557] dark:text-[#F7D44C]">
                      Kurikulum
                      <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile Expand Button when showing all 12 */}
        {!isFilteredCluster && filtered.length > 6 && (
          <div className="mt-4 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-xs font-extrabold text-[#082557] shadow-2xs"
            >
              {showAllMobile
                ? "Tampilkan Lebih Ringkas"
                : `Lihat ${filtered.length - 6} Academy Lainnya`}
            </button>
          </div>
        )}

        {/* Bottom 4-Level Competency Architecture Strip (Big 4 Editorial Footer) */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-[#F4F8FD] px-5 py-4 lg:flex-row lg:items-center dark:border-white/10 dark:bg-[#102038]">
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
            {COMPETENCY_LEVELS.map((lv) => (
              <div key={lv.code} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#082557] font-mono text-[10px] font-extrabold text-[#F7D44C]">
                  {lv.code}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#082557] dark:text-white">{lv.name}</p>
                  <p className="truncate text-[10.5px] text-[#52627A] dark:text-slate-400">
                    {lv.note}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/hrd-planner"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-[#0B5FA5] transition hover:text-[#082557] dark:text-[#F7D44C]"
          >
            <span>Bingung memilih? Buka HRD Planner</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
