import type { Metadata } from "next";
import { headers } from "next/headers";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  Globe,
  Landmark,
  Layers,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  VerifiedProofSection,
} from "@/components/home/HomeSections";
import { HomeHeroCarousel, type HomeHeroSlideItem } from "@/components/home/HomeHeroCarousel";
import { MobileHomeExperience } from "@/components/home/MobileHomeExperience";
import { JsonLd } from "@/components/seo/JsonLd";
import { z } from "zod";
import { getHomePageData } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import {
  buildFaqJsonLd,
  buildItemListJsonLd,
  type FaqSchemaItem,
} from "@/lib/seo/structured-data";
import { buildWhatsAppUrl } from "@/lib/utils";

const homeBlockTypes = [
  "HERO_CAROUSEL", "SEGMENT_TILES", "FACTUAL_STATS", "ACADEMY_CAROUSEL", "FLAGSHIP_CAROUSEL",
  "HOT_TOPICS", "PARTNERSHIP_LADDER", "VERIFIED_PROOF", "FINAL_CTA",
] as const;
const proofSchema = z.object({ category: z.string().optional(), summary: z.string().optional() });
const slideCtaSchema = z.object({ labelId: z.string().min(1), href: z.string().min(1) });

function getHomeFaqs(stats: { academies: number; programs: number; flagships: number; pathways: number }): FaqSchemaItem[] {
  return [
  {
    question: "Program pelatihan perbankan apa saja yang tersedia di Seraya Institute?",
    answer:
      `Seraya Institute menyediakan ${stats.academies} Academy spesialis, ${stats.programs} program terstruktur, ${stats.flagships} Program Flagship, dan ${stats.pathways} Learning Pathway mencakup GRC, Kepatuhan OJK & BI, Digital Banking & AI, Cybersecurity, Credit, Treasury, Sharia Banking, Operations, CX, hingga Leadership.`,
  },
  {
    question: "Apakah pelatihan bisa diselenggarakan secara In-House dan dikustomisasi sesuai studi kasus bank?",
    answer:
      "Ya. Seluruh program dapat dijalankan secara In-House (kapasitas standar 25–30 peserta per kelas), Online/Live Virtual, Hybrid, maupun Kelas Publik. Materi, studi kasus, dan deliverables disesuaikan dengan profil risiko, segmen institusi (Bank Umum, BPD, Bank Syariah, BPR, Multifinance/LJK), serta target RBB Anda.",
  },
  {
    question: "Berapa lama proses pengajuan proposal, silabus, dan estimasi biaya untuk HRD/Procurement?",
    answer:
      "Setelah Anda mengirimkan kebutuhan melalui halaman TNA/RFQ, Request Tema Kustom, atau WhatsApp resmi, tim konsultan kami menyiapkan draft silabus 25 elemen, opsi trainer praktisi, dan estimasi awal dalam waktu kurang dari 24 jam kerja (target penawaran resmi 3 hari kerja).",
  },
  {
    question: "Bagaimana mekanisme efisiensi anggaran dengan Annual Learning Partnership?",
    answer:
      "Untuk institusi yang merencanakan 12 kelas atau lebih dalam satu tahun anggaran, skema Annual Learning Partnership (12 hingga 60+ Learning Credits) memberikan efisiensi anggaran sekitar 6–21% dibanding tarif per kelas, satu kontrak induk, kalender pembelajaran 12 bulan, serta pelaporan evaluasi terpusat.",
  },
  {
    question: "Apa saja yang termasuk dalam biaya pelatihan in-house dan laporan evaluasi yang diterima HRD?",
    answer:
      "Biaya standar mencakup trainer praktisi perbankan, kustomisasi materi & studi kasus, modul digital & workbook/template kerja, pre-test & post-test (evaluasi Kirkpatrick Level 1–2), sertifikat resmi, serta laporan pelaksanaan dan rekomendasi tindak lanjut untuk pertanggungjawaban HRD.",
  },
  {
    question: "Bagaimana kepatuhan tata kelola data dan privasi klien di Seraya Institute?",
    answer:
      "Seluruh pengajuan konsultasi, TNA, dan permintaan penawaran dikelola sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dengan pencatatan persetujuan eksplisit, kontrol akses berbasis peran, dan jalur kontak Pejabat Pelindungan Data Pribadi (DPO).",
  },
];
}

function getSegmentPresentation(slug: string, nameId: string) {
  const key = `${slug} ${nameId}`.toLowerCase();
  if (/individu|profesional|personal/.test(key)) {
    return {
      Icon: UserCheck,
      badge: "Kelas Publik & Sertifikasi",
      cta: "Lihat Jalur Individu",
      iconWrap:
        "bg-[#FEF6E0] text-[#B47B09] group-hover:bg-[#F5B81A] group-hover:text-[#082557] dark:bg-[#F7D44C]/15 dark:text-[#F7D44C]",
    };
  }
  if (/bank-umum|bpd|konvensional/.test(key)) {
    return {
      Icon: Landmark,
      badge: "In-House & Corporate",
      cta: "Lihat Solusi Institusi",
      iconWrap:
        "bg-[#E8F2FC] text-[#0B5FA5] group-hover:bg-[#0B5FA5] group-hover:text-white dark:bg-white/10 dark:text-[#7CC4FA]",
    };
  }
  if (/syariah/.test(key)) {
    return {
      Icon: ShieldCheck,
      badge: "Perbankan Syariah",
      cta: "Lihat Solusi Syariah",
      iconWrap:
        "bg-[#E6F7F4] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white dark:bg-teal-500/15 dark:text-teal-300",
    };
  }
  if (/fintech|multifinance|bpr|ljk/.test(key)) {
    return {
      Icon: Briefcase,
      badge: "Lembaga Jasa Keuangan",
      cta: "Lihat Solusi Segmen",
      iconWrap:
        "bg-[#EEF2FF] text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-blue-500/15 dark:text-blue-300",
    };
  }
  return {
    Icon: Building2,
    badge: "Solusi Institusi",
    cta: "Lihat Solusi Segmen",
    iconWrap:
      "bg-[#E8F2FC] text-[#0B5FA5] group-hover:bg-[#0B5FA5] group-hover:text-white dark:bg-white/10 dark:text-[#F7D44C]",
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const [home, settings] = await Promise.all([getHomePageData(), getSiteSettings()]);
  return buildPageMetadata({
    title: "Training Perbankan & LJK Indonesia",
    description: `Seraya Institute menyediakan ${home.stats.programs} program training perbankan dan LJK, in-house training, GRC, audit, cybersecurity, serta pengembangan kompetensi SDM.`,
    canonicalPath: "/",
    brandName: settings.brand.name,
  });
}

export default async function HomePage() {
  const [home, settings, requestHeaders] = await Promise.all([
    getHomePageData(),
    getSiteSettings(),
    headers(),
  ]);
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;

  const featuredAcademies = home.academies.slice(0, 6);
  const featuredFlagships = home.flagships.slice(0, 6);
  const flagshipImages = [
    "/brand/executive-workshop.jpg",
    "/brand/cat-risk-grc.jpg",
    "/brand/digital-banking-ai.jpg",
    "/brand/cat-treasury-finance.jpg",
    "/brand/cat-credit-audit.jpg",
    "/brand/executive-boardroom.jpg",
  ];

  const heroSlides: HomeHeroSlideItem[] =
    home.slides.length > 0
      ? home.slides.map((slide) => {
          const primary = slideCtaSchema.safeParse(slide.ctaPrimaryJson);
          const secondary = slideCtaSchema.safeParse(slide.ctaSecondaryJson);
          return {
            id: slide.id,
            badgeId: slide.badgeId,
            titleId: slide.titleId,
            subtitleId: slide.subtitleId,
            mediaUrl: slide.mediaUrl,
            accentHex: slide.accentHex,
            ctaPrimaryJson: primary.success
              ? primary.data
              : { labelId: "Lihat Detail & Pesan", href: "/program" },
            ctaSecondaryJson: secondary.success ? secondary.data : null,
          };
        })
      : featuredFlagships.slice(0, 4).map((flg, idx) => ({
          id: flg.id,
          badgeId: `Program Unggulan · ${flg.code} · ${flg.durationLabel}`,
          titleId: flg.titleId,
          subtitleId: flg.taglineId,
          mediaUrl: flagshipImages[idx % flagshipImages.length],
          accentHex: flg.academy?.colorHex ?? "#0B5FA5",
          ctaPrimaryJson: {
            labelId: "Lihat Detail & Pesan Program",
            href: `/flagship/${flg.slug}#penawaran`,
          },
          ctaSecondaryJson: {
            labelId: "Ajukan Penawaran (RFQ)",
            href: "/tna?tab=rfq",
          },
        }));
  const section = "mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-16 lg:px-8";
  const card = "group block rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_18px_-10px_rgba(8,37,87,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/40 hover:shadow-[0_14px_28px_-14px_rgba(11,95,165,0.2)] focus-visible:outline-2 focus-visible:outline-[#0B5FA5] sm:p-5 dark:border-white/10 dark:bg-[#102038]";
  const heading = "font-sans text-xl font-extrabold uppercase tracking-tight text-[#082557] sm:text-[28px] dark:text-white";
  const description = "mt-1.5 text-xs leading-relaxed text-[#52627A] sm:mt-2 sm:text-sm dark:text-slate-300";
  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin berkonsultasi mengenai program training & penawaran resmi untuk institusi kami.`
  );
  const hrdTools = [
    { href: "/hrd-planner", title: "HRD Training Planner", desc: "Petakan kebutuhan kompetensi lintas divisi dan susun rekomendasi program secara interaktif.", icon: Compass },
    { href: "/harga#kalkulator-breakeven", title: "Kalkulator Anggaran", desc: "Bandingkan skema investasi In-House, Kelas Publik, dan Annual Learning Partnership.", icon: Layers },
    { href: "/regulasi", title: "Regulatory Training Radar", desc: "Telusuri kewajiban pelatihan berbasis regulasi OJK, Bank Indonesia, dan UU PDP.", icon: ShieldCheck },
  ];

  const academiesJsonLd = buildItemListJsonLd({
    siteUrl,
    name: "Pilihan Academy Pelatihan Perbankan Seraya Institute",
    description: "Pilihan Academy dari katalog Seraya Institute.",
    path: "/",
    items: featuredAcademies.map((ac) => ({
      name: `${ac.code} — ${ac.nameId}`,
      url: `/academy/${ac.slug}`,
      description: ac.focusId,
    })),
  });

  const homeFaqs = getHomeFaqs(home.stats);
  const faqJsonLd = buildFaqJsonLd(homeFaqs);

  const order = home.blocks ?? homeBlockTypes.map((blockType) => ({ id: blockType, blockType }));
  const factualIdx = order.findIndex((b) => b.blockType === "FACTUAL_STATS");
  const segmentIdx = order.findIndex((b) => b.blockType === "SEGMENT_TILES");
  const statsAfterHero = factualIdx === 1 && order[0]?.blockType === "HERO_CAROUSEL";
  const statsAfterSegments = factualIdx === segmentIdx + 1 && segmentIdx >= 0;
  const visibleSegments = home.segments.slice(0, 6);
  const showCustomBentoCard = visibleSegments.length === 2 || visibleSegments.length === 5;
  const segmentGridClass =
    visibleSegments.length === 1
      ? "no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-2"
      : visibleSegments.length === 4
        ? "no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        : "no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3";

  const blocks: Record<(typeof homeBlockTypes)[number], React.ReactNode> = {
    HERO_CAROUSEL: (
      <HomeHeroCarousel slides={heroSlides} programCount={home.stats.programs} />
    ),
    FACTUAL_STATS: (
      <section
        aria-label="Cakupan katalog"
        className={`relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          statsAfterHero
            ? "-mt-5 pb-6 sm:-mt-8 sm:pb-10"
            : statsAfterSegments
              ? "pb-9 pt-1 sm:pb-16"
              : "py-6 sm:py-10"
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_34px_-18px_rgba(8,37,87,0.16)] dark:border-white/10 dark:bg-[#102038]">
          <div className="h-[3px] w-full bg-gradient-to-r from-[#082557] via-[#0B5FA5] to-[#F5B81A]" />
          <div className="grid grid-cols-2 divide-y divide-slate-200/75 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-white/10">
            {[
              {
                n: home.stats.academies,
                label: "Academy Spesialis",
                sub: "Lintas fungsi bank",
                href: "/program",
                icon: Layers,
              },
              {
                n: home.stats.programs,
                label: "Program Terstruktur",
                sub: "Silabus 25 elemen",
                href: "/program",
                icon: BookOpen,
              },
              {
                n: home.stats.flagships,
                label: "Program Flagship",
                sub: "Opsi A / B / C",
                href: "/flagship",
                icon: Award,
              },
              {
                n: home.stats.pathways,
                label: "Learning Pathway",
                sub: "Basic ke Executive",
                href: "/pathway",
                icon: Compass,
              },
            ].map(({ n, label, sub, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center justify-between gap-2.5 px-3.5 py-3.5 transition hover:bg-[#F4F8FD] sm:gap-3 sm:px-6 sm:py-5 dark:hover:bg-white/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] transition group-hover:bg-[#0B5FA5] group-hover:text-white sm:h-11 sm:w-11 dark:bg-white/10 dark:text-[#F7D44C] dark:group-hover:bg-[#F7D44C] dark:group-hover:text-[#082557]">
                    <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-xl font-extrabold leading-none tabular-nums text-[#082557] transition group-hover:text-[#0B5FA5] sm:text-[28px] dark:text-white dark:group-hover:text-[#F7D44C]">
                      {n}
                    </p>
                    <p className="mt-1 truncate text-[11px] font-bold text-[#082557] sm:text-xs dark:text-slate-100">
                      {label}
                    </p>
                    <p className="mt-0.5 hidden truncate text-[11px] text-[#64748B] sm:block dark:text-slate-400">
                      {sub}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0B5FA5] lg:block dark:text-slate-600 dark:group-hover:text-[#F7D44C]" />
              </Link>
            ))}
          </div>

          {/* Mobile Quick-Action Conversion Hub: Immediate 1-tap CTA execution on HP */}
          <div className="border-t border-slate-200/80 bg-[#F4F8FD]/90 p-3.5 sm:hidden dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                Mulai Konsultasi atau Pesan Training
              </p>
              <span className="shrink-0 rounded-full bg-[#FEF6DC] px-2 py-0.5 text-[10px] font-extrabold text-[#9A6E05]">
                Respon &lt; 24 Jam
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <Link
                href="/tna?tab=rfq"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0B5FA5] px-3 text-xs font-extrabold text-white shadow-sm transition active:scale-95"
              >
                Minta Proposal
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0F766E] px-3 text-xs font-extrabold text-white shadow-sm transition active:scale-95"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                Chat WhatsApp
              </a>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold">
              <Link
                href="/program"
                className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[#082557] dark:border-white/10 dark:bg-[#0E1E36] dark:text-white"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#0B5FA5] dark:text-[#F7D44C]" />
                Katalog
              </Link>
              <Link
                href="/kalender"
                className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[#082557] dark:border-white/10 dark:bg-[#0E1E36] dark:text-white"
              >
                <CalendarDays className="h-3.5 w-3.5 text-[#0B5FA5] dark:text-[#F7D44C]" />
                Kalender
              </Link>
              <Link
                href="/harga"
                className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[#082557] dark:border-white/10 dark:bg-[#0E1E36] dark:text-white"
              >
                <Layers className="h-3.5 w-3.5 text-[#0B5FA5] dark:text-[#F7D44C]" />
                Paket Biaya
              </Link>
            </div>
          </div>
        </div>
      </section>
    ),
    SEGMENT_TILES: (
      <section
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          statsAfterSegments ? "pb-5 pt-8 sm:pb-7 sm:pt-14" : "py-9 sm:py-16"
        }`}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="seraya-heading-bar">
            <h2 className={heading}>Sektor &amp; Segmen Institusi</h2>
            <p className={description}>
              Pilih jenis institusi atau jalur Anda untuk melihat rekomendasi program yang paling sesuai.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] font-bold text-[#0B5FA5] sm:hidden dark:text-[#F7D44C]">
              Geser ke samping →
            </span>
            <Link
              href="/solusi-hrd-bank"
              className="seraya-pill-outline h-9 shrink-0 px-4 text-xs sm:h-10 sm:px-5"
            >
              Solusi HRD &amp; CorpU
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className={segmentGridClass}>
          {visibleSegments.map((s) => {
            const { Icon, badge, cta, iconWrap } = getSegmentPresentation(s.slug, s.nameId);
            return (
              <Link
                key={s.slug}
                href={`/solusi/${s.slug}`}
                className={`${card} flex h-full w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between p-4 sm:w-auto sm:max-w-none sm:p-6`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition sm:h-12 sm:w-12 ${iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex rounded-full border border-slate-200/90 bg-[#F4F8FD] px-2.5 py-1 text-[10px] font-bold text-[#334663] sm:text-[10.5px] dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      {badge}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-sans text-sm font-extrabold text-[#082557] transition group-hover:text-[#0B5FA5] sm:mt-4 sm:text-base dark:text-white dark:group-hover:text-[#F7D44C]">
                    {s.nameId}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52627A] sm:mt-1.5 sm:line-clamp-none dark:text-slate-300">
                    {s.examplesText}
                  </p>
                  {s.dominantNeeds && (
                    <p className="mt-2.5 line-clamp-2 rounded-xl bg-[#F7F9FC] px-3 py-2 text-[11px] leading-relaxed text-[#475569] sm:mt-3 dark:bg-white/[0.04] dark:text-slate-300">
                      <span className="font-bold text-[#082557] dark:text-white">Fokus utama:</span>{" "}
                      {s.dominantNeeds}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-[#0B5FA5] sm:mt-5 sm:pt-3.5 dark:border-white/10 dark:text-[#F7D44C]">
                  <span>{cta}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}

          {showCustomBentoCard && (
            <div className="relative flex h-full w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#0B5FA5]/30 bg-gradient-to-br from-[#082557] via-[#0B3D7A] to-[#0B5FA5] p-5 text-white shadow-[0_14px_30px_-16px_rgba(8,37,87,0.45)] sm:col-span-2 sm:w-auto sm:max-w-none sm:p-6 lg:col-span-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F7D44C]/15 blur-2xl"
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#F7D44C] backdrop-blur-xs">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10.5px] font-bold text-[#F7D44C]">
                    Proposal &lt; 24 Jam
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-base font-extrabold text-white">
                  LJK Lain &amp; Kurikulum Kustom
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-200/90">
                  Bank Syariah, BPR/BPRS, Multifinance, Fintech, hingga program lintas divisi yang dirancang khusus sesuai TNA &amp; target RBB Anda.
                </p>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#F7D44C] px-4 text-xs font-extrabold text-[#082557] transition hover:bg-white"
                >
                  Ajukan TNA / RFQ
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/hrd-planner"
                  className="inline-flex min-h-[38px] items-center rounded-full border border-white/30 bg-white/10 px-3.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  HRD Planner
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    ),
    ACADEMY_CAROUSEL: (
      <section className="bg-white py-10 sm:py-16 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* BOOST Our Services style left intro column */}
            <div className="lg:col-span-4">
              <div className="seraya-heading-bar">
                <h2 className={heading}>Academy Spesialis</h2>
                <p className={description}>
                  Kurikulum terstruktur lintas fungsi perbankan — dari level Basic, Intermediate, Advanced hingga Executive.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 sm:mt-6 sm:justify-start">
                <Link href="/program" className="seraya-pill-primary h-10 px-5 text-xs sm:h-11 sm:px-6">
                  Lihat {home.stats.programs} Program
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="font-mono text-[10.5px] font-bold text-[#0B5FA5] sm:hidden dark:text-[#F7D44C]">
                  Geser →
                </span>
              </div>
            </div>

            {/* Right 2x3 Academy Pill-Style Cards (Horizontal snap on HP, 2-col grid on tablet/desktop) */}
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-8">
              {featuredAcademies.map((ac) => (
                <Link
                  key={ac.code}
                  href={`/academy/${ac.slug}`}
                  className="group flex w-[76vw] max-w-[285px] shrink-0 snap-start items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/40 hover:bg-white hover:shadow-md sm:w-auto sm:max-w-none sm:gap-4 sm:p-4 dark:border-white/10 dark:bg-[#102038]"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold text-white shadow-xs sm:h-12 sm:w-12"
                    style={{ backgroundColor: ac.colorHex }}
                  >
                    {ac.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-sans text-xs font-extrabold text-[#082557] transition group-hover:text-[#0B5FA5] sm:text-sm dark:text-white">
                      {ac.nameId}
                    </h3>
                    <p className="mt-1 inline-flex items-center rounded-full bg-[#E8F2FC] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0B5FA5] sm:text-[11px] dark:bg-white/10 dark:text-[#93C5FD]">
                      {ac._count.programs} program tersedia
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#0B5FA5]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),
    FLAGSHIP_CAROUSEL: (
      <section className={section}>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="seraya-heading-bar">
            <h2 className={heading}>Program Unggulan 2027</h2>
            <p className={description}>
              Program flagship berdampak tinggi dengan pilihan paket In-House, pendampingan implementasi, hingga rollout lintas cabang.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] font-bold text-[#0B5FA5] sm:hidden dark:text-[#F7D44C]">
              Geser program →
            </span>
            <Link href="/flagship" className="seraya-pill-outline h-9 shrink-0 px-4 text-xs sm:h-10 sm:px-5">
              Semua {home.stats.flagships} Flagship
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal snap-scroll deck on HP, 2-3 column visual grid on Tablet/Desktop */}
        <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {featuredFlagships.map((flg, idx) => (
            <article
              key={flg.code}
              className="group flex w-[82vw] max-w-[318px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_-12px_rgba(8,37,87,0.14)] transition duration-200 hover:-translate-y-1 hover:border-[#0B5FA5]/35 hover:shadow-[0_18px_34px_-16px_rgba(11,95,165,0.22)] sm:w-auto sm:max-w-none dark:border-white/10 dark:bg-[#102038]"
            >
              {/* Inset Rounded Photo Thumbnail (BOOST card signature) */}
              <div className="p-3 pb-0">
                <Link href={`/flagship/${flg.slug}#penawaran`} className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={flagshipImages[idx % flagshipImages.length]}
                    alt={flg.titleId}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>

              <div className="flex flex-1 flex-col p-4 pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FC] px-2.5 py-1 text-[10.5px] font-bold text-[#0B5FA5] sm:px-3 sm:text-[11px] dark:bg-white/10 dark:text-[#93C5FD]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0B5FA5] dark:bg-[#F7D44C]" />
                    Flagship · {flg.code}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#0B5FA5] sm:text-xs dark:text-[#F7D44C]">
                    Opsi A/B/C
                  </span>
                </div>

                <h3 className="mt-2.5 line-clamp-2 font-sans text-[15px] font-extrabold leading-snug text-[#082557] transition group-hover:text-[#0B5FA5] sm:mt-3 sm:text-[15.5px] dark:text-white">
                  <Link href={`/flagship/${flg.slug}#penawaran`}>{flg.titleId}</Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                  {flg.taglineId}
                </p>

                {/* BOOST 2x2 Micro-Metadata Grid */}
                <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-[#52627A] sm:mt-4 sm:pt-3 dark:border-white/10 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
                    <span className="truncate">{flg.durationLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
                    <span className="truncate">In-House / Online</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
                    <span className="truncate">Bahasa ID / EN</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Award className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
                    <span className="truncate">4-Stage Journey</span>
                  </span>
                </div>

                <Link
                  href={`/flagship/${flg.slug}#penawaran`}
                  className="seraya-pill-primary mt-3.5 h-10 w-full text-xs sm:mt-4"
                >
                  Lihat Detail &amp; Pesan
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 text-center sm:mt-8">
          <Link href="/flagship" className="seraya-pill-outline h-10 w-full px-6 text-xs sm:h-11 sm:w-auto sm:px-7">
            Lihat Semua {home.stats.flagships} Program Flagship
          </Link>
        </div>
      </section>
    ),
    HOT_TOPICS: (
      <section className="bg-white py-10 sm:py-16 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div className="seraya-heading-bar">
              <h2 className={heading}>Prioritas Regulasi &amp; Bisnis</h2>
              <p className={description}>
                Agenda kepatuhan OJK, Bank Indonesia, dan transformasi industri jasa keuangan 2027.
              </p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold text-[#0B5FA5] sm:hidden dark:text-[#F7D44C]">
                Geser topik →
              </span>
              <Link href="/insight" className="seraya-pill-outline h-9 shrink-0 px-4 text-xs sm:h-10 sm:px-5">
                Banking Insights
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
            {home.hotTopics.slice(0, 3).map((topic, idx) => (
              <Link
                key={topic.slug}
                href={`/topik/${topic.slug}`}
                className={`${card} flex w-[80vw] max-w-[300px] shrink-0 snap-center flex-col justify-between sm:w-auto sm:max-w-none`}
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#FEF6DC] px-3 py-1 text-[10.5px] font-extrabold text-[#9A6E05]">
                    Hot Topic 0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-sm font-extrabold leading-snug text-[#082557] transition group-hover:text-[#0B5FA5] sm:text-base dark:text-white">
                    {topic.titleId}
                  </h3>
                  <p className={description}>Pelajari latar regulasi dan daftar program terkait.</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5FA5] dark:text-[#F7D44C]">
                  Pelajari topik
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ),
    PARTNERSHIP_LADDER: (
      <section className={section}>
        <div className="overflow-hidden rounded-3xl border border-[#0B5FA5]/15 bg-gradient-to-br from-[#EDF5FD] via-white to-[#FEF9E7] p-5 shadow-sm sm:p-10 dark:border-white/10 dark:from-[#0E1E36] dark:via-[#102038] dark:to-[#0E1E36]">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="order-2 lg:order-1 lg:col-span-8">
              <div className="seraya-heading-bar">
                <h2 className={heading}>Annual Learning Partnership</h2>
                <p className={description}>
                  Rencanakan pelatihan 12 bulan lintas divisi dalam satu kontrak tahunan yang lebih hemat, fleksibel, dan terukur.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link href="/harga#kemitraan" className="seraya-pill-primary h-11 w-full px-6 text-xs sm:w-auto">
                  Pelajari Skema Kemitraan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/hrd-planner" className="seraya-pill-outline h-11 w-full px-6 text-xs sm:w-auto">
                  Simulasi di HRD Planner
                </Link>
              </div>
            </div>
            <div className="order-1 rounded-2xl bg-[#0B5FA5] p-5 text-white shadow-lg shadow-[#0B5FA5]/25 sm:p-6 lg:order-2 lg:col-span-4">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#F7D44C] sm:text-[11px]">
                Efisiensi Kemitraan Tahunan
              </p>
              <p className="mt-1.5 font-sans text-3xl font-extrabold tabular-nums sm:mt-2 sm:text-4xl">6–21%</p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:mt-2">
                Untuk rencana 12 hingga 60+ kelas per tahun dengan satu kontrak induk dan laporan evaluasi Kirkpatrick terpusat.
              </p>
            </div>
          </div>
        </div>
      </section>
    ),
    VERIFIED_PROOF: (
      <section className="bg-white py-10 sm:py-16 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div className="seraya-heading-bar">
              <h2 className={heading}>Mengapa Seraya Institute?</h2>
              <p className={description}>
                Standar mutu kurikulum, praktisi perbankan terkurasi, dan tata kelola yang transparan.
              </p>
            </div>
            <Link href="/trust-center" className="seraya-pill-outline h-9 w-fit shrink-0 px-4 text-xs sm:h-10 sm:px-5">
              Trust Center &amp; Standar Mutu
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-4 lg:grid-cols-4">
            {[
              { title: "Praktisi Perbankan", desc: "Fasilitator praktisi berpengalaman di industri bank & LJK." },
              { title: "Sesuai Kebutuhan", desc: "Materi selaras target RBB & temuan audit institusi Anda." },
              { title: "Studi Kasus Nyata", desc: "Simulasi kertas kerja, template & rencana aksi langsung pakai." },
              { title: "Laporan Lengkap", desc: "Pre/post-test Kirkpatrick & dokumen pertanggungjawaban HRD." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-3.5 sm:p-5 dark:border-white/10 dark:bg-[#102038]">
                <CheckCircle2 className="h-5 w-5 text-[#0B5FA5] sm:h-6 sm:w-6 dark:text-[#F7D44C]" />
                <h3 className="mt-2.5 font-sans text-xs font-extrabold text-[#082557] sm:mt-3 sm:text-sm dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[#52627A] sm:mt-1.5 sm:text-xs dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          <VerifiedProofSection proofs={home.verifiedProofs.slice(0, 3).flatMap(({ id, type, title, contentJson }) => {
            if (type === "TESTIMONIAL" || type === "CLIENT_LOGO") return [];
            const proof = proofSchema.safeParse(contentJson);
            if (!proof.success) return [];
            return [{ id, type, title, contentJson: { category: proof.data.category ?? "", summary: proof.data.summary ?? "" } }];
          })} />
        </div>
      </section>
    ),
    FINAL_CTA: (
      <>
        <section className={section}>
          <div className="seraya-heading-bar">
            <h2 className={heading}>Alat Bantu HRD &amp; L&amp;D</h2>
            <p className={description}>
              Rancang pemetaan pelatihan, kalkulasi anggaran, dan kesiapan regulasi secara cepat.
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-4">
            {hrdTools.map(({ href, title, desc, icon: Icon }) => (
              <Link key={href} href={href} className={`${card} flex items-center gap-3.5 sm:block`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] transition group-hover:bg-[#0B5FA5] group-hover:text-white sm:h-11 sm:w-11 dark:bg-white/10 dark:text-[#F7D44C]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 sm:mt-4">
                  <h3 className="font-sans text-sm font-extrabold text-[#082557] transition group-hover:text-[#0B5FA5] sm:text-base dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#52627A] sm:mt-2 sm:line-clamp-none sm:text-sm dark:text-slate-300">
                    {desc}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 sm:hidden" />
              </Link>
            ))}
          </div>
        </section>

        {/* BOOST-style FAQ Accordion */}
        <section className="bg-white py-10 sm:py-16 dark:bg-[#0A1628]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="seraya-heading-bar">
              <h2 className={heading}>Pertanyaan Umum</h2>
              <p className={description}>
                Jawaban singkat seputar pelaksanaan in-house, pengajuan proposal, dan tata kelola privasi.
              </p>
            </div>
            <div className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
              {homeFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3.5 transition open:border-[#0B5FA5]/35 open:bg-white open:shadow-sm sm:px-5 sm:py-4 dark:border-white/10 dark:bg-[#102038]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-sans text-xs font-bold leading-snug text-[#082557] sm:gap-4 sm:text-sm [&::-webkit-details-marker]:hidden dark:text-white">
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B5FA5] text-white transition group-open:rotate-45">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-[#52627A] sm:text-sm dark:border-white/10 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Consultation CTA Banner with Clear 3-Step Execution Flow */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#082557] via-[#0B5FA5] to-[#084B84] text-white">
          <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#F7D44C] sm:text-[11px]">
                  Konsultasi &amp; Proposal &lt; 24 Jam Kerja
                </span>
                <h2 className="mt-3 font-sans text-2xl font-extrabold leading-tight sm:text-4xl">
                  Siap Mulai Program Pelatihan untuk Tim Anda?
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-white/90 sm:mt-3 sm:text-base">
                  Sampaikan topik, jumlah peserta, dan target waktu Anda — tim kami kirimkan draft silabus &amp; estimasi biaya kurang dari 24 jam kerja.
                </p>

                {/* Crystal-clear 3-step process so visitors know exactly what happens after clicking CTA */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-5 sm:grid-cols-3 sm:gap-3">
                  {[
                    { step: "01", label: "Kirim kebutuhan / Chat WA" },
                    { step: "02", label: "Terima silabus & biaya < 24 jam" },
                    { step: "03", label: "Pelaksanaan In-House / Online" },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-xs"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7D44C] font-mono text-[10.5px] font-extrabold text-[#082557]">
                        {item.step}
                      </span>
                      <span className="leading-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F7D44C] px-6 text-sm font-extrabold text-[#082557] shadow-md transition active:scale-[0.98] hover:bg-white sm:w-auto"
                >
                  Dapatkan Proposal Pelatihan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-white/75 bg-[#0F766E] px-6 text-sm font-extrabold text-white shadow-md transition active:scale-[0.98] hover:bg-[#0B5D57] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat WhatsApp Sekarang
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    ),
  };

  const phoneDisplay = settings.contact.consultationPhoneDisplay || "0878 8333 6017";

  return (
    <>
      <JsonLd data={[academiesJsonLd, faqJsonLd]} nonce={nonce} />

      {/* Tampilan Khusus Mobile HP (< 768px) */}
      <div className="md:hidden">
        <MobileHomeExperience
          slides={heroSlides}
          stats={home.stats}
          academies={featuredAcademies.map((ac) => ({
            code: ac.code,
            slug: ac.slug,
            nameId: ac.nameId,
            colorHex: ac.colorHex,
            programCount: ac._count.programs,
          }))}
          flagships={featuredFlagships.map((flg, idx) => ({
            code: flg.code,
            slug: flg.slug,
            titleId: flg.titleId,
            taglineId: flg.taglineId,
            durationLabel: flg.durationLabel,
            imageUrl: flagshipImages[idx % flagshipImages.length],
          }))}
          segments={visibleSegments.map((s) => ({
            slug: s.slug,
            nameId: s.nameId,
            examplesText: s.examplesText,
          }))}
          faqs={homeFaqs}
          phoneDisplay={phoneDisplay}
          waUrl={waUrl}
        />
      </div>

      {/* Tampilan Tablet / iPad & Desktop (>= 768px) */}
      <div className="hidden md:block">
        {order.map(({ id, blockType }) => (
          <Fragment key={id}>
            {blocks[blockType as keyof typeof blocks]}
          </Fragment>
        ))}
      </div>
    </>
  );
}
