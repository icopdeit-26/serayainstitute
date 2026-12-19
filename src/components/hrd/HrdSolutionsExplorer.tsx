"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  List,
  Target,
} from "lucide-react";

export type HrdPillarId =
  | "all"
  | "diagnosa"
  | "arsitektur"
  | "eksekusi"
  | "dampak";

export interface HrdPillarMeta {
  id: Exclude<HrdPillarId, "all">;
  numeral: string;
  label: string;
  shortLabel: string;
  range: string;
  summary: string;
  accentHex: string;
}

export interface HrdSolutionCardData {
  no: string;
  pillarId: Exclude<HrdPillarId, "all">;
  title: string;
  problem: string;
  approach: string;
  stages: string[];
  stakeholders: string;
  deliverables: string;
  businessValue: string;
  ctaHref: string;
  ctaLabel: string;
}

export const HRD_PILLARS: HrdPillarMeta[] = [
  {
    id: "diagnosa",
    numeral: "I",
    label: "Diagnosa & Perencanaan",
    shortLabel: "Diagnosa",
    range: "Solusi 01–03",
    summary: "Pemetaan TNA berbasis RBB, asesmen gap kompetensi, dan kalender 12 bulan.",
    accentHex: "#0B1F3A",
  },
  {
    id: "arsitektur",
    numeral: "II",
    label: "Efisiensi & Arsitektur",
    shortLabel: "Arsitektur",
    range: "Solusi 04–06",
    summary: "Optimasi anggaran 6–21%, 15 learning pathway, dan kamus kompetensi terpadu.",
    accentHex: "#1B4B8A",
  },
  {
    id: "eksekusi",
    numeral: "III",
    label: "Eksekusi & Kepatuhan",
    shortLabel: "Eksekusi",
    range: "Solusi 07–08",
    summary: "In-house training kustom 25 elemen dan kesiapan regulasi OJK/BI/PDP.",
    accentHex: "#0F766E",
  },
  {
    id: "dampak",
    numeral: "IV",
    label: "Kepemimpinan & Dampak",
    shortLabel: "Dampak",
    range: "Solusi 09–10",
    summary: "Pengembangan leadership berjenjang dan evaluasi Kirkpatrick L1–L4.",
    accentHex: "#A8843E",
  },
];

export function HrdSolutionsExplorer({
  solutions,
}: {
  solutions: HrdSolutionCardData[];
}) {
  const [activePillar, setActivePillar] = useState<HrdPillarId>("all");
  const [viewMode, setViewMode] = useState<"dossier" | "matrix">("dossier");
  const [expandedNo, setExpandedNo] = useState<string | null>(null);

  const pillarById = useMemo(() => {
    const map = new Map<Exclude<HrdPillarId, "all">, HrdPillarMeta>();
    for (const p of HRD_PILLARS) map.set(p.id, p);
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activePillar === "all") return solutions;
    return solutions.filter((s) => s.pillarId === activePillar);
  }, [activePillar, solutions]);

  const counts = useMemo(() => {
    const result: Record<HrdPillarId, number> = {
      all: solutions.length,
      diagnosa: 0,
      arsitektur: 0,
      eksekusi: 0,
      dampak: 0,
    };
    for (const s of solutions) result[s.pillarId] += 1;
    return result;
  }, [solutions]);

  return (
    <div id="portofolio-solusi" className="scroll-mt-24">
      {/* Executive Section Header + Controls */}
      <div className="flex flex-col gap-6 border-b border-[var(--border-strong)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-[#A8843E]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8843E]">
              Portofolio Layanan Praktik
            </span>
          </div>
          <h2 className="mt-2.5 font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl lg:text-[34px]">
            10 Solusi Terintegrasi untuk Divisi Human Capital &amp; L&amp;D
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Saring berdasarkan pilar strategis atau beralih ke indeks matriks untuk membandingkan
            seluruh kapabilitas secara cepat bersama tim HRD dan Procurement.
          </p>
        </div>

        {/* View Switcher */}
        <div
          role="group"
          aria-label="Pilih mode tampilan solusi"
          className="inline-flex shrink-0 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] p-1 lg:self-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode("dossier")}
            aria-pressed={viewMode === "dossier"}
            className={`inline-flex h-9 items-center gap-2 rounded-md px-3.5 text-xs font-bold transition ${
              viewMode === "dossier"
                ? "bg-[#0B1F3A] text-white dark:bg-[#D4B474] dark:text-[#071528]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Dossier
          </button>
          <button
            type="button"
            onClick={() => setViewMode("matrix")}
            aria-pressed={viewMode === "matrix"}
            className={`inline-flex h-9 items-center gap-2 rounded-md px-3.5 text-xs font-bold transition ${
              viewMode === "matrix"
                ? "bg-[#0B1F3A] text-white dark:bg-[#D4B474] dark:text-[#071528]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            Matriks Ringkas
          </button>
        </div>
      </div>

      {/* Pillar Filter Bar — Editorial Hairline Tabs */}
      <div
        role="tablist"
        aria-label="Filter pilar solusi HRD"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-subtle)]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePillar === "all"}
          onClick={() => setActivePillar("all")}
          className={`relative -mb-px flex items-center gap-2 border-b-2 py-3.5 text-xs font-bold tracking-wide transition sm:text-[13px] ${
            activePillar === "all"
              ? "border-[#0B1F3A] text-[#0B1F3A] dark:border-[#D4B474] dark:text-[#E2C78E]"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          <span>Semua Solusi</span>
          <span className="font-mono text-[11px] opacity-75">({counts.all})</span>
        </button>

        {HRD_PILLARS.map((pillar) => {
          const isActive = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActivePillar(pillar.id)}
              className={`relative -mb-px flex items-center gap-2 border-b-2 py-3.5 text-xs font-bold tracking-wide transition sm:text-[13px] ${
                isActive
                  ? "border-[#0B1F3A] text-[#0B1F3A] dark:border-[#D4B474] dark:text-[#E2C78E]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-editorial text-xs text-[#A8843E]">{pillar.numeral}.</span>
              <span className="hidden sm:inline">{pillar.label}</span>
              <span className="sm:hidden">{pillar.shortLabel}</span>
              <span className="font-mono text-[11px] opacity-70">({counts[pillar.id]})</span>
            </button>
          );
        })}
      </div>

      {/* Mode 1: Crisp Big 4 Dossier Cards */}
      {viewMode === "dossier" ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filtered.map((sol) => {
            const pillar = pillarById.get(sol.pillarId)!;
            return (
              <article
                key={sol.no}
                id={`solusi-${sol.no}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] transition duration-200 hover:border-[#0B1F3A]/45 dark:hover:border-[#D4B474]/50"
              >
                {/* Thin Pillar Accent Hairline */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{ backgroundColor: pillar.accentHex }}
                />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Top Editorial Metadata Row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-editorial text-[34px] font-semibold leading-none tracking-tight text-[#0B1F3A] tabular-nums dark:text-[#E2C78E]">
                        {sol.no}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#A8843E]">
                        Pilar {pillar.numeral} · {pillar.shortLabel}
                      </span>
                    </div>
                    <span className="max-w-[260px] text-right text-[11px] font-medium leading-snug text-[var(--text-secondary)]">
                      {sol.stakeholders}
                    </span>
                  </div>

                  {/* Solution Headline */}
                  <h3 className="mt-5 font-editorial text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-[22px]">
                    {sol.title}
                  </h3>

                  {/* Challenge → Approach Structured Comparison */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="border-l-2 border-[var(--border-strong)] pl-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                        Tantangan Umum
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                        {sol.problem}
                      </p>
                    </div>
                    <div
                      className="border-l-2 pl-3.5"
                      style={{ borderColor: pillar.accentHex }}
                    >
                      <p
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                        style={{ color: pillar.accentHex }}
                      >
                        Pendekatan Seraya
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                        {sol.approach}
                      </p>
                    </div>
                  </div>

                  {/* Minimal 3-Step Execution Track */}
                  <div className="mt-5 border-y border-[var(--border-subtle)] bg-[var(--surface)]/75 px-4 py-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Tahapan Pelaksanaan
                    </p>
                    <ol className="mt-2.5 grid gap-2 sm:grid-cols-3 sm:gap-3">
                      {sol.stages.map((stage, idx) => (
                        <li
                          key={stage}
                          className="flex items-start gap-2 text-[11.5px] font-semibold leading-snug text-[var(--text-primary)]"
                        >
                          <span className="mt-px inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] font-mono text-[9.5px] font-bold text-[#E2C78E]">
                            {idx + 1}
                          </span>
                          <span>{stage}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Deliverables & Business Value Ledger */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        Deliverables Utama
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                        {sol.deliverables}
                      </p>
                    </div>
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#A8843E]">
                        <Target className="h-3.5 w-3.5 shrink-0" />
                        Nilai Bisnis
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                        {sol.businessValue}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Footer Bar */}
                <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--surface)] px-6 py-3.5 sm:px-7">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Ref. HRD-{sol.no}
                  </span>
                  <Link
                    href={sol.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] transition hover:text-[#1B4B8A] dark:text-[#E2C78E] dark:hover:text-white"
                  >
                    <span>{sol.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Mode 2: Executive Big 4 Matrix Table */
        <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[#0B1F3A] text-white">
                  <th className="w-16 px-4 py-3.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E2C78E]">
                    No
                  </th>
                  <th className="px-4 py-3.5 font-mono text-[10.5px] font-bold uppercase tracking-wider">
                    Solusi &amp; Pilar
                  </th>
                  <th className="px-4 py-3.5 font-mono text-[10.5px] font-bold uppercase tracking-wider">
                    Stakeholder Kunci
                  </th>
                  <th className="px-4 py-3.5 font-mono text-[10.5px] font-bold uppercase tracking-wider">
                    Nilai Bisnis Utama
                  </th>
                  <th className="w-40 px-4 py-3.5 text-right font-mono text-[10.5px] font-bold uppercase tracking-wider">
                    Tindakan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filtered.map((sol) => {
                  const pillar = pillarById.get(sol.pillarId)!;
                  const isOpen = expandedNo === sol.no;
                  return (
                    <React.Fragment key={sol.no}>
                      <tr className="transition hover:bg-[var(--surface)]/80">
                        <td className="px-4 py-4 align-top">
                          <span className="font-editorial text-xl font-semibold text-[#0B1F3A] tabular-nums dark:text-[#E2C78E]">
                            {sol.no}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <span
                            className="inline-block font-mono text-[9.5px] font-bold uppercase tracking-[0.12em]"
                            style={{ color: pillar.accentHex }}
                          >
                            Pilar {pillar.numeral} · {pillar.label}
                          </span>
                          <p className="mt-1 font-sans text-sm font-bold text-[var(--text-primary)]">
                            {sol.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => setExpandedNo(isOpen ? null : sol.no)}
                            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--royal)] hover:underline"
                          >
                            {isOpen ? (
                              <>
                                Sembunyikan rincian <ChevronUp className="h-3.5 w-3.5" />
                              </>
                            ) : (
                              <>
                                Lihat tantangan &amp; tahapan <ChevronDown className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-4 align-top text-xs leading-relaxed text-[var(--text-secondary)]">
                          {sol.stakeholders}
                        </td>
                        <td className="px-4 py-4 align-top text-xs leading-relaxed text-[var(--text-primary)]">
                          {sol.businessValue}
                        </td>
                        <td className="px-4 py-4 text-right align-top">
                          <Link
                            href={sol.ctaHref}
                            className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-[11.5px] font-bold text-[#0B1F3A] transition hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white dark:text-[#E2C78E]"
                          >
                            Buka <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                      {isOpen && (
                        <tr className="bg-[var(--surface)]">
                          <td colSpan={5} className="px-6 py-5">
                            <div className="grid gap-5 md:grid-cols-3">
                              <div className="border-l-2 border-[var(--border-strong)] pl-3.5">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                                  Tantangan Umum
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                                  {sol.problem}
                                </p>
                              </div>
                              <div
                                className="border-l-2 pl-3.5"
                                style={{ borderColor: pillar.accentHex }}
                              >
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--royal)]">
                                  Pendekatan &amp; Deliverables
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                                  {sol.approach}
                                </p>
                                <p className="mt-2 text-[11.5px] text-[var(--text-secondary)]">
                                  <strong className="text-[#0F766E]">Deliverables:</strong>{" "}
                                  {sol.deliverables}
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                                  Tahapan Pelaksanaan
                                </p>
                                <ol className="mt-1.5 space-y-1.5">
                                  {sol.stages.map((st, idx) => (
                                    <li
                                      key={st}
                                      className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                                    >
                                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] font-mono text-[9.5px] font-bold text-[#E2C78E]">
                                        {idx + 1}
                                      </span>
                                      <span>{st}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
