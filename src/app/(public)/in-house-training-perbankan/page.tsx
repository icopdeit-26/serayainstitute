import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Home,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getSiteSettings } from "@/lib/cms/settings";
import { BreakevenCalculator } from "@/components/pricing/BreakevenCalculator";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContextualLeadCta, SeoFaqSection } from "@/components/seo/SeoLeadSection";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  type FaqSchemaItem,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "In-House Training Perbankan — Kurikulum Custom & Studi Kasus Bank",
  description:
    "Layanan in-house training perbankan untuk 25–30 peserta/batch (on-site, online, hybrid). Kustomisasi studi kasus & regulasi OJK, diskon multi-batch 5–8%, proposal < 24 jam.",
  canonicalPath: "/in-house-training-perbankan",
  keywords: [
    "in house training perbankan",
    "in-house training bank",
    "pelatihan in-house bank",
    "corporate training perbankan",
    "customized training bank",
    "biaya in-house training perbankan",
  ],
});

const EXECUTIVE_BRIEF_METRICS = [
  {
    value: "≥ 9",
    label: "Titik Impas Efisiensi",
    detail: "Biaya per peserta lebih hemat dibanding pengiriman kelas publik",
  },
  {
    value: "25–30",
    label: "Peserta per Batch",
    detail: "Kapasitas standar agar simulasi & diskusi kasus tetap optimal",
  },
  {
    value: "5–21%",
    label: "Diskon Volume & Kemitraan",
    detail: "Multi-batch 5–8% atau Annual Learning Partnership 6–21%",
  },
  {
    value: "< 24 Jam",
    label: "Target Draft Silabus",
    detail: "Struktur 25 elemen siap review HRD & tim pengadaan bank",
  },
];

const VALUE_PILLARS = [
  {
    no: "01",
    icon: Users,
    accentHex: "#0B1F3A",
    title: "Efisien Mulai 9 Peserta",
    desc: "Kapasitas standar 25–30 peserta per kelas memberikan biaya per peserta jauh lebih rendah dibanding mengirim tim ke kelas publik.",
  },
  {
    no: "02",
    icon: Layers,
    accentHex: "#A8843E",
    title: "Studi Kasus & Kerahasiaan Terjaga",
    desc: "Diskusi terbuka terkait tantangan kredit, temuan audit, atau kendala operasional khusus internal bank dalam ruang kelas eksklusif.",
  },
  {
    no: "03",
    icon: ShieldCheck,
    accentHex: "#0F766E",
    title: "Diskon Multi-Batch & Kemitraan",
    desc: "Potongan 5% (3–5 batch), 8% (6–11 batch), dan efisiensi 6–21% melalui skema Annual Learning Partnership (12–60+ kelas).",
  },
];

const INHOUSE_STEPS = [
  {
    no: "01",
    accentHex: "#0B1F3A",
    phase: "Diagnosa",
    title: "Diagnosa Kebutuhan & Konteks Bank",
    desc: "Memetakan target RBB, profil risiko, temuan audit, dan level jabatan peserta melalui TNA atau sesi briefing singkat bersama HRD & user division.",
  },
  {
    no: "02",
    accentHex: "#1B4B8A",
    phase: "Desain",
    title: "Kustomisasi Silabus & Studi Kasus",
    desc: "Menyesuaikan pokok bahasan, contoh kasus transaksi/produk, dan template kertas kerja agar relevan dengan SOP dan kebijakan internal bank.",
  },
  {
    no: "03",
    accentHex: "#0F766E",
    phase: "Eksekusi",
    title: "Eksekusi Praktis (On-Site / Online / Hybrid)",
    desc: "Fasilitasi interaktif oleh trainer praktisi perbankan melalui simulasi, role-play, analisis kasus, dan penyusunan action plan 30–60–90 hari.",
  },
  {
    no: "04",
    accentHex: "#A8843E",
    phase: "Evaluasi",
    title: "Evaluasi & Laporan Pertanggungjawaban HRD",
    desc: "Pengukuran pre-test, post-test, evaluasi reaksi (Kirkpatrick Level 1–2), penerbitan sertifikat resmi, serta laporan hasil dan rekomendasi tindak lanjut.",
  },
];

const STANDARD_DELIVERABLES = [
  "Trainer praktisi senior & co-facilitator sesuai level kompetensi",
  "Kustomisasi modul, studi kasus, dan latihan sesuai konteks bank",
  "Materi digital, workbook peserta, dan template kertas kerja",
  "Pre-test, post-test, dan evaluasi reaksi (Kirkpatrick Level 1–2)",
  "Sertifikat keikutsertaan resmi Seraya Institute",
  "Laporan pelaksanaan kelas & rekomendasi tindak lanjut HRD",
];

const INHOUSE_FAQS: FaqSchemaItem[] = [
  {
    question: "Berapa jumlah peserta ideal untuk satu batch In-House Training Perbankan?",
    answer:
      "Kapasitas standar satu batch in-house adalah 25–30 peserta agar diskusi studi kasus dan simulasi tetap efektif. Bila peserta lebih dari 30 orang, tersedia opsi penambahan peserta (60% harga publik/orang) atau pembagian multi-batch dengan diskon 5–8%.",
  },
  {
    question: "Apakah In-House Training dapat dilaksanakan di luar Jakarta?",
    answer:
      "Ya. Seraya Institute menyelenggarakan in-house training di seluruh kota di Indonesia maupun secara Live Online/Hybrid. Untuk on-site di luar Jabodetabek, penyesuaian biaya transportasi dan akomodasi fasilitator disampaikan secara transparan di awal penawaran.",
  },
  {
    question: "Apakah materi bisa disesuaikan dengan SOP, temuan audit, atau produk internal bank kami?",
    answer:
      "Ya. Kustomisasi materi dan studi kasus termasuk dalam cakupan standar in-house training kami, dengan tetap menjaga kerahasiaan data dan dokumen internal bank Anda.",
  },
  {
    question: "Bagaimana jika bank membutuhkan pelaksanaan beberapa batch atau program sepanjang tahun?",
    answer:
      "Untuk 3–5 batch tersedia potongan multi-batch 5%, 6–11 batch sebesar 8%, dan untuk kebutuhan 12 kelas atau lebih per tahun tersedia Annual Learning Partnership dengan efisiensi 6–21%.",
  },
];

export default async function InHouseTrainingPage() {
  const [inhouseTiers, flagships, settings, requestHeaders] = await Promise.all([
    prisma.priceTier.findMany({
      where: { deletedAt: null, format: "INHOUSE" },
      orderBy: { inhousePrice: "asc" },
    }),
    prisma.flagship.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: { sortOrder: "asc" },
      take: 6,
    }),
    getSiteSettings(),
    headers(),
  ]);

  const calculatorTiers = inhouseTiers.map((t) => ({
    key: t.key,
    tierName: t.tierName,
    refType: "tier" as const,
    format: t.format,
    hasPublic: t.publicPrice !== null,
  }));

  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const schemas = [
    buildBreadcrumbJsonLd(siteUrl, [
      { name: "Beranda", path: "/" },
      { name: "Training Perbankan", path: "/training-perbankan" },
      { name: "In-House Training Perbankan", path: "/in-house-training-perbankan" },
    ]),
    buildServiceJsonLd({
      siteUrl,
      name: "In-House Training Perbankan & Customized Corporate Learning",
      description:
        "Pelatihan in-house eksklusif untuk 25–30 peserta per batch dengan kustomisasi studi kasus bank, trainer praktisi, dan laporan evaluasi Kirkpatrick.",
      path: "/in-house-training-perbankan",
      serviceType: "In-House Banking Training",
      providerName: settings.brand.name,
      catalogItems: flagships.map((f) => `${f.code} — ${f.titleId}`),
    }),
    buildFaqJsonLd(INHOUSE_FAQS),
  ];

  return (
    <div className="bg-[var(--surface)]">
      <JsonLd data={schemas} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. EXECUTIVE HERO BAND (Big 4 Institutional Navy Split Layout)    */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061830] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#A8843E] via-[#E2C78E] to-[#A8843E]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 88% 18%, rgba(27,75,138,0.42), transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20">
          {/* Integrated Dark Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-slate-300/80"
          >
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-[#E2C78E]">
              <Home className="h-3.5 w-3.5" />
              <span>Beranda</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <Link href="/training-perbankan" className="transition hover:text-[#E2C78E]">
              Training Perbankan
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-semibold text-white">In-House Training Perbankan</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            {/* Left: Editorial Copy & Action Hierarchy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#E2C78E]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E2C78E]">
                  Customized Corporate Learning · 25–30 Peserta / Batch
                </span>
              </div>

              <h1 className="mt-4 font-editorial text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                In-House Training Perbankan yang Disesuaikan dengan{" "}
                <span className="italic text-[#E2C78E]">Profil Risiko &amp; Target Bank Anda</span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200/85 sm:text-base">
                Tingkatkan kompetensi satu unit kerja sekaligus secara lebih hemat dan fokus. Materi,
                studi kasus, serta template kertas kerja diselaraskan dengan produk, SOP, regulasi
                OJK/BI, dan prioritas RBB institusi Anda—tersedia on-site di seluruh Indonesia,
                online, maupun hybrid.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/hrd-planner"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#E2C78E] px-5 text-sm font-bold text-[#061830] transition hover:bg-white"
                >
                  <Compass className="h-4 w-4" />
                  Rancang Program di HRD Planner
                </Link>
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/30 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:border-[#E2C78E] hover:bg-white/10"
                >
                  <ClipboardList className="h-4 w-4 text-[#E2C78E]" />
                  Minta Penawaran In-House (RFQ)
                </Link>
                <Link
                  href="/request-tema"
                  className="inline-flex min-h-[46px] items-center gap-2 px-2 text-sm font-semibold text-slate-200 underline decoration-white/30 underline-offset-4 transition hover:text-[#E2C78E] hover:decoration-[#E2C78E]"
                >
                  Request Tema Kustom
                </Link>
              </div>
            </div>

            {/* Right: Executive Brief Dossier Panel */}
            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E2C78E]">
                    Executive Brief
                  </span>
                  <span className="font-mono text-[10.5px] tracking-wider text-slate-300/75">
                    IN-HOUSE 2027
                  </span>
                </div>

                <dl className="divide-y divide-white/10">
                  {EXECUTIVE_BRIEF_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="grid grid-cols-12 items-baseline gap-3 py-3.5 first:pt-4 last:pb-0"
                    >
                      <dt className="col-span-4 font-editorial text-2xl font-semibold text-white tabular-nums sm:text-[26px]">
                        {metric.value}
                      </dt>
                      <dd className="col-span-8">
                        <p className="text-xs font-bold text-white">{metric.label}</p>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-300/80">
                          {metric.detail}
                        </p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. JOINED 3-PILLAR VALUE STRIP (Zero-Shadow Editorial Band)       */}
      {/* ================================================================= */}
      <section
        aria-label="Keunggulan utama in-house training"
        className="border-b border-[var(--border-strong)] bg-[var(--card-bg)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-[var(--border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.no}
                  className={`flex flex-col justify-between py-7 ${
                    idx === 0 ? "md:pr-7" : idx === 2 ? "md:pl-7" : "md:px-7"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A8843E]">
                        <Icon className="h-4 w-4" style={{ color: pillar.accentHex }} />
                        Pilar {pillar.no}
                      </span>
                    </div>
                    <h2 className="mt-3 font-editorial text-xl font-semibold leading-snug text-[var(--text-primary)]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {pillar.desc}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-5 block h-[2px] w-12"
                    style={{ backgroundColor: pillar.accentHex }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* =============================================================== */}
        {/* 3. EXHIBIT 01 — 4-STAGE DELIVERY METHODOLOGY                    */}
        {/* =============================================================== */}
        <div>
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-strong)] pb-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 bg-[#A8843E]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8843E]">
                  Exhibit 01 · Metodologi Pelaksanaan
                </span>
              </div>
              <h2 className="mt-2.5 font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
                4 Tahap Penyelenggaraan In-House Training Seraya Institute
              </h2>
            </div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              End-to-End Governance
            </span>
          </div>

          <div className="mt-6 grid divide-y divide-[var(--border-subtle)] border border-[var(--border-strong)] bg-[var(--card-bg)] md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {INHOUSE_STEPS.map((st) => (
              <div key={st.no} className="relative flex flex-col justify-between p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: st.accentHex }}
                />
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-4xl font-semibold leading-none text-[#0B1F3A] tabular-nums dark:text-[#E2C78E]">
                      {st.no}
                    </span>
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: st.accentHex }}
                    >
                      {st.phase}
                    </span>
                  </div>
                  <h3 className="mt-4 font-sans text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =============================================================== */}
        {/* 4. EXHIBIT 02 — INTERACTIVE BREAKEVEN CALCULATOR                */}
        {/* =============================================================== */}
        <section
          aria-labelledby="breakeven-heading"
          className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)]"
        >
          <div className="h-[3px] w-full bg-[#0B1F3A]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="border-b border-[var(--border-subtle)] pb-5">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#A8843E]">
                <Calculator className="h-3.5 w-3.5" />
                Exhibit 02 · Analisis Titik Impas Anggaran
              </span>
              <h2
                id="breakeven-heading"
                className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Simulasi Titik Impas: In-House Training vs Kelas Publik
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Uji efisiensi anggaran pelatihan berdasarkan tier program dan jumlah peserta unit
                kerja Anda.
              </p>
            </div>
            <div className="mt-6">
              <BreakevenCalculator
                tiers={calculatorTiers}
                initialTierKey="I2"
                disclaimer={settings.pricing.disclaimerText}
              />
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 5. ENGAGEMENT SCOPE & DELIVERABLES (Split 5/7 Editorial Ledger) */}
        {/* =============================================================== */}
        <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Navy Summary Column */}
            <div className="flex flex-col justify-between bg-[#0B1F3A] p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E2C78E]">
                  Standar Pengadaan Bank
                </span>
                <h2 className="mt-2.5 font-editorial text-2xl font-semibold leading-snug text-white sm:text-[26px]">
                  Cakupan Standar Paket In-House Training
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-slate-200/85 sm:text-[13px]">
                  Setiap penyelenggaraan dilengkapi dokumentasi lengkap untuk memenuhi tata kelola
                  vendor management, HRD, dan pertanggungjawaban audit pelatihan bank.
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300/80">
                  Format Pelaksanaan Tersedia
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {["On-Site Nasional", "Live Online", "Hybrid"].map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Clean Numbered Hairline Ledger */}
            <div className="divide-y divide-[var(--border-subtle)] lg:col-span-7">
              {STANDARD_DELIVERABLES.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-start gap-4 px-6 py-4 transition hover:bg-[var(--surface)]/75 sm:px-8"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold text-[#A8843E] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span className="text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-[13.5px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* 6. SELECTED FLAGSHIP PROGRAMS FOR IN-HOUSE ROLLOUT              */}
        {/* =============================================================== */}
        <div>
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-strong)] pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 bg-[#A8843E]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8843E]">
                  Kurikulum Prioritas 2027
                </span>
              </div>
              <h2 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
                Program Flagship Terpopuler untuk In-House Rollout
              </h2>
            </div>
            <Link
              href="/flagship"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0B1F3A] transition hover:text-[var(--royal)] dark:text-[#E2C78E]"
            >
              Lihat seluruh 15 Flagship <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {flagships.map((flg) => (
              <Link
                key={flg.slug}
                href={`/flagship/${flg.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] p-6 transition hover:border-[#0B1F3A]/50 dark:hover:border-[#D4B474]/55"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#A8843E] transition group-hover:bg-[#0B1F3A] dark:group-hover:bg-[#E2C78E]"
                />
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A8843E]">
                      {flg.code}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--text-secondary)]">
                      {flg.durationLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--royal)]">
                    {flg.titleId}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {flg.taglineId}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs font-bold text-[#0B1F3A] group-hover:text-[var(--royal)] dark:text-[#E2C78E]">
                  <span>Lihat Opsi A/B/C</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <ContextualLeadCta
          eyebrow="PROPOSAL IN-HOUSE TRAINING < 24 JAM"
          title="Diskusikan Kebutuhan In-House Training Unit Kerja Anda"
          description="Sampaikan topik, estimasi jumlah peserta, dan target jadwal. Tim konsultan kami menyiapkan draft silabus 25 elemen dan simulasi biaya."
          whatsappNumber={settings.contact.whatsappNumber}
          whatsappMessage={`Halo Tim ${settings.brand.name}, kami ingin meminta proposal In-House Training Perbankan untuk tim kami.`}
          primaryHref="/tna?tab=rfq"
          primaryLabel="Ajukan Proposal In-House (RFQ)"
          secondaryHref="/hrd-planner"
          secondaryLabel="Buka HRD Planner"
        />
      </section>

      <SeoFaqSection
        title="Pertanyaan Umum tentang In-House Training Perbankan"
        items={INHOUSE_FAQS}
        ctaHref="/tna?tab=rfq"
        ctaLabel="Minta Penawaran In-House"
      />
    </div>
  );
}
