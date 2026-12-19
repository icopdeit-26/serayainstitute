import { CatalogDownloadLink } from "@/components/shared/CatalogDownloadLink";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
  X as XIcon,
} from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getPricingRulesConfig, getSiteSettings } from "@/lib/cms/settings";
import { calculatePartnershipSavings } from "@/lib/pricing/engine";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreakevenCalculator } from "@/components/pricing/BreakevenCalculator";
import { PricingComparisonInfographic } from "@/components/home/VisualInfographics";
import { ProgramDetailActions } from "@/components/catalog/ProgramDetailActions";
import { GatedPriceValue } from "@/components/shared/GatedPriceValue";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContextualLeadCta, SeoFaqSection } from "@/components/seo/SeoLeadSection";
import { getPublicPriceMode } from "@/lib/auth/price-access";
import { projectPrice } from "@/lib/pricing/visibility";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  type FaqSchemaItem,
} from "@/lib/seo/structured-data";
import { formatIDR } from "@/lib/utils";
import {
  ANNUAL_PARTNERSHIP_CYCLE_5,
  COOPERATION_SCHEMES_2027,
  CREDIT_CONVERSION_OFFICIAL,
  DIRECTORATE_BUDGET_SIMULATION,
  MARKET_SURVEY_BENCHMARKS_2027,
  PRICING_FACTORS_2027,
  PROPOSAL_ALLOCATION_36_CREDITS,
} from "@/data/catalog-reference-2027";

const PRICING_NAV = [
  { id: "panduan-skema", no: "01", label: "Panduan Skema" },
  { id: "kalkulator-breakeven", no: "02", label: "Kalkulator Impas" },
  { id: "rate-card", no: "03", label: "Rate Card Tier" },
  { id: "kemitraan", no: "04", label: "Kemitraan Tahunan" },
  { id: "bundel-consulting", no: "05", label: "Bundel Consulting" },
  { id: "ketentuan", no: "06", label: "Ketentuan & Benchmark" },
] as const;

const PRICING_FAQS: FaqSchemaItem[] = [
  {
    question: "Berapa kapasitas peserta standar untuk pelatihan In-House di Seraya Institute?",
    answer:
      "Kapasitas standar setiap kelas In-House adalah 25–30 peserta per batch. Apabila jumlah peserta melebihi 30 orang, peserta tambahan dikenakan biaya 60% dari tarif kelas publik per peserta.",
  },
  {
    question: "Kapan pelatihan In-House lebih hemat dibanding mengirim pegawai ke Kelas Publik?",
    answer:
      "Secara umum, In-House Training lebih efisien secara biaya ketika institusi mengirimkan 9 peserta atau lebih untuk topik yang sama. Anda dapat mensimulasikan titik impas (breakeven) langsung pada kalkulator di halaman ini.",
  },
  {
    question: "Bagaimana potongan multi-batch dan efisiensi Annual Learning Partnership bekerja?",
    answer:
      "Pemesanan 3–5 batch mendapatkan diskon multi-batch 5%, dan 6–11 batch mendapatkan diskon 8%. Untuk kebutuhan 12 kelas atau lebih per tahun, paket Annual Learning Partnership (12–60+ Learning Credits) memberikan efisiensi anggaran 6–21% dengan satu perjanjian induk.",
  },
  {
    question: "Apakah estimasi tarif sudah termasuk PPN dan pelaksanaan di luar Jakarta?",
    answer:
      "Seluruh tarif pada katalog merupakan estimasi awal wilayah Jakarta & sekitarnya (Jabodetabek) dan belum termasuk PPN. Untuk pelaksanaan di luar Jabodetabek, terdapat penyesuaian biaya transportasi dan akomodasi tim fasilitator sesuai ruang lingkup yang disepakati pada penawaran resmi.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Harga Training Perbankan, Tier Investasi & Annual Learning Partnership 2027",
  description:
    "Bandingkan estimasi biaya in-house training bank, kelas publik, online/hybrid, kalkulator titik impas, dan 5 paket Annual Learning Partnership (efisiensi 6–21%) untuk perencanaan anggaran SDM.",
  canonicalPath: "/harga",
  keywords: [
    "biaya training perbankan",
    "harga in-house training bank",
    "rate card pelatihan perbankan 2027",
    "annual learning partnership bank",
    "kalkulator biaya training in-house",
  ],
});

export default async function PricingPage() {
  const [tiers, packages, bundles, rules, settings, requestHeaders] = await Promise.all([
    prisma.priceTier.findMany({
      where: { deletedAt: null },
      orderBy: [{ format: "asc" }, { inhousePrice: "asc" }],
    }),
    prisma.partnershipPackage.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.consultBundle.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: { sortOrder: "asc" },
    }),
    getPricingRulesConfig(),
    getSiteSettings(),
    headers(),
  ]);
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: "Beranda", path: "/" },
    { name: "Harga & Kemitraan 2027", path: "/harga" },
  ]);
  const serviceJsonLd = buildServiceJsonLd({
    siteUrl,
    name: "Skema Investasi Pelatihan Perbankan & Annual Learning Partnership 2027",
    description:
      "Layanan In-House Training, Kelas Publik, Online/Hybrid, 5 paket Annual Learning Partnership (efisiensi 6–21%), dan 9 bundel Training + Consulting.",
    path: "/harga",
    serviceType: "Corporate Banking Training & Advisory Packages",
    providerName: settings.brand.name,
    catalogItems: [
      ...packages.map((p) => p.name),
      ...bundles.slice(0, 5).map((b) => b.name),
    ],
  });
  const faqJsonLd = buildFaqJsonLd(PRICING_FAQS);

  const mode = await getPublicPriceMode(settings.pricing);

  const inhouseTiers = tiers.filter((t) => t.format === "INHOUSE");
  const onlineHybridTiers = tiers.filter((t) => t.format !== "INHOUSE");

  const calculatorTiers = inhouseTiers.map((t) => ({
    key: t.key,
    tierName: t.tierName,
    refType: "tier" as const,
    format: t.format,
    hasPublic: t.publicPrice !== null,
  }));
  const tierRange = (t: { rangeLow: unknown; rangeHigh: unknown }) => ({
    low: t.rangeLow != null ? Number(t.rangeLow) : null,
    high: t.rangeHigh != null ? Number(t.rangeHigh) : null,
  });
  const isRange = settings.pricing.visibilityMode === "RANGE";
  const showPrice = (amount: number, stored?: { low: number | null; high: number | null }) =>
    projectPrice(amount, mode, settings.pricing, stored);

  return (
    <div className="bg-white text-[#082557] dark:bg-[#07101D] dark:text-white">
      <JsonLd data={[breadcrumbJsonLd, serviceJsonLd, faqJsonLd]} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. BIG 4 EXECUTIVE COMMERCIAL INVESTMENT MASTHEAD                 */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pt-6 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Harga & Kemitraan 2027" }]} />

          <div className="mt-4 grid gap-8 pb-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left 7 Cols: Commercial Guide Headline & Actions */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Skema Investasi Institusi &amp; Kemitraan 2027
                  </span>
                </div>

                <h1 className="mt-3.5 font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[44px] dark:text-white">
                  Skema Investasi &amp;{" "}
                  <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">
                    Kemitraan Tahunan 2027
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                  Bandingkan tier program, titik impas in-house vs kelas publik, dan efisiensi
                  6–21% paket Annual Learning Partnership.{" "}
                  {settings.pricing.visibilityMode === "RANGE"
                    ? "Seluruh nilai merupakan kisaran estimasi awal; angka final dikonfirmasi melalui penawaran resmi."
                    : "Estimasi nominal rate card tersedia bagi institusi yang telah mengisi profil singkat atau melalui penawaran resmi."}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#082557] px-6 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B5FA5] sm:text-sm dark:bg-[#F7D44C] dark:text-[#082557]"
                >
                  Ajukan Permintaan Penawaran (RFQ)
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <CatalogDownloadLink
                  label="Investment & Pricing Matrix 2027"
                  href="/downloads/07_Investment_Pricing_Matrix_2027.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-xs font-bold text-[#082557] shadow-2xs transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] sm:text-sm dark:border-white/20 dark:bg-white/5 dark:text-white"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  Unduh Pricing Matrix 2027 (PDF)
                </CatalogDownloadLink>
              </div>
            </div>

            {/* Right 5 Cols: Executive Procurement Summary Panel */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#082557] text-white shadow-[0_20px_48px_-20px_rgba(8,37,87,0.4)] dark:border-white/15">
                <div className="border-b border-white/10 px-6 py-4">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
                    Procurement Quick Reference
                  </span>
                  <p className="mt-1 text-sm font-extrabold text-white">
                    Ringkasan Efisiensi &amp; Kapasitas 2027
                  </p>
                </div>

                <div className="grid grid-cols-2 divide-x divide-y divide-white/10">
                  {[
                    { v: "≥ 9 Org", l: "Titik Impas In-House", sub: "Lebih hemat dari publik" },
                    { v: "25–30 Org", l: "Kapasitas Standar", sub: "Per batch In-House" },
                    { v: "6–21%", l: "Efisiensi Partnership", sub: "12–60+ Learning Credits" },
                    { v: "5–8%", l: "Diskon Multi-Batch", sub: "Pemesanan 3–11 kelas" },
                  ].map((item) => (
                    <div key={item.l} className="px-5 py-4">
                      <p className="font-mono text-xl font-extrabold tabular-nums text-[#F7D44C]">
                        {item.v}
                      </p>
                      <p className="mt-1 text-xs font-bold text-white">{item.l}</p>
                      <p className="mt-0.5 text-[10.5px] text-slate-300">{item.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#061C44] px-5 py-3 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 text-[#F7D44C]" />
                    Basis: Jakarta &amp; Sekitarnya
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">
                    Excl. PPN {settings.pricing.vatPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* In-Page Executive Chapter Navigation Bar */}
          <nav
            aria-label="Navigasi bagian halaman Harga & Kemitraan"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-slate-200/80 py-1 dark:border-white/10"
          >
            {PRICING_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold text-[#475569] transition hover:bg-[#F4F8FD] hover:text-[#082557] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                <span className="font-mono text-[10px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                  {item.no}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 01 & 02. PANDUAN PEMILIHAN SKEMA + KALKULATOR BREAKEVEN           */}
      {/* ================================================================= */}
      <section
        id="panduan-skema"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F7F9FC] py-12 sm:py-16 dark:border-white/10 dark:bg-[#07101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              01 · Decision Guide
            </span>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              Pilih Model Akuisisi Paling Efisien untuk Bank Anda
            </h2>
          </div>

          <PricingComparisonInfographic />

          {/* 02. Interactive Breakeven Calculator */}
          <div id="kalkulator-breakeven" className="mt-12 scroll-mt-24">
            <div className="mb-5 max-w-3xl">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                02 · Interactive Breakeven Simulator
              </span>
              <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] dark:text-white">
                Simulasikan Titik Impas In-House vs Kelas Publik
              </h2>
            </div>
            <BreakevenCalculator
              tiers={calculatorTiers}
              initialTierKey="I2"
              disclaimer={settings.pricing.disclaimerText}
            />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03. RATE CARD TIER IN-HOUSE, PUBLIK & ONLINE/HYBRID               */}
      {/* ================================================================= */}
      <section
        id="rate-card"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0A1628]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                03 · Institutional Rate Card
              </span>
              <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
                Tier Harga In-House &amp; Kelas Publik
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#52627A] sm:text-sm dark:text-slate-300">
                Kapasitas standar in-house: 25–30 peserta per kelas (peserta tambahan di atas 30
                orang dikenakan 60% harga publik per peserta). Nilai tertera merupakan{" "}
                <strong className="text-[#082557] dark:text-white">estimasi awal</strong> untuk
                wilayah <strong className="text-[#082557] dark:text-white">Jakarta &amp; sekitarnya</strong>.
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F8FD] px-3.5 py-1.5 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#082557] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D44C]">
              <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
              Basis Wilayah: Jabodetabek
            </span>
          </div>

          {/* Structured Big 4 Financial Ledger Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_28px_-16px_rgba(8,37,87,0.14)] dark:border-white/10 dark:bg-[#102038]">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#082557] via-[#0B5FA5] to-[#F5B81A]" />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200/90 bg-[#F4F8FD] text-[11px] uppercase tracking-wider text-[#475569] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  <tr>
                    <th className="px-5 py-3.5 font-extrabold">Kode</th>
                    <th className="px-5 py-3.5 font-extrabold">Tier Kompetensi &amp; Durasi</th>
                    <th className="px-5 py-3.5 text-right font-extrabold">Estimasi In-House / Kelas</th>
                    <th className="px-5 py-3.5 text-right font-extrabold">Estimasi Publik / Peserta</th>
                    <th className="px-5 py-3.5 text-right font-extrabold">Learning Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/75 dark:divide-white/10">
                  {inhouseTiers.map((t) => (
                    <tr
                      key={t.key}
                      className="transition hover:bg-[#F8FBFF] dark:hover:bg-white/[0.03]"
                    >
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-md bg-[#E8F2FC] px-2 py-0.5 font-mono text-xs font-extrabold text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                          {t.key}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-bold text-[#082557] dark:text-white">
                        {t.tierName}
                      </td>
                      <td className="px-5 py-3.5 text-right font-extrabold tabular-nums text-[#082557] dark:text-white">
                        <GatedPriceValue
                          price={showPrice(Number(t.inhousePrice), tierRange(t))}
                          compact={isRange}
                          contextLabel={`Tier ${t.key} — ${t.tierName}`}
                          lockedLabel="Buka Rate"
                        />
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-[#52627A] dark:text-slate-300">
                        {t.publicPrice ? (
                          <GatedPriceValue
                            price={showPrice(Number(t.publicPrice))}
                            compact={isRange}
                            contextLabel={`Kelas Publik ${t.key}`}
                            lockedLabel="Terkunci"
                          />
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-extrabold tabular-nums text-[#0F766E] dark:text-teal-300">
                        {rules.creditConversion.tierCredits[t.key] ?? 1} kredit
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Procurement Governance Notes */}
          <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200/90 bg-[#F8FBFF] p-5 md:grid-cols-2 md:divide-x md:divide-slate-200/80 dark:border-white/10 dark:bg-[#102038] dark:divide-white/10">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#082557] text-[#F7D44C]">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="text-xs leading-relaxed">
                <p className="font-extrabold text-[#082557] dark:text-white">
                  Ketentuan Wilayah Jakarta &amp; Sekitarnya
                </p>
                <p className="mt-1 text-[#52627A] dark:text-slate-300">
                  Tarif berlaku untuk wilayah{" "}
                  <strong className="text-[#082557] dark:text-white">Jabodetabek</strong>. Untuk
                  pelaksanaan di luar wilayah tersebut, terdapat penyesuaian biaya{" "}
                  <strong className="text-[#082557] dark:text-white">
                    transportasi &amp; akomodasi
                  </strong>{" "}
                  tim fasilitator.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:pl-6">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#082557] text-[#F7D44C]">
                <FileText className="h-4 w-4" />
              </span>
              <div className="text-xs leading-relaxed">
                <p className="font-extrabold text-[#082557] dark:text-white">
                  Sifat Estimasi Awal &amp; Finalisasi Penawaran
                </p>
                <p className="mt-1 text-[#52627A] dark:text-slate-300">
                  Seluruh nilai merupakan{" "}
                  <strong className="text-[#082557] dark:text-white">estimasi awal</strong> (belum
                  termasuk PPN {settings.pricing.vatPercent}%) dan difinalisasi pasca pembahasan{" "}
                  <strong className="text-[#082557] dark:text-white">
                    scope, opsi trainer, serta deliverables
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Online, Webinar & Hybrid Formats */}
          <div className="mt-10">
            <h3 className="font-sans text-lg font-extrabold text-[#082557] dark:text-white">
              Format Online, Webinar &amp; Hybrid
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {onlineHybridTiers.map((t) => (
                <div
                  key={t.key}
                  className="rounded-2xl border border-slate-200/90 bg-[#F9FBFE] p-5 transition hover:border-[#0B5FA5]/35 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-[#102038]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#E8F2FC] px-2 py-0.5 font-mono text-xs font-extrabold text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                      {t.key}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#475569] dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
                      {t.format}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-extrabold text-[#082557] dark:text-white">
                    {t.tierName}
                  </p>
                  <div className="mt-2.5 border-t border-slate-200/75 pt-2.5 dark:border-white/10">
                    <GatedPriceValue
                      price={showPrice(Number(t.inhousePrice), tierRange(t))}
                      compact={isRange}
                      contextLabel={`Format ${t.tierName}`}
                      lockedLabel="Buka Estimasi"
                      className="text-lg font-extrabold text-[#082557] dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04. ANNUAL LEARNING PARTNERSHIP PACKAGES + CREDIT CONVERSION      */}
      {/* ================================================================= */}
      <section
        id="kemitraan"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F7F9FC] py-12 sm:py-16 dark:border-white/10 dark:bg-[#07101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              04 · Annual Learning Partnership
            </span>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              Paket Kemitraan Tahunan (Efisiensi 6–21%)
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#52627A] sm:text-sm dark:text-slate-300">
              Penghematan dihitung otomatis terhadap tarif standar kelas 1 hari Basic/Intermediate.
              1 Learning Credit setara 1 kelas in-house 1 hari Basic/Intermediate.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => {
              const priceNum = pkg.price ? Number(pkg.price) : 0;
              const stats =
                mode === "exact" && !pkg.isCustom && priceNum > 0
                  ? calculatePartnershipSavings(
                      pkg.credits,
                      priceNum,
                      rules.creditConversion.baselineClassPrice
                    )
                  : null;

              return (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-[0_8px_28px_-16px_rgba(8,37,87,0.16)] transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-[#102038] ${
                    pkg.highlight
                      ? "border-2 border-[#082557] ring-2 ring-[#F5B81A]/35 dark:border-[#F7D44C]"
                      : "border-slate-200/90 dark:border-white/10"
                  }`}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[3.5px]"
                    style={{ backgroundColor: pkg.highlight ? "#F5B81A" : "#0B5FA5" }}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#0B5FA5] dark:text-[#F7D44C]">
                      {pkg.isCustom ? "> 60 Kelas / Tahun" : `${pkg.credits} Learning Credits`}
                    </span>
                    {pkg.highlight ? (
                      <span className="rounded-full bg-[#FEF6E0] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#92400E]">
                        Paling Populer
                      </span>
                    ) : (
                      stats &&
                      stats.savingsPercent > 0 && (
                        <span className="rounded-full bg-[#E6F7F5] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#0F766E]">
                          Hemat {stats.savingsPercent}%
                        </span>
                      )
                    )}
                  </div>

                  <h3 className="mt-2.5 font-sans text-lg font-extrabold text-[#082557] dark:text-white">
                    {pkg.name}
                  </h3>

                  <div className="mt-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
                    {pkg.isCustom ? (
                      <p className="text-xl font-extrabold text-[#082557] dark:text-white">
                        Berdasarkan Proposal
                      </p>
                    ) : (
                      <>
                        <div className="mt-1">
                          <GatedPriceValue
                            price={showPrice(priceNum, tierRange(pkg))}
                            compact
                            contextLabel={pkg.name}
                            lockedLabel="Buka Estimasi Paket"
                            className="text-2xl font-extrabold text-[#082557] dark:text-white"
                          />
                        </div>
                        {stats && (
                          <p className="mt-1 text-xs text-[#52627A] dark:text-slate-300">
                            Setara{" "}
                            <strong className="text-[#082557] dark:text-white">
                              {formatIDR(stats.pricePerCredit, { compact: true })}
                            </strong>{" "}
                            / kredit (hemat {formatIDR(stats.savingsAmount, { compact: true })})
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  <ul className="mt-4 flex-1 space-y-2 text-xs text-[#475569] dark:text-slate-300">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    {!pkg.isCustom && priceNum > 0 ? (
                      <ProgramDetailActions
                        id={pkg.id}
                        code={pkg.slug.toUpperCase()}
                        title={pkg.name}
                        inhousePrice={showPrice(priceNum, tierRange(pkg))}
                        refType="package"
                      />
                    ) : (
                      <Link
                        href="/kontak"
                        className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#082557] px-4 text-xs font-extrabold text-white transition hover:bg-[#0B5FA5]"
                      >
                        Diskusikan Proposal Custom
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Konversi Learning Credit & Siklus Kemitraan Tahunan */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-6 dark:border-white/10 dark:bg-[#102038]">
              <h3 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
                Tabel Konversi Learning Credit
              </h3>
              <p className="mt-1 text-xs text-[#52627A] dark:text-slate-300">
                1 kredit = 1 kelas in-house 1 hari Basic/Intermediate (maks. 30 peserta). Program
                multi-hari dikonversi secara transparan:
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/10">
                <table className="w-full border-collapse text-xs">
                  <thead className="bg-[#F4F8FD] text-[#475569] dark:bg-white/[0.04] dark:text-slate-300">
                    <tr>
                      <th className="px-3.5 py-2.5 text-left font-extrabold">Format Program</th>
                      <th className="px-3.5 py-2.5 text-right font-extrabold">Kredit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/75 dark:divide-white/10">
                    {CREDIT_CONVERSION_OFFICIAL.map((c) => (
                      <tr key={c.format}>
                        <td className="px-3.5 py-2.5 font-medium text-[#082557] dark:text-slate-200">
                          {c.format}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono font-extrabold text-[#0F766E] dark:text-teal-300">
                          {c.credits} kredit
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-6 dark:border-white/10 dark:bg-[#102038]">
              <div>
                <h3 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
                  Siklus Kemitraan Tahunan (5 Tahap)
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {ANNUAL_PARTNERSHIP_CYCLE_5.map((cy) => (
                    <div
                      key={cy.step}
                      className="rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-3 text-center dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#082557] font-mono text-[11px] font-extrabold text-[#F7D44C]">
                        {cy.step}
                      </span>
                      <p className="mt-2 text-[11px] font-extrabold text-[#082557] dark:text-white">
                        {cy.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#52627A] dark:text-slate-400">
                        {cy.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {mode === "exact" && (
                <div className="mt-6 rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-4 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-extrabold text-[#082557] dark:text-white">
                    {DIRECTORATE_BUDGET_SIMULATION.title}
                  </p>
                  <ul className="mt-2 space-y-1 text-[#52627A] dark:text-slate-300">
                    {DIRECTORATE_BUDGET_SIMULATION.rows.map((r) => (
                      <li key={r.component} className="flex justify-between gap-2">
                        <span>
                          {r.classes}× {r.component}
                        </span>
                        <span className="font-mono font-bold text-[#082557] dark:text-white">
                          Rp {r.subtotalJt} jt
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2.5 flex justify-between border-t border-slate-200/80 pt-2 font-extrabold text-[#082557] dark:border-white/10 dark:text-white">
                    <span>
                      Total Pay per Class ({DIRECTORATE_BUDGET_SIMULATION.totalClasses} kelas /{" "}
                      {DIRECTORATE_BUDGET_SIMULATION.equivalentCredits} kredit)
                    </span>
                    <span className="font-mono">
                      Rp {DIRECTORATE_BUDGET_SIMULATION.totalPayPerClassJt} jt
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold text-[#0F766E] dark:text-teal-300">
                    {DIRECTORATE_BUDGET_SIMULATION.alternativeLabel}: Rp{" "}
                    {DIRECTORATE_BUDGET_SIMULATION.alternativePriceJt} jt
                  </p>
                </div>
              )}
            </div>
          </div>

          {mode === "exact" && (
            <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#102038]">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B5FA5] dark:text-[#F7D44C]">
                    Contoh Alokasi 1 Tahun Anggaran
                  </span>
                  <h3 className="mt-1 font-sans text-lg font-extrabold text-[#082557] dark:text-white">
                    Simulasi Alokasi Proposal: Business Accelerator Partnership (36 Kredit)
                  </h3>
                </div>
                <span className="rounded-full bg-[#E6F7F5] px-3 py-1 font-mono text-xs font-extrabold text-[#0F766E]">
                  Pay per Class Rp 649 jt → Paket Rp 565 jt (Hemat Rp 84 jt / ±13%)
                </span>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead className="bg-[#F4F8FD] text-[#475569] dark:bg-white/[0.04]">
                    <tr>
                      <th className="px-3.5 py-2.5 font-extrabold">Periode</th>
                      <th className="px-3.5 py-2.5 font-extrabold">Kode</th>
                      <th className="px-3.5 py-2.5 font-extrabold">Program</th>
                      <th className="px-3.5 py-2.5 text-right font-extrabold">Kredit</th>
                      <th className="px-3.5 py-2.5 text-right font-extrabold">Pay per Class</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/75 dark:divide-white/10">
                    {PROPOSAL_ALLOCATION_36_CREDITS.map((row) => (
                      <tr key={`${row.quarter}-${row.code}`}>
                        <td className="px-3.5 py-2.5 font-mono font-extrabold text-[#0B5FA5]">
                          {row.quarter}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono font-bold">{row.code}</td>
                        <td className="px-3.5 py-2.5 font-medium text-[#082557] dark:text-slate-200">
                          {row.program}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono">{row.credits}</td>
                        <td className="px-3.5 py-2.5 text-right font-mono">
                          Rp {row.payPerClassJt} jt
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 05. 9 BUNDEL TRAINING + CONSULTING & IMPLEMENTASI                 */}
      {/* ================================================================= */}
      <section
        id="bundel-consulting"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0A1628]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              05 · Advisory &amp; Implementation Bundles
            </span>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              9 Bundel Training + Consulting &amp; Implementasi
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#52627A] sm:text-sm dark:text-slate-300">
              Rangkaian pelatihan bersama pendampingan implementasi, penyusunan SOP, dashboard KPI,
              hingga asesmen kompetensi.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bundles.map((b, idx) => (
              <div
                key={b.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9FBFE] p-5 transition hover:border-[#0B5FA5]/35 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-[#102038]"
              >
                <div>
                  <span className="font-mono text-[10.5px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
                    BUNDEL {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-extrabold text-[#082557] dark:text-white">
                    {b.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                    {b.scope}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs font-extrabold text-[#0B5FA5] dark:border-white/10 dark:text-[#F7D44C]">
                  {mode === "exact"
                    ? b.priceLabel
                    : "Berdasarkan proposal & ruang lingkup pendampingan"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 06. SKEMA KERJA SAMA, CAKUPAN BIAYA & BENCHMARK PASAR             */}
      {/* ================================================================= */}
      <section
        id="ketentuan"
        className="scroll-mt-20 bg-[#F7F9FC] py-12 sm:py-16 dark:bg-[#07101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-3xl">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
              06 · Commercial Terms &amp; Market Benchmark
            </span>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-[#082557] sm:text-3xl dark:text-white">
              Skema Kerja Sama, Cakupan Investasi &amp; Kalibrasi Pasar
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left 6 Cols: 8 Skema Kerja Sama Fleksibel */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-6 dark:border-white/10 dark:bg-[#102038]">
              <h3 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
                8 Skema Kerja Sama Fleksibel
              </h3>
              <div className="mt-4 divide-y divide-slate-200/80 text-xs dark:divide-white/10">
                {COOPERATION_SCHEMES_2027.map((sc, i) => (
                  <div key={sc.name} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-extrabold text-[#082557] dark:text-white">
                      <span className="mr-1.5 font-mono text-[#0B5FA5] dark:text-[#F7D44C]">
                        0{i + 1}.
                      </span>
                      {sc.name}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#52627A] dark:text-slate-300">
                      {sc.mechanism}
                    </p>
                    <p className="mt-1 text-[11px] font-bold text-[#0F766E] dark:text-teal-300">
                      Paling sesuai untuk: {sc.bestFor}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: Inclusions/Exclusions + Market Survey */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#102038]">
                <h3 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
                  Cakupan Investasi Standar &amp; Faktor Penentu Harga
                </h3>
                <div className="mt-4 grid gap-5 text-xs sm:grid-cols-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-extrabold text-[#0F766E]">
                      <ShieldCheck className="h-4 w-4" /> Termasuk dalam Biaya Kelas
                    </p>
                    <ul className="mt-2.5 space-y-2 text-[#475569] dark:text-slate-300">
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Trainer/fasilitator dan co-facilitator sesuai level</li>
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Desain &amp; kustomisasi materi serta studi kasus bank</li>
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Modul digital, workbook, template, dan tools</li>
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Pre-test, post-test &amp; evaluasi reaksi (Level 1–2)</li>
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Sertifikat keikutsertaan resmi</li>
                      <li className="flex gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#0F766E]" /> Laporan pelaksanaan &amp; rekomendasi tindak lanjut</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-extrabold text-[#52627A] dark:text-slate-300">Belum Termasuk</p>
                    <ul className="mt-2.5 space-y-2 text-[#52627A] dark:text-slate-400">
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> PPN ({settings.pricing.vatPercent}%) &amp; pajak lain sesuai ketentuan</li>
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> Venue, konsumsi &amp; akomodasi peserta (in-house)</li>
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> Transportasi &amp; akomodasi trainer luar Jabodetabek</li>
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> Biaya ujian sertifikasi eksternal (LSP/asosiasi)</li>
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> Lisensi teknologi / LMS pihak ketiga</li>
                      <li className="flex gap-1.5"><XIcon className="h-4 w-4 shrink-0 text-slate-400" /> Peserta &gt; 30 orang (60% harga publik/peserta)</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                    8 Faktor Penentu Harga:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {PRICING_FACTORS_2027.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-slate-200 bg-[#F4F8FD] px-2.5 py-1 text-[11px] font-semibold text-[#334663] dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 border-t border-slate-200/80 pt-3.5 text-xs leading-relaxed text-[#52627A] dark:border-white/10 dark:text-slate-400">
                  <strong className="text-[#082557] dark:text-white">Catatan:</strong>{" "}
                  {settings.pricing.disclaimerText} Masa berlaku penawaran resmi standar adalah{" "}
                  {settings.pricing.quoteValidDays} hari kalender sejak diterbitkan.
                </p>
              </div>

              {/* Market Survey Benchmark */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#102038]">
                <h3 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
                  Kalibrasi Survei Harga Pasar Pelatihan (20–21 Nov 2026)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                  Tarif katalog Seraya Institute berada di titik tengah rentang pasar — di atas
                  pelatihan umum namun jauh di bawah program eksekutif internasional, dengan
                  kustomisasi studi kasus setiap bank.
                </p>
                <div className="mt-4 max-h-72 overflow-y-auto overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/10">
                  <table className="w-full border-collapse text-left text-[11.5px]">
                    <thead className="sticky top-0 bg-[#F4F8FD] text-[#475569] dark:bg-[#0A1628] dark:text-slate-300">
                      <tr>
                        <th className="px-3 py-2 font-extrabold">Benchmark</th>
                        <th className="px-3 py-2 font-extrabold">Harga Pasar</th>
                        <th className="px-3 py-2 font-extrabold">Sumber</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/75 dark:divide-white/10">
                      {MARKET_SURVEY_BENCHMARKS_2027.map((m) => (
                        <tr key={m.benchmark}>
                          <td className="px-3 py-2 font-bold text-[#082557] dark:text-slate-200">
                            {m.benchmark}
                          </td>
                          <td className="px-3 py-2 font-mono font-bold text-[#0B5FA5] dark:text-[#F7D44C]">
                            {m.marketPrice}
                          </td>
                          <td className="px-3 py-2 text-[#52627A] dark:text-slate-400">
                            {m.source}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <ContextualLeadCta
            eyebrow="SIMULASI ANGGARAN & PENAWARAN RESMI"
            title="Butuh Simulasi Anggaran RBB atau Penawaran Resmi untuk Procurement?"
            description="Sampaikan target jumlah kelas, divisi peserta, dan jadwal pelaksanaan. Tim konsultan Seraya Institute menyiapkan simulasi penghematan Annual Learning Partnership dan penawaran resmi."
            whatsappNumber={settings.contact.whatsappNumber}
            whatsappMessage={`Halo Tim ${settings.brand.name}, kami ingin meminta simulasi anggaran & penawaran resmi pelatihan 2027 / Annual Learning Partnership.`}
          />
        </div>
      </section>

      <SeoFaqSection
        eyebrow="FAQ BIAYA & PENGADAAN PELATIHAN"
        title="Pertanyaan Umum tentang Tarif In-House, PPN & Kemitraan Tahunan"
        items={PRICING_FAQS}
        ctaHref="/tna?tab=rfq"
        ctaLabel="Ajukan Permintaan Penawaran (RFQ)"
      />
    </div>
  );
}
