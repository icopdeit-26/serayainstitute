import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Layers,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getSiteSettings } from "@/lib/cms/settings";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContextualLeadCta } from "@/components/seo/SeoLeadSection";
import {
  INSIGHT_ARTICLES_2027,
  INSIGHT_PILLARS,
  type InsightPillarKey,
} from "@/data/insights-2027";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from "@/lib/seo/structured-data";

const PILLAR_STYLE: Record<
  InsightPillarKey,
  {
    bar: string;
    dot: string;
    text: string;
    softBg: string;
    shortLabel: string;
  }
> = {
  "hrd-strategy": {
    bar: "#0B5FA5",
    dot: "bg-[#0B5FA5]",
    text: "text-[#0B5FA5] dark:text-[#7CC4FA]",
    softBg: "bg-[#EBF4FD] dark:bg-[#0B5FA5]/20",
    shortLabel: "Strategi HRD & L&D",
  },
  "risk-compliance": {
    bar: "#0F766E",
    dot: "bg-[#0F766E]",
    text: "text-[#0F766E] dark:text-teal-300",
    softBg: "bg-[#E6F7F5] dark:bg-teal-500/20",
    shortLabel: "GRC, Audit & Kepatuhan",
  },
  "credit-business": {
    bar: "#D97706",
    dot: "bg-[#D97706]",
    text: "text-[#B47B09] dark:text-[#F7D44C]",
    softBg: "bg-[#FEF6E0] dark:bg-amber-500/20",
    shortLabel: "Kredit, Bisnis & CX",
  },
  "digital-cyber": {
    bar: "#4F46E5",
    dot: "bg-[#4F46E5]",
    text: "text-[#4F46E5] dark:text-indigo-300",
    softBg: "bg-[#EEF2FF] dark:bg-indigo-500/20",
    shortLabel: "Digital, AI & Siber",
  },
  "esg-leadership": {
    bar: "#059669",
    dot: "bg-[#059669]",
    text: "text-[#047857] dark:text-emerald-300",
    softBg: "bg-[#ECFDF5] dark:bg-emerald-500/20",
    shortLabel: "ESG, CRMS & Leadership",
  },
};

function formatPublicationMonth(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "2027";
  return new Intl.DateTimeFormat("id-ID", {
    month: "short",
    year: "numeric",
  }).format(date);
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const hasFilter = typeof sp.pillar === "string" && sp.pillar.trim().length > 0;
  return buildPageMetadata({
    title: "Insight & Resource Center HRD Perbankan — Panduan TNA, Regulasi & L&D",
    description:
      "Kumpulan panduan praktis untuk HRD, L&D & Corporate University bank: menyusun TNA, Annual Training Plan, memilih vendor training, evaluasi Kirkpatrick, GRC, Audit, Cyber & ESG.",
    canonicalPath: "/insight",
    noIndex: hasFilter,
    keywords: [
      "artikel pelatihan perbankan",
      "panduan HRD bank",
      "training needs analysis bank",
      "annual training plan perbankan",
      "resource center L&D bank",
    ],
  });
}

export default async function InsightCenterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [sp, settings, requestHeaders] = await Promise.all([
    searchParams,
    getSiteSettings(),
    headers(),
  ]);
  const activePillar =
    typeof sp.pillar === "string" &&
    INSIGHT_PILLARS.some((p) => p.key === sp.pillar)
      ? (sp.pillar as InsightPillarKey)
      : null;

  const published = INSIGHT_ARTICLES_2027.filter((a) => a.status === "PUBLISHED");
  const filtered = activePillar ? published.filter((a) => a.pillar === activePillar) : published;
  const leadArticle = filtered[0] ?? null;
  const remainingArticles = leadArticle ? filtered.slice(1) : [];

  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const schemas = [
    buildBreadcrumbJsonLd(siteUrl, [
      { name: "Beranda", path: "/" },
      { name: "Insight & Resource Center", path: "/insight" },
    ]),
    buildItemListJsonLd({
      siteUrl,
      name: "Insight & Resource Center HRD Perbankan Seraya Institute",
      description: "Panduan praktis pengembangan SDM, GRC, kredit, audit, dan digital perbankan.",
      path: "/insight",
      items: published.map((a) => ({
        name: a.title,
        url: `/insight/${a.slug}`,
        description: a.summary,
      })),
    }),
  ];

  return (
    <div className="bg-[#F7F9FC] dark:bg-[#07101D]">
      <JsonLd data={schemas} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. BIG 4 EDITORIAL MASTHEAD                                       */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pb-8 pt-6 sm:pb-10 sm:pt-8 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Insight & Resource Center" }]} />

          <div className="mt-3 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                  Seraya Insights · Banking Thought Leadership
                </span>
              </div>
              <h1 className="mt-3 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[44px] dark:text-white">
                Insight &amp; Panduan Praktis{" "}
                <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">
                  Pengembangan SDM Perbankan
                </span>
              </h1>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                Rujukan eksekutif bagi Head of Human Capital, L&amp;D Manager, dan User Division
                bank: mulai dari penyusunan TNA berbasis RBB, efisiensi anggaran, hingga kesiapan
                regulasi OJK/BI dan evaluasi efektivitas pelatihan.
              </p>
            </div>

            {/* Right Executive Metadata & Quick Tool Links */}
            <div className="flex flex-col gap-3 border-t border-slate-200/80 pt-4 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#52627A] lg:justify-end dark:text-slate-300">
                <span>
                  <strong className="font-extrabold text-[#082557] dark:text-white">
                    {published.length}
                  </strong>{" "}
                  Publikasi
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span>
                  <strong className="font-extrabold text-[#082557] dark:text-white">
                    {INSIGHT_PILLARS.length}
                  </strong>{" "}
                  Pilar Praktik
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span>Edisi 2027</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/regulasi"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-[#082557] shadow-2xs transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] dark:border-white/20 dark:bg-white/5 dark:text-white"
                >
                  <Radar className="h-3.5 w-3.5 text-[#D97706]" />
                  Radar Regulasi 2027
                </Link>
                <Link
                  href="/hrd-planner"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#082557] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B5FA5] dark:bg-[#F7D44C] dark:text-[#082557]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  HRD Planner
                </Link>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 2. PRACTICE-AREA EDITORIAL NAVIGATION TABS (Big 4 Hairline Bar) */}
          {/* =============================================================== */}
          <nav
            aria-label="Filter topik insight"
            className="no-scrollbar -mb-8 mt-8 flex items-center gap-1 overflow-x-auto border-t border-slate-200/80 pt-1 sm:-mb-10 dark:border-white/10"
          >
            <Link
              href="/insight"
              className={`relative inline-flex shrink-0 items-center gap-2 px-3.5 py-3.5 text-xs font-extrabold transition ${
                !activePillar
                  ? "text-[#082557] dark:text-white"
                  : "text-[#52627A] hover:text-[#082557] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <span>Semua Topik</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  !activePillar
                    ? "bg-[#082557] text-white dark:bg-[#F7D44C] dark:text-[#082557]"
                    : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                }`}
              >
                {published.length}
              </span>
              {!activePillar && (
                <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-[#0B5FA5] dark:bg-[#F7D44C]" />
              )}
            </Link>

            {INSIGHT_PILLARS.map((pillar) => {
              const count = published.filter((a) => a.pillar === pillar.key).length;
              const active = activePillar === pillar.key;
              const style = PILLAR_STYLE[pillar.key];
              return (
                <Link
                  key={pillar.key}
                  href={`/insight?pillar=${pillar.key}`}
                  className={`relative inline-flex shrink-0 items-center gap-2 px-3.5 py-3.5 text-xs font-bold transition ${
                    active
                      ? "text-[#082557] dark:text-white"
                      : "text-[#52627A] hover:text-[#082557] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${style.dot}`} aria-hidden="true" />
                  <span>{style.shortLabel}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      active
                        ? "bg-[#082557] text-white dark:bg-[#F7D44C] dark:text-[#082557]"
                        : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                  {active && (
                    <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-[#0B5FA5] dark:bg-[#F7D44C]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* ================================================================= */}
        {/* 3. FEATURED EXECUTIVE BRIEFING (Asymmetric Big 4 Lead Report)     */}
        {/* ================================================================= */}
        {leadArticle && (
          <section aria-label="Publikasi pilihan utama" className="mb-12">
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[0_18px_48px_-22px_rgba(8,37,87,0.2)] lg:grid lg:grid-cols-12 dark:border-white/10 dark:bg-[#102038]">
              {/* Left 7 Cols: Deep Seraya Navy Editorial Report Cover */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#082557] via-[#0B3C78] to-[#0B5FA5] p-6 text-white sm:p-9 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F7D44C]/12 blur-3xl"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7D44C] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#082557]">
                      <Sparkles className="h-3 w-3" /> Laporan Utama
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-bold text-white/95">
                      {leadArticle.pillarLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-white/75">
                      <Clock className="h-3 w-3" /> {leadArticle.readingMinutes} mnt baca
                    </span>
                  </div>

                  <h2 className="mt-5 font-sans text-2xl font-extrabold leading-[1.18] tracking-tight text-white sm:text-3xl">
                    <Link
                      href={`/insight/${leadArticle.slug}`}
                      className="transition hover:text-[#F7D44C]"
                    >
                      {leadArticle.title}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-200/95">
                    {leadArticle.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {leadArticle.relatedAcademyCodes.slice(0, 4).map((code) => (
                      <span
                        key={code}
                        className="rounded border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F7D44C]"
                      >
                        {code}
                      </span>
                    ))}
                    <span className="ml-1 text-[11px] text-slate-300">
                      · {leadArticle.reviewer}
                    </span>
                  </div>

                  <Link
                    href={`/insight/${leadArticle.slug}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F7D44C] px-5 text-xs font-extrabold text-[#082557] shadow-md transition hover:bg-white"
                  >
                    Baca Laporan Lengkap
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right 5 Cols: Executive "At a Glance" Key Takeaways Panel */}
              <div className="flex flex-col justify-between bg-[#F9FBFE] p-6 sm:p-8 lg:col-span-5 dark:bg-[#0D1A30]">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-3.5 dark:border-white/10">
                    <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                      Ringkasan Eksekutif
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {formatPublicationMonth(leadArticle.updatedAt)}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-3.5">
                    {leadArticle.keyTakeaways.slice(0, 3).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E8F2FC] font-mono text-[10.5px] font-extrabold text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                          0{idx + 1}
                        </span>
                        <p className="text-xs leading-relaxed font-medium text-[#334663] dark:text-slate-200">
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs dark:border-white/10">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-teal-300">
                    <ShieldCheck className="h-4 w-4" />
                    Terverifikasi Kurikulum 2027
                  </span>
                  <Link
                    href={leadArticle.ctaPath}
                    className="inline-flex items-center gap-1 font-bold text-[#0B5FA5] hover:underline dark:text-[#F7D44C]"
                  >
                    Lihat Solusi <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* 4. PUBLICATIONS DIRECTORY GRID (Color-Coded Big 4 Report Cards)   */}
        {/* ================================================================= */}
        {remainingArticles.length > 0 && (
          <section aria-label="Daftar publikasi insight">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div className="seraya-heading-bar">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                  {activePillar ? "Publikasi Berdasarkan Topik" : "Kumpulan Publikasi & Panduan"}
                </span>
                <h2 className="mt-0.5 font-sans text-xl font-extrabold tracking-tight text-[#082557] sm:text-2xl dark:text-white">
                  {activePillar
                    ? INSIGHT_PILLARS.find((p) => p.key === activePillar)?.label
                    : "Riset & Panduan Lintas Fungsi Perbankan"}
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Menampilkan {filtered.length} publikasi
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article) => {
                const style = PILLAR_STYLE[article.pillar];
                const primaryTakeaway = article.keyTakeaways[0];
                return (
                  <article
                    key={article.slug}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[0_6px_22px_-14px_rgba(8,37,87,0.14)] transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/35 hover:shadow-[0_18px_36px_-18px_rgba(8,37,87,0.22)] dark:border-white/10 dark:bg-[#102038]"
                  >
                    {/* 3px Color-Coded Practice Top Rule */}
                    <div className="h-[3.5px] w-full" style={{ backgroundColor: style.bar }} />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Practice Meta Header */}
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-bold ${style.softBg} ${style.text}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                            <span className="truncate">{style.shortLabel}</span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                            <Clock className="h-3 w-3" /> {article.readingMinutes} mnt
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mt-4 font-sans text-[16.5px] font-extrabold leading-snug text-[#082557] transition group-hover:text-[#0B5FA5] dark:text-white dark:group-hover:text-[#F7D44C]">
                          <Link href={`/insight/${article.slug}`}>{article.title}</Link>
                        </h3>

                        {/* Concise Summary */}
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                          {article.summary}
                        </p>

                        {/* Highlighted Key Takeaway Snippet */}
                        {primaryTakeaway && (
                          <div className="mt-4 rounded-xl border border-slate-200/70 bg-[#F7FAFE] p-3 dark:border-white/10 dark:bg-white/[0.03]">
                            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[#334663] dark:text-slate-300">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
                              <span className="line-clamp-2">{primaryTakeaway}</span>
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Clean Card Footer */}
                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs dark:border-white/10">
                        <div className="flex items-center gap-1.5">
                          {article.relatedAcademyCodes.slice(0, 2).map((code) => (
                            <span
                              key={code}
                              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#334663] dark:bg-white/10 dark:text-slate-300"
                            >
                              {code}
                            </span>
                          ))}
                          <span className="font-mono text-[10px] text-slate-400">
                            {formatPublicationMonth(article.updatedAt)}
                          </span>
                        </div>

                        <Link
                          href={`/insight/${article.slug}`}
                          className="inline-flex items-center gap-1 font-extrabold text-[#0B5FA5] transition group-hover:text-[#082557] dark:text-[#F7D44C]"
                        >
                          Baca
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* 5. EXECUTIVE RESOURCE TOOLKIT (Big 4 Frameworks & Templates)      */}
        {/* ================================================================= */}
        <section
          aria-label="Perangkat kerja dan referensi HRD"
          className="mt-14 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 shadow-[0_8px_28px_-16px_rgba(8,37,87,0.12)] sm:p-8 dark:border-white/10 dark:bg-[#102038]"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end dark:border-white/10">
            <div className="seraya-heading-bar">
              <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                Executive Toolkit &amp; Frameworks
              </span>
              <h2 className="mt-1 font-sans text-xl font-extrabold text-[#082557] sm:text-2xl dark:text-white">
                Perangkat Kerja Resmi untuk HRD &amp; Procurement Bank
              </h2>
            </div>
            <Link
              href="/dokumen"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B5FA5] hover:underline dark:text-[#F7D44C]"
            >
              Lihat Semua Dokumen <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                href: "/dokumen",
                tag: "DOCX · PDF · XLSX",
                title: "Template TNA & RFQ Resmi 2027",
                desc: "Unduh formulir TNA 2027, template RFQ, dan Master Workbook Katalog untuk rapat Divisi SDM.",
                Icon: FileText,
                iconBg: "bg-[#E8F2FC] text-[#0B5FA5] group-hover:bg-[#0B5FA5] group-hover:text-white",
              },
              {
                href: "/pathway",
                tag: "13 Fungsi × 4 Level",
                title: "Matriks Kompetensi & Learning Pathway",
                desc: "Rujukan pemetaan IDP pegawai bank dan 15 Learning Pathway spesialis perbankan.",
                Icon: Layers,
                iconBg: "bg-[#FEF6E0] text-[#B47B09] group-hover:bg-[#F5B81A] group-hover:text-[#082557]",
              },
              {
                href: "/trainer",
                tag: "Praktisi Perbankan",
                title: "Standar Kualifikasi Associate Trainer",
                desc: "Tinjau standar fasilitator praktisi perbankan Seraya Institute dan ajukan permintaan CV trainer.",
                Icon: BookOpen,
                iconBg: "bg-[#E6F7F5] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white",
              },
            ].map(({ href, tag, title, desc, Icon, iconBg }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-[#F8FBFF] p-5 transition hover:border-[#0B5FA5]/35 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#334663] dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-sans text-sm font-extrabold text-[#082557] group-hover:text-[#0B5FA5] dark:text-white dark:group-hover:text-[#F7D44C]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                    {desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                  Akses Sekarang
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <ContextualLeadCta
          eyebrow="DARI INSIGHT KE IMPLEMENTASI"
          title="Butuh Pendampingan Menyusun TNA atau Program In-House untuk Tim Anda?"
          description="Diskusikan kebutuhan kompetensi unit kerja Anda bersama tim konsultan Seraya Institute atau susun rancangan awal di HRD Training Planner."
          whatsappNumber={settings.contact.whatsappNumber}
          whatsappMessage={`Halo Tim ${settings.brand.name}, saya membaca panduan di Insight Center dan ingin berkonsultasi mengenai pelatihan SDM bank kami.`}
          primaryHref="/hrd-planner"
          primaryLabel="Buka HRD Training Planner"
          secondaryHref="/tna?tab=rfq"
          secondaryLabel="Ajukan Proposal (RFQ)"
        />
      </div>
    </div>
  );
}
