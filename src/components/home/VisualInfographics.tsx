"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ClipboardList,
  FileCheck2,
  Presentation,
  Search,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";

export interface AcademyBarDTO {
  code: string;
  shortName: string;
  colorHex: string;
  programCount: number;
}

/**
 * Infografis 4 Langkah Akuisisi Layanan Seraya Institute + Editorial Workshop Photo
 * Memudahkan HRD & Procurement Bank memahami alur kerja sama dalam 5 detik.
 */
export function AcquisitionFlowSection() {
  const { setCartOpen, locale } = useApp();
  const isEn = locale === "en";

  const steps = isEn
    ? [
        { no: "01", kpi: "< 3 Clicks", title: "Select Program / TNA", caption: "306 programs across 12 Academies or free TNA consultation.", Icon: Search },
        { no: "02", kpi: "< 24 Hours", title: "Proposal & Syllabus", caption: "25-element syllabus, practitioner CVs & indicative estimate.", Icon: ClipboardList },
        { no: "03", kpi: "25–30 Pax", title: "Class Delivery", caption: "In-House / Public / Online tailored to your bank's cases.", Icon: Presentation },
        { no: "04", kpi: "30–60–90 Days", title: "Evaluation & Impact", caption: "Pre/Post-tests, workbooks, HRD report & certificates.", Icon: Award },
      ]
    : [
        { no: "01", kpi: "< 3 Klik", title: "Pilih Program / TNA", caption: "306 program di 12 Academy atau konsultasi TNA gratis.", Icon: Search },
        { no: "02", kpi: "< 24 Jam", title: "Proposal & Silabus", caption: "Silabus 25 elemen, CV trainer & estimasi awal transparan.", Icon: ClipboardList },
        { no: "03", kpi: "25–30 Org", title: "Eksekusi Kelas", caption: "In-House / Publik / Online dengan studi kasus bank Anda.", Icon: Presentation },
        { no: "04", kpi: "30–60–90 Hari", title: "Evaluasi & Dampak", caption: "Pre/Post-test, kertas kerja, laporan HRD & sertifikat.", Icon: Award },
      ];

  return (
    <section className="border-y border-[var(--border-subtle)] bg-[var(--card-bg)] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: 4-Step Visual Infographic Flow */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#A8843E]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1B4B8A] dark:text-[#D4B474]">
                {isEn ? "Corporate Service Acquisition Flow" : "Alur Akuisisi Layanan Korporasi"}
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {isEn ? "From TNA Requirements to Delivery in 4 Steps" : "Dari Kebutuhan TNA ke Pelaksanaan dalam 4 Langkah"}
            </h2>

            {/* Connected Visual Step Diagram */}
            <div className="relative mt-7 grid gap-3.5 sm:grid-cols-2">
              {steps.map((step) => {
                const Icon = step.Icon;
                return (
                  <div
                    key={step.no}
                    className="group relative flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 transition hover:border-[#0B1F3A] dark:hover:border-[#D4B474]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#E2C78E]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#A8843E]">
                          LANGKAH {step.no}
                        </span>
                      </div>
                      <span className="rounded border border-[var(--border-strong)] bg-[var(--card-bg)] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B1F3A] dark:text-[#E2C78E]">
                        {step.kpi}
                      </span>
                    </div>
                    <h3 className="mt-3 font-sans text-sm font-bold text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {step.caption}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 text-xs font-semibold text-white transition hover:bg-[#1B4B8A] dark:bg-[#D4B474] dark:text-[#071528]"
              >
                {isEn ? "Request Quick Proposal" : "Ajukan Penawaran Cepat"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <Link
                href="/harga"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#0B1F3A]"
              >
                {isEn ? "Simulate Investment" : "Lihat Simulasi Investasi"}
              </Link>
            </div>
          </div>

          {/* Right: Editorial Workshop Visual Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0B1F3A]">
                <Image
                  src="/brand/executive-workshop.jpg"
                  alt="Sesi workshop eksekutif perbankan Seraya Institute"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E2C78E]">
                    IN-HOUSE &amp; EXECUTIVE WORKSHOP
                  </span>
                  <p className="mt-0.5 text-sm font-bold">
                    Difasilitasi Praktisi Senior Perbankan &amp; Regulasi
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] bg-[var(--card-bg)] px-3 py-3 text-center">
                <div>
                  <p className="font-editorial text-lg font-semibold text-[#0B1F3A] dark:text-[#E2C78E]">
                    25–30
                  </p>
                  <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
                    Peserta / Kelas
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-[#0B1F3A] dark:text-[#E2C78E]">
                    25
                  </p>
                  <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
                    Elemen Silabus
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-[#0B1F3A] dark:text-[#E2C78E]">
                    L1–L3
                  </p>
                  <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
                    Evaluasi HRD
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Infografis Peta Kompetensi: Tangga 4 Level + Grafik Batang Academy
 */
export function CompetencyVisualSection({ academies }: { academies: AcademyBarDTO[] }) {
  const topAcademies = [...academies]
    .sort((a, b) => b.programCount - a.programCount)
    .slice(0, 6);
  const maxCount = Math.max(...topAcademies.map((a) => a.programCount), 1);

  const levels = [
    {
      code: "L1",
      name: "Basic",
      audience: "Officer, MT & Staff Baru",
      color: "#0F766E",
      width: "52%",
      href: "/program?level=BASIC",
    },
    {
      code: "L2",
      name: "Intermediate",
      audience: "RM, Analyst & Supervisor",
      color: "#1B4B8A",
      width: "68%",
      href: "/program?level=INTERMEDIATE",
    },
    {
      code: "L3",
      name: "Advanced",
      audience: "Dept Head, AVP & Specialist",
      color: "#5B439E",
      width: "84%",
      href: "/program?level=ADVANCED",
    },
    {
      code: "L4",
      name: "Executive",
      audience: "BOD, BOC, VP & Div Head",
      color: "#0B1F3A",
      width: "100%",
      href: "/program?level=EXECUTIVE",
    },
  ];

  return (
    <section className="py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Panel: 4-Level Competency Staircase Infographic */}
          <div className="rti-card flex flex-col justify-between p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A8843E]">
                  INFOGRAFIS · 4 LEVEL KOMPETENSI
                </span>
                <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                  Klik level untuk filter
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
                Pemetaan Program Berdasarkan Jenjang Jabatan Bank
              </h3>
            </div>

            <div className="mt-6 space-y-3">
              {levels.map((lvl) => (
                <Link
                  key={lvl.code}
                  href={lvl.href}
                  className="group block rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 transition hover:border-[#0B1F3A]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-6 w-8 items-center justify-center rounded font-mono text-[10px] font-bold text-white"
                        style={{ backgroundColor: lvl.color }}
                      >
                        {lvl.code}
                      </span>
                      <span className="font-bold text-[var(--text-primary)] group-hover:text-[var(--royal)]">
                        {lvl.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {lvl.audience}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                    <div
                      className="h-full rounded-full transition-all duration-300 group-hover:brightness-110"
                      style={{ width: lvl.width, backgroundColor: lvl.color }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Panel: Top 6 Academy Program Distribution Chart */}
          <div className="rti-card flex flex-col justify-between p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A8843E]">
                  INFOGRAFIS · DISTRIBUSI 306 PROGRAM
                </span>
                <Link
                  href="/program"
                  className="text-[11px] font-bold text-[#1B4B8A] hover:underline dark:text-[#D4B474]"
                >
                  Semua 12 Academy →
                </Link>
              </div>
              <h3 className="mt-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
                Academy dengan Portofolio Program Terbesar
              </h3>
            </div>

            <div className="mt-6 space-y-3.5">
              {topAcademies.map((ac) => {
                const pct = Math.max(18, Math.round((ac.programCount / maxCount) * 100));
                return (
                  <Link
                    key={ac.code}
                    href={`/program?academy=${ac.code}`}
                    className="group block"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="inline-flex w-10 shrink-0 items-center justify-center rounded py-0.5 font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: ac.colorHex }}
                        >
                          {ac.code}
                        </span>
                        <span className="truncate font-semibold text-[var(--text-primary)] group-hover:text-[var(--royal)]">
                          {ac.shortName}
                        </span>
                      </div>
                      <span className="tabular-nums shrink-0 font-bold text-[var(--text-primary)]">
                        {ac.programCount} program
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-sm bg-[var(--surface-muted)]">
                      <div
                        className="h-full rounded-sm transition-all duration-300 group-hover:opacity-85"
                        style={{ width: `${pct}%`, backgroundColor: ac.colorHex }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Infografis Panduan Pemilihan Skema Investasi (Publik vs In-House vs Partnership)
 * Memudahkan HRD & Procurement memilih model akuisisi paling efisien secara visual.
 */
export function PricingComparisonInfographic() {
  const options = [
    {
      badge: "1–9 PESERTA",
      title: "Kelas Publik",
      highlight: "Per Peserta",
      points: ["Jadwal terjadwal rutin", "Cocok untuk spesialis / individu", "Sertifikat resmi Seraya Institute"],
      Icon: UserCheck,
      accent: "#0F766E",
      cta: "Lihat Jadwal Publik",
      href: "/program",
    },
    {
      badge: "10–30 PESERTA",
      title: "In-House Class",
      highlight: "Hemat s.d. 41%",
      points: ["1 kelas 25–30 peserta", "Studi kasus & regulasi bank Anda", "Laporan evaluasi L1–L2 HRD"],
      Icon: Users,
      accent: "#0B5FA5",
      cta: "Hitung Titik Impas",
      href: "#kalkulator-breakeven",
    },
    {
      badge: "≥ 12 KELAS / TAHUN",
      title: "Annual Partnership",
      highlight: "Efisiensi 6–21%",
      points: ["12–60+ Learning Credits lintas divisi", "Satu perjanjian induk tahunan", "Dukungan kalender RBB 12 bulan"],
      Icon: Building2,
      accent: "#082557",
      featured: true,
      cta: "Lihat Paket Kemitraan",
      href: "#kemitraan",
    },
  ];

  const roiBars = [
    { label: "Essential", credits: "12 Kredit", saving: 6, height: "34%" },
    { label: "Professional", credits: "24 Kredit", saving: 10, height: "54%" },
    { label: "Enterprise", credits: "36 Kredit", saving: 15, height: "76%" },
    { label: "Strategic", credits: "60 Kredit", saving: 21, height: "100%" },
  ];

  return (
    <div className="mb-10 grid gap-5 lg:grid-cols-12">
      {/* Left: 3-Option Visual Selector Guide */}
      <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
        {options.map((opt) => {
          const Icon = opt.Icon;
          return (
            <Link
              key={opt.title}
              href={opt.href}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-5 shadow-[0_8px_24px_-16px_rgba(8,37,87,0.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-18px_rgba(8,37,87,0.22)] dark:bg-[#102038] ${
                opt.featured
                  ? "border-[#082557]/40 ring-1 ring-[#082557]/10 dark:border-[#F7D44C]/50"
                  : "border-slate-200/90 hover:border-[#0B5FA5]/40 dark:border-white/10"
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px]"
                style={{ backgroundColor: opt.featured ? "#F5B81A" : opt.accent }}
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] transition group-hover:bg-[#0B5FA5] group-hover:text-white dark:bg-white/10 dark:text-[#F7D44C]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded-full bg-[#F4F8FD] px-2.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#334663] dark:bg-white/10 dark:text-slate-300">
                    {opt.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-sm font-extrabold text-[#082557] dark:text-white">
                  {opt.title}
                </h3>
                <p
                  className="mt-1 font-sans text-xl font-extrabold tracking-tight"
                  style={{ color: opt.featured ? "#B47B09" : opt.accent }}
                >
                  {opt.highlight}
                </p>
                <ul className="mt-3.5 space-y-2 border-t border-slate-100 pt-3.5 text-[11.5px] text-[#52627A] dark:border-white/10 dark:text-slate-300">
                  {opt.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 border-t border-slate-100 pt-3 text-[11.5px] font-extrabold text-[#0B5FA5] transition group-hover:text-[#082557] dark:border-white/10 dark:text-[#F7D44C]">
                {opt.cta}
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Right: Visual Ascending Efficiency Chart */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#0B5FA5]/30 bg-gradient-to-br from-[#082557] via-[#0B3A75] to-[#0B5FA5] p-6 text-white shadow-[0_18px_40px_-18px_rgba(8,37,87,0.45)] lg:col-span-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
              Grafik Efisiensi Anggaran
            </span>
            <p className="mt-1 font-sans text-lg font-extrabold leading-snug text-white">
              Skala Hemat Kemitraan Tahunan
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#F7D44C]">
            <TrendingUp className="h-4.5 w-4.5" />
          </span>
        </div>

        <div className="mt-5 grid h-36 grid-cols-4 items-end gap-3 border-b border-white/15 pb-2">
          {roiBars.map((bar) => (
            <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1.5">
              <span className="font-mono text-xs font-extrabold text-[#F7D44C] tabular-nums">
                -{bar.saving}%
              </span>
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-[#38BDF8]/65 to-[#F7D44C]"
                style={{ height: bar.height }}
              />
            </div>
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-4 gap-2 text-center">
          {roiBars.map((bar) => (
            <div key={bar.label}>
              <p className="text-[10.5px] font-extrabold text-white">{bar.label}</p>
              <p className="text-[9.5px] text-slate-300">{bar.credits}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
