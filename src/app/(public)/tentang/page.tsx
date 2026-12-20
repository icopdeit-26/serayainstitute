import { CatalogDownloadLink } from "@/components/shared/CatalogDownloadLink";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  Download,
  GraduationCap,
  Layers,
  MessageCircle,
  Monitor,
  Network,
  Presentation,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { getSiteSettings } from "@/lib/cms/settings";
import { getCatalogStats } from "@/lib/catalog/queries";
import { getServerLocale } from "@/lib/i18n/locale";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildAboutPageJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";
import {
  CAPABILITY_MODEL_6_STEPS,
  DELIVERY_METHODS_12,
  DESIGN_PRINCIPLES_5,
  KIRKPATRICK_LEVELS,
  PARTNERSHIP_GOVERNANCE,
  PARTNERSHIP_STAGES,
  QUALITY_TARGETS_6,
  REGISTRATION_PROCESS_6,
  RTI_FOUR_ROLES,
  WHY_RTI_12,
} from "@/data/catalog-reference-2027";

const roleIcons = [Compass, Layers, Target, ShieldCheck] as const;

const deliveryIcons = [
  Building2, Users, Monitor, Network, ClipboardList, GraduationCap,
  Target, Presentation, MessageCircle, Zap, Briefcase, BookOpen,
] as const;

const deliveryLevelNames: Record<string, string> = {
  B: "Basic", I: "Intermediate", A: "Advanced", E: "Executive",
};

const CHAPTER_NAV = [
  { id: "peran", no: "01", label: "4 Peran Strategis" },
  { id: "kemitraan", no: "02", label: "Model Kemitraan" },
  { id: "kapabilitas", no: "03", label: "6-Step Capability Model" },
  { id: "metode", no: "04", label: "12 Metode Pelaksanaan" },
  { id: "mutu", no: "05", label: "Kirkpatrick & Mutu" },
  { id: "keunggulan", no: "06", label: "Keunggulan & Proses" },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Tentang Kami — Strategic Learning & Human Capital Partner Perbankan",
  description:
    "Profil Seraya Institute: 4 Peran Strategis, Strategic Partnership Model, 6-Step Capability Development Model, Evaluasi Kirkpatrick Level 1–4, dan 12 Keunggulan Layanan.",
  canonicalPath: "/tentang",
  keywords: [
    "tentang Seraya Institute",
    "Seraya Institute",
    "lembaga pelatihan perbankan Jakarta",
    "konsultan human capital perbankan",
  ],
});

export default async function AboutPage() {
  const [settings, locale, requestHeaders, stats] = await Promise.all([
    getSiteSettings(),
    getServerLocale(),
    headers(),
    getCatalogStats(),
  ]);
  const isEn = locale === "en";
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/tentang" },
  ]);
  const aboutJsonLd = buildAboutPageJsonLd(settings, siteUrl);

  const firmMetrics = [
    { v: stats.academies, l: "Academy Spesialis", href: "/program" },
    { v: stats.programs, l: "Program Terstruktur", href: "/program" },
    { v: stats.levels, l: "Level Kompetensi", href: "/pathway" },
    { v: stats.pathways, l: "Learning Pathway", href: "/pathway" },
    { v: stats.flagships, l: "Program Flagship", href: "/flagship" },
    { v: stats.hotTopics, l: "Hot Topics 2027", href: "/regulasi" },
  ];

  return (
    <div className="w-full min-w-0 max-w-full bg-white text-[#082557] dark:bg-[#07101D] dark:text-white">
      <JsonLd data={[breadcrumbJsonLd, aboutJsonLd]} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. BIG 4 EXECUTIVE FIRM-PROFILE MASTHEAD                          */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pt-6 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Tentang Kami" }]} />

          <div className="mt-4 grid min-w-0 grid-cols-1 items-stretch gap-8 pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-12">
            {/* Left 7 Cols: Editorial Positioning Statement */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Profil Institusi · {settings.brand.legalName}
                  </span>
                </div>

                <h1 className="mt-4 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[44px] dark:text-white">
                  {settings.brand.name} —{" "}
                  <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">
                    {settings.brand.positioning}
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                  <strong className="font-bold text-[#082557] dark:text-white">
                    {settings.brand.tagline}
                  </strong>{" "}
                  Seraya Institute membantu perbankan dan lembaga jasa keuangan merancang,
                  menjalankan, mengukur, serta menanamkan kompetensi strategis guna mencapai target
                  Rencana Bisnis Bank (RBB) dan kesiapan regulasi OJK/BI.
                </p>

                {/* 3 Institutional Governance Pillars */}
                <div className="mt-6 grid gap-3 border-y border-slate-200/80 py-4 sm:grid-cols-3 dark:border-white/10">
                  {[
                    { k: "Keselarasan RBB", v: "POJK 17/2026 · CRMS · ICOFR" },
                    { k: "Standar Kurikulum", v: "Silabus 25 Elemen Terstruktur" },
                    { k: "Pengukuran Mutu", v: "Evaluasi Kirkpatrick Level 1–4" },
                  ].map((item) => (
                    <div key={item.k}>
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0B5FA5] dark:text-[#F7D44C]">
                        {item.k}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#082557] dark:text-slate-100">
                        {item.v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#082557] px-6 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B5FA5] sm:text-sm dark:bg-[#F7D44C] dark:text-[#082557]"
                >
                  Ajukan Konsultasi / TNA
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href="/program"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-xs font-bold text-[#082557] transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] sm:text-sm dark:border-white/20 dark:bg-white/5 dark:text-white"
                >
                  Jelajahi {stats.programs} Program
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Integrated Big 4 Firm-at-a-Glance Executive Dossier */}
            <div className="min-w-0 lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#082557] text-white shadow-[0_22px_54px_-20px_rgba(8,37,87,0.38)] dark:border-white/15">
                {/* Editorial Photo Header Strip */}
                <div className="relative h-44 w-full overflow-hidden sm:h-48">
                  <Image
                    src="/brand/executive-workshop.jpg"
                    alt={
                      isEn
                        ? "Seraya Institute executive banking workshop"
                        : "Pembelajaran eksekutif perbankan Seraya Institute"
                    }
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082557] via-[#082557]/35 to-[#082557]/10" />
                  <div className="absolute inset-x-5 bottom-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
                        Firm at a Glance · 2027
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-white">
                        Katalog &amp; Kapabilitas Perbankan
                      </p>
                    </div>
                    <span className="rounded-full border border-white/25 bg-[#082557]/75 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
                      OJK · BI
                    </span>
                  </div>
                </div>

                {/* Crisp 2x3 Institutional Metrics Ledger */}
                <div className="grid grid-cols-3 divide-x divide-y divide-white/10 border-t border-white/10">
                  {firmMetrics.map((m) => (
                    <Link
                      key={m.l}
                      href={m.href}
                      className="group px-4 py-3.5 transition hover:bg-white/[0.06]"
                    >
                      <p className="font-sans text-xl font-extrabold leading-none tabular-nums text-[#F7D44C] sm:text-2xl">
                        {m.v.toLocaleString(isEn ? "en-US" : "id-ID")}
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-slate-200/90 group-hover:text-white">
                        {m.l}
                      </p>
                    </Link>
                  ))}
                </div>

                {/* Integrated Official Document Bar */}
                <div className="border-t border-white/10 bg-[#061C44] p-3.5">
                  <CatalogDownloadLink
                    label="Executive Summary Katalog 2027"
                    href="/downloads/03_Executive_Summary_Catalog_2027.pdf"
                    className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-xs font-extrabold text-[#F7D44C] transition hover:bg-[#F7D44C] hover:text-[#082557]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    <span>Unduh Executive Summary Catalog 2027 (PDF)</span>
                  </CatalogDownloadLink>
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* IN-PAGE EXECUTIVE CHAPTER NAVIGATION BAR                        */}
          {/* =============================================================== */}
          <nav
            aria-label="Navigasi bagian halaman Tentang Kami"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-slate-200/80 py-1 dark:border-white/10"
          >
            {CHAPTER_NAV.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold text-[#475569] transition hover:bg-[#F4F8FD] hover:text-[#082557] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                <span className="font-mono text-[10px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                  {ch.no}
                </span>
                <span>{ch.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 01. STRATEGIC POSITIONING — 4 Peran Strategis (Asymmetric Split)  */}
      {/* ================================================================= */}
      <section
        id="peran"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F7F9FC] py-14 sm:py-16 dark:border-white/10 dark:bg-[#07101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                01 · Strategic Positioning
              </span>
              <h2 className="mt-2 font-sans text-2xl font-extrabold leading-tight tracking-tight text-[#082557] sm:text-3xl dark:text-white">
                4 Peran Strategis Seraya Institute
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52627A] dark:text-slate-300">
                Lebih dari sekadar penyelenggara kelas: kami berperan sebagai mitra desain
                kurikulum, akselerator kapabilitas, dan pendamping kepatuhan bagi SDM bank.
              </p>
              <div className="mt-6 h-[3px] w-12 bg-[#F5B81A]" aria-hidden="true" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {RTI_FOUR_ROLES.map((r, idx) => {
                const Icon = roleIcons[idx % roleIcons.length];
                return (
                  <div
                    key={r.no}
                    className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_20px_-14px_rgba(8,37,87,0.14)] transition hover:-translate-y-0.5 hover:border-[#0B5FA5]/35 hover:shadow-md dark:border-white/10 dark:bg-[#102038]"
                  >
                    <div className="h-[3px] w-full bg-[#0B5FA5]/85 transition group-hover:bg-[#F5B81A]" />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-extrabold text-slate-400">
                          {r.no}
                        </span>
                      </div>
                      <h3 className="mt-4 font-sans text-base font-extrabold text-[#082557] dark:text-white">
                        {r.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                        {r.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 02. STRATEGIC PARTNERSHIP MODEL & 4 PILAR TATA KELOLA             */}
      {/* ================================================================= */}
      <section
        id="kemitraan"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-14 sm:py-16 dark:border-white/10 dark:bg-[#0A1628]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              02 · Strategic Partnership Model
            </span>
            <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              Dari Pelatihan Individual ke Kemitraan Kompetensi Berkelanjutan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52627A] dark:text-slate-300">
              Kemitraan bertumbuh terukur dalam 4 tahapan — mulai dari peningkatan keahlian
              individu hingga ketahanan kapabilitas institusi secara menyeluruh.
            </p>
          </div>

          {/* 4-Stage Horizontal Escalation Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERSHIP_STAGES.map((st, idx) => {
              const isFinal = idx === PARTNERSHIP_STAGES.length - 1;
              return (
                <div
                  key={st.stage}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    isFinal
                      ? "border-[#082557] bg-[#082557] text-white shadow-lg"
                      : "border-slate-200/90 bg-[#F8FBFF] dark:border-white/10 dark:bg-[#102038]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                          isFinal ? "text-[#F7D44C]" : "text-[#0B5FA5] dark:text-[#F7D44C]"
                        }`}
                      >
                        Tahap 0{st.stage}
                      </span>
                      {!isFinal && (
                        <ArrowRight className="hidden h-4 w-4 text-slate-300 lg:block dark:text-slate-600" />
                      )}
                    </div>
                    <h3
                      className={`mt-3 font-sans text-base font-extrabold ${
                        isFinal ? "text-white" : "text-[#082557] dark:text-white"
                      }`}
                    >
                      {st.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isFinal ? "text-slate-200" : "text-[#52627A] dark:text-slate-300"
                      }`}
                    >
                      {st.scope}
                    </p>
                  </div>
                  <div
                    className={`mt-5 border-t pt-3.5 text-xs font-bold ${
                      isFinal
                        ? "border-white/15 text-[#F7D44C]"
                        : "border-slate-200/80 text-[#082557] dark:border-white/10 dark:text-[#F7D44C]"
                    }`}
                  >
                    Hasil: {st.result}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Pillars Governance Hairline Row */}
          <div className="mt-10 border-t border-slate-200/90 pt-8 dark:border-white/10">
            <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              Tata Kelola Kemitraan (4 Pilar)
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERSHIP_GOVERNANCE.map((g) => (
                <div
                  key={g.no}
                  className="border-l-2 border-[#0B5FA5]/30 pl-4 dark:border-[#F7D44C]/40"
                >
                  <p className="font-mono text-[11px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                    PILAR 0{g.no}
                  </p>
                  <p className="mt-1 font-sans text-sm font-extrabold text-[#082557] dark:text-white">
                    {g.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                    {g.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03. EXECUTIVE NAVY FRAMEWORK BAND — 6-Step Model + 5 Principles   */}
      {/* ================================================================= */}
      <section
        id="kapabilitas"
        className="scroll-mt-20 bg-[#082557] py-14 text-white sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
                03 · Learning Philosophy
              </span>
              <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Seraya Capability Development Model (6 Langkah)
              </h2>
            </div>
            <p className="font-mono text-xs font-bold tracking-wide text-slate-300">
              Beyond Training · Building Capabilities · Delivering Business Impact
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_MODEL_6_STEPS.map((m) => (
              <div
                key={m.step}
                className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-xs transition hover:border-[#F7D44C]/45 hover:bg-white/[0.08]"
              >
                <span className="inline-flex rounded-md bg-[#F7D44C] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#082557]">
                  {m.step}
                </span>
                <h3 className="mt-4 font-sans text-base font-extrabold text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200/90">
                  {m.caption}
                </p>
              </div>
            ))}
          </div>

          {/* 5 Design Principles Strip */}
          <div className="mt-10 border-t border-white/15 pt-8">
            <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
              5 Prinsip Desain Pembelajaran
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DESIGN_PRINCIPLES_5.map((p, idx) => (
                <div
                  key={p.title}
                  className="border-t border-white/20 pt-3.5 text-xs"
                >
                  <span className="font-mono text-[10.5px] font-extrabold text-[#F7D44C]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 font-extrabold text-white">{p.title}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04. DELIVERY METHODOLOGY — 12 Metode Pelaksanaan                  */}
      {/* ================================================================= */}
      <section
        id="metode"
        aria-labelledby="delivery-methods-title"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-14 sm:py-16 dark:border-white/10 dark:bg-[#0A1628]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                04 · Delivery Methodology
              </span>
              <h2
                id="delivery-methods-title"
                className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white"
              >
                {DELIVERY_METHODS_12.length} Metode Pelaksanaan Pembelajaran
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52627A] dark:text-slate-300">
                Format fleksibel yang disesuaikan dengan profil peserta, tingkat kedalaman materi,
                dan target implementasi di unit kerja.
              </p>
            </div>
            <Link
              href="/request-tema"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-xs font-extrabold text-[#082557] transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] dark:border-white/20 dark:bg-white/5 dark:text-white"
            >
              Konsultasi Format <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {DELIVERY_METHODS_12.map((dm, index) => {
              const Icon = deliveryIcons[index] ?? BookOpen;
              return (
                <article
                  key={dm.method}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FBFE] p-5 transition hover:border-[#0B5FA5]/35 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-[#102038]"
                >
                  <div>
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] transition group-hover:bg-[#0B5FA5] group-hover:text-white dark:bg-white/10 dark:text-[#F7D44C]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-sm font-extrabold leading-snug text-[#082557] dark:text-white">
                          {dm.method}
                        </h3>
                        <p className="mt-1 break-words text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                          {dm.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-white/10">
                    <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                      Paling sesuai untuk
                    </p>
                    <p className="mt-1 break-words text-xs font-semibold leading-relaxed text-[#082557] dark:text-slate-200">
                      {dm.bestFor}
                    </p>
                    <div aria-label="Level kompetensi" className="mt-3 flex flex-wrap gap-1.5">
                      {dm.levels.split("·").map((level) => {
                        const name = deliveryLevelNames[level.trim()] ?? level.trim();
                        return (
                          <span
                            key={name}
                            className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#334663] dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                          >
                            {name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 05. QUALITY ASSURANCE — Kirkpatrick 1–4 + 6 Target Mutu (Split)   */}
      {/* ================================================================= */}
      <section
        id="mutu"
        aria-label="Quality assurance and measurement"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F7F9FC] py-14 sm:py-16 dark:border-white/10 dark:bg-[#07101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Kirkpatrick Level 1–4 */}
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0F766E] dark:text-teal-300">
                05 · Quality Assurance &amp; Measurement
              </span>
              <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
                Evaluasi Kirkpatrick Level 1–4
              </h2>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {KIRKPATRICK_LEVELS.map((k) => (
                  <div
                    key={k.level}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-white/10 dark:bg-[#102038]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E6F7F5] px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-[#0F766E] dark:bg-teal-500/20 dark:text-teal-300">
                        {k.level}
                      </span>
                      <span className="text-[11px] font-bold text-[#082557] dark:text-white">
                        {k.focus}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-bold text-[#0B5FA5] dark:text-[#7CC4FA]">
                      {k.instrument}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                      {k.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: 6 Quality Targets Scorecard */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_32px_-16px_rgba(8,37,87,0.16)] dark:border-white/10 dark:bg-[#102038]">
                <div className="h-[4px] w-full bg-[#0F766E]" />
                <div className="p-6">
                  <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0F766E] dark:text-teal-300">
                    6 Target Mutu Pembelajaran
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {QUALITY_TARGETS_6.map((q) => (
                      <div
                        key={q.metric}
                        className="rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-4 dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <p className="font-mono text-xl font-extrabold text-[#082557] dark:text-[#F7D44C]">
                          {q.target}
                        </p>
                        <p className="mt-1 text-[11px] font-semibold leading-snug text-[#52627A] dark:text-slate-300">
                          {q.metric}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-slate-200/80 bg-[#F4F8FD] px-6 py-4 text-[11px] leading-relaxed text-[#52627A] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
                  Evaluasi lanjutan 30, 60, dan 90 hari tersedia untuk program strategis. Target
                  pembelajaran dipisahkan dari target bisnis; Seraya Institute tidak memberikan
                  jaminan peningkatan kinerja.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 06. WHY SERAYA (12 KEUNGGULAN) & 6 LANGKAH PROSES                 */}
      {/* ================================================================= */}
      <section
        id="keunggulan"
        className="scroll-mt-20 bg-white py-14 sm:py-16 dark:bg-[#0A1628]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              06 · Why Seraya Institute
            </span>
            <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              12 Keunggulan Pendekatan Layanan Seraya Institute
            </h2>
          </div>

          {/* Clean Hairline Editorial Index (Big 4 style — uncluttered & easy to scan) */}
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_RTI_12.map((w) => (
              <div
                key={w.no}
                className="border-t border-slate-200/90 pt-4 dark:border-white/10"
              >
                <span className="font-mono text-[11px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                  {w.no}
                </span>
                <h3 className="mt-1.5 font-sans text-sm font-extrabold text-[#082557] dark:text-white">
                  {w.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 6-Step Request Process + Executive Closing CTA Card */}
          <div className="mt-14 grid min-w-0 grid-cols-1 gap-6 border-t border-slate-200/90 pt-12 lg:grid-cols-12 dark:border-white/10">
            <div className="min-w-0 lg:col-span-8">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                Request &amp; Registration Process
              </span>
              <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] dark:text-white">
                6 Langkah Pengajuan hingga Evaluasi Program
              </h2>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {REGISTRATION_PROCESS_6.map((p) => (
                  <div
                    key={p.step}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/85 bg-[#F8FBFF] p-4 text-xs dark:border-white/10 dark:bg-[#102038]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#082557] font-mono text-[11px] font-extrabold text-[#F7D44C]">
                      {p.step}
                    </span>
                    <div>
                      <p className="font-extrabold text-[#082557] dark:text-white">{p.title}</p>
                      <p className="mt-1 leading-relaxed text-[#52627A] dark:text-slate-300">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 border-t border-slate-200/80 pt-5 text-xs sm:grid-cols-3 dark:border-white/10">
                <div className="flex items-start gap-2.5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FA5]" />
                  <span className="text-[#52627A] dark:text-slate-300">
                    <strong className="text-[#082557] dark:text-white">Transparansi Rate Card:</strong>{" "}
                    berbasis Pricing Matrix resmi 2027.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <span className="text-[#52627A] dark:text-slate-300">
                    <strong className="text-[#082557] dark:text-white">Integritas Terverifikasi:</strong>{" "}
                    rujukan klien/trainer dengan persetujuan tertulis.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span className="text-[#52627A] dark:text-slate-300">
                    <strong className="text-[#082557] dark:text-white">Kepatuhan UU PDP:</strong>{" "}
                    tata kelola data sesuai UU No. 27/2022.
                  </span>
                </div>
              </div>
            </div>

            <aside className="relative flex h-fit min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#0B5FA5]/30 bg-gradient-to-br from-[#082557] via-[#0B3D7A] to-[#0B5FA5] p-6 text-white shadow-[0_18px_40px_-16px_rgba(8,37,87,0.45)] lg:sticky lg:top-24 lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#F7D44C]/15 blur-2xl"
              />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F7D44C]">
                  <Layers className="h-3.5 w-3.5" /> Langkah Berikutnya
                </span>
                <h2 className="mt-3 font-sans text-xl font-extrabold text-white">
                  Mulai Perencanaan SDM 2027
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-100">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F7D44C]" />
                    <span>{stats.programs} Program × 25 elemen terstruktur</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F7D44C]" />
                    <span>Kalender 12 bulan &amp; Competency Matrix</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F7D44C]" />
                    <span>TNA Form &amp; Template RFQ resmi siap pakai</span>
                  </li>
                </ul>
              </div>
              <div className="relative z-10 mt-6 grid gap-2.5">
                <Link
                  href="/program"
                  className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#F7D44C] text-xs font-extrabold text-[#082557] shadow-md transition hover:bg-white"
                >
                  Buka {stats.programs} Program Explorer
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/tna"
                  className="flex h-11 items-center justify-center rounded-full border border-white/35 bg-white/10 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  Isi TNA Form / RFQ 2027
                </Link>
                <Link
                  href="/dokumen"
                  className="flex h-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-xs font-bold text-white/95 transition hover:bg-black/30"
                >
                  Pusat Unduhan Katalog 2027
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
