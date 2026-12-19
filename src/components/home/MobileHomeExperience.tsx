"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Download,
  FileText,
  Layers,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { HomeHeroSlideItem } from "./HomeHeroCarousel";

export interface MobileAcademyItem {
  code: string;
  slug: string;
  nameId: string;
  colorHex: string;
  programCount: number;
}

export interface MobileFlagshipItem {
  code: string;
  slug: string;
  titleId: string;
  taglineId: string;
  durationLabel: string;
  imageUrl: string;
}

export interface MobileSegmentItem {
  slug: string;
  nameId: string;
  examplesText: string;
}

export interface MobileFaqItem {
  question: string;
  answer: string;
}

export interface MobileHomeExperienceProps {
  slides: HomeHeroSlideItem[];
  stats: {
    academies: number;
    programs: number;
    flagships: number;
    pathways: number;
  };
  academies: MobileAcademyItem[];
  flagships: MobileFlagshipItem[];
  segments: MobileSegmentItem[];
  faqs: MobileFaqItem[];
  phoneDisplay: string;
  waUrl: string;
}

const DEFAULT_SLIDE_IMAGES = [
  "/brand/executive-boardroom.jpg",
  "/brand/digital-banking-ai.jpg",
  "/brand/cat-cyber-digital.jpg",
  "/brand/theme-regulation-law.jpg",
  "/brand/cat-credit-audit.jpg",
  "/brand/hero-banking-team.jpg",
];

const DEFAULT_SLIDE_ACCENTS = [
  "#0B5FA5",
  "#6D28D9",
  "#0F766E",
  "#D4A039",
  "#1D4ED8",
  "#0369A1",
];

function resolveSlideImage(mediaUrl: string | null, index: number): string {
  if (mediaUrl && /^\/brand\/[\w/-]+\.(png|webp|jpe?g)$/i.test(mediaUrl.trim())) {
    return mediaUrl.trim();
  }
  return DEFAULT_SLIDE_IMAGES[index % DEFAULT_SLIDE_IMAGES.length];
}

function resolveSlideAccent(accentHex: string | null, index: number): string {
  if (accentHex && /^#[0-9a-f]{6}$/i.test(accentHex.trim())) {
    return accentHex.trim();
  }
  return DEFAULT_SLIDE_ACCENTS[index % DEFAULT_SLIDE_ACCENTS.length];
}

function formatNum(idx: number): string {
  return String(idx + 1).padStart(2, "0");
}

export function MobileHomeExperience({
  slides,
  stats,
  academies,
  flagships,
  segments,
  faqs,
  phoneDisplay,
  waUrl,
}: MobileHomeExperienceProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [exploreTab, setExploreTab] = useState<"flagship" | "academy" | "segmen">("flagship");
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);

  const totalSlides = slides.length;

  const scrollToSlide = useCallback(
    (index: number) => {
      if (totalSlides === 0) return;
      const clamped = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveSlide(clamped);
      const container = carouselRef.current;
      const card = slideRefs.current[clamped];
      if (container && card) {
        container.scrollTo({
          left: Math.max(0, card.offsetLeft - 16),
          behavior: "smooth",
        });
      }
    },
    [totalSlides]
  );

  const handleCarouselScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container || totalSlides <= 1) return;
    const scrollCenter = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDist = Number.POSITIVE_INFINITY;
    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const center = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(center - scrollCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  }, [totalSlides]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/program?q=${encodeURIComponent(q)}` : "/program");
  };

  const quickMenu = [
    { href: "/program", label: "Program", icon: BookOpen },
    { href: "/flagship", label: "Flagship", icon: Award },
    { href: "/kalender", label: "Kalender", icon: CalendarDays },
    { href: "/harga", label: "Biaya", icon: Layers },
    { href: "/hrd-planner", label: "HRD Plan", icon: Compass },
    { href: "/regulasi", label: "Regulasi", icon: ShieldCheck },
    { href: "/dokumen", label: "Katalog", icon: Download },
    { href: "/kontak", label: "Kontak", icon: Phone },
  ];

  return (
    <div className="bg-[#F4F6F9] pb-8 dark:bg-[#07101D]">
      {/* ================================================================= */}
      {/* 1. CLEAN BIG 4 MOBILE HERO + SEARCH + INTEGRATED METRIC BAR       */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#071426] px-4 pb-5 pt-6 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 bg-[#D4A039]" aria-hidden="true" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C16C]">
              Seraya Institute · Banking L&amp;D
            </span>
          </div>

          <h2 className="mt-3 font-sans text-[23px] font-bold leading-[1.2] tracking-tight text-white">
            Pelatihan Perbankan &amp; LJK{" "}
            <span className="text-[#E5C16C]">Berbasis Regulasi OJK &amp; BI.</span>
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            In-House, Online &amp; Sertifikasi untuk institusi keuangan. Dapatkan draft silabus dan estimasi biaya kurang dari 24 jam kerja.
          </p>

          {/* Integrated Search Input */}
          <form onSubmit={handleSearch} className="mt-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari program pelatihan"
                placeholder="Cari RBB, AI, Kredit, Cyber, GRC..."
                className="h-11 w-full rounded-lg bg-white pl-9 pr-3 text-xs font-medium text-[#071426] placeholder:text-slate-400 focus:outline-2 focus:outline-[#D4A039]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[#D4A039] px-4 text-xs font-extrabold text-[#071426] transition active:scale-95"
            >
              Cari
            </button>
          </form>

          {/* Balanced Primary Conversion CTAs */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/tna?tab=rfq"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-xs font-bold text-[#071426] transition active:scale-[0.98]"
            >
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5]" />
              <span>Ajukan Proposal</span>
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 text-xs font-bold text-white transition active:scale-[0.98]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Chat WhatsApp</span>
            </a>
          </div>

          {/* Integrated 4-Column Executive Portfolio Strip */}
          <div className="mt-5 grid grid-cols-4 divide-x divide-white/10 border-t border-white/10 pt-4 text-center">
            <div>
              <p className="font-sans text-base font-bold tabular-nums text-white">{stats.programs}+</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Program</p>
            </div>
            <div>
              <p className="font-sans text-base font-bold tabular-nums text-white">{stats.academies}</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Academy</p>
            </div>
            <div>
              <p className="font-sans text-base font-bold tabular-nums text-white">{stats.flagships}</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Flagship</p>
            </div>
            <div>
              <p className="font-sans text-base font-bold text-[#E5C16C]">&lt;24j</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Proposal</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. CLEAN SWIPEABLE FEATURED TRAINING CAROUSEL (ADMIN-MANAGED)     */}
      {/* Full-width legible cards with clean right-edge next-card peek     */}
      {/* ================================================================= */}
      {totalSlides > 0 && (
        <section
          aria-roledescription="carousel"
          aria-label="Program Training Unggulan 2027"
          className="mt-5"
        >
          <div className="mb-3 flex items-end justify-between px-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#E5C16C]">
                Program Unggulan 2027
              </p>
              <h2 className="mt-0.5 font-sans text-base font-bold tracking-tight text-[#071426] dark:text-white">
                Pilihan Utama Institusi
              </h2>
            </div>

            {totalSlides > 1 && (
              <div className="flex items-center gap-1.5">
                <span className="mr-1 font-mono text-[11px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
                  {formatNum(activeSlide)}/{formatNum(totalSlides - 1)}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlide - 1)}
                  aria-label="Slide sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#071426] active:scale-95 dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlide + 1)}
                  aria-label="Slide berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#071426] active:scale-95 dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Native Snap Swipe Track */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2"
          >
            {slides.map((slide, idx) => {
              const bgImage = resolveSlideImage(slide.mediaUrl, idx);
              const accent = resolveSlideAccent(slide.accentHex, idx);
              const primaryHref = slide.ctaPrimaryJson?.href || "/program";
              const primaryLabel = (slide.ctaPrimaryJson?.labelId || "Lihat Detail & Pesan").replace(
                /\b306\b/g,
                String(stats.programs)
              );

              return (
                <article
                  key={slide.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${idx + 1} dari ${totalSlides}: ${slide.titleId}`}
                  className="flex w-[84vw] max-w-[336px] shrink-0 snap-center flex-col overflow-hidden rounded-xl border border-slate-200/95 bg-white shadow-xs dark:border-white/10 dark:bg-[#0E1C33]"
                >
                  {/* Full-bleed 16:9 Cover */}
                  <Link href={primaryHref} className="relative block h-[156px] w-full overflow-hidden bg-[#071426]">
                    <Image
                      src={bgImage}
                      alt={slide.titleId}
                      fill
                      priority={idx === 0}
                      sizes="84vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/20 to-transparent" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{ backgroundColor: accent }}
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3.5 pb-2.5">
                      <span className="truncate font-mono text-[10px] font-bold uppercase tracking-wider text-[#E5C16C]">
                        {slide.badgeId || "Program Unggulan 2027"}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-bold text-white/75">
                        {formatNum(idx)}
                      </span>
                    </div>
                  </Link>

                  {/* Clean Card Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 font-sans text-[15px] font-bold leading-snug tracking-tight text-[#071426] dark:text-white">
                      <Link href={primaryHref}>{slide.titleId}</Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {slide.subtitleId.replace(/\b306\b/g, String(stats.programs))}
                    </p>
                    <Link
                      href={primaryHref}
                      className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#071426] px-4 text-xs font-bold text-white transition active:scale-[0.98] dark:bg-[#D4A039] dark:text-[#071426]"
                    >
                      <span className="truncate">{primaryLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimalist Progress Dots */}
          {totalSlides > 1 && (
            <div className="mt-2 flex items-center justify-center gap-1.5 px-4">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={idx === activeSlide ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeSlide
                      ? "w-6 bg-[#071426] dark:bg-[#D4A039]"
                      : "w-1.5 bg-slate-300 dark:bg-white/25"
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* 3. UNIFORM 4×2 QUICK MENU (CLEAN, ZERO FLOATING BADGE CLUTTER)    */}
      {/* ================================================================= */}
      <section aria-label="Pintasan layanan" className="mt-5 px-4">
        <div className="rounded-xl border border-slate-200/95 bg-white p-3.5 dark:border-white/10 dark:bg-[#0E1C33]">
          <div className="grid grid-cols-4 gap-x-2 gap-y-3">
            {quickMenu.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center gap-1.5 rounded-lg py-1 text-center transition active:scale-95"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F6F9] text-[#071426] dark:bg-white/[0.07] dark:text-[#E5C16C]">
                  <Icon className="h-[18px] w-[18px] stroke-[1.75]" />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-slate-700 dark:text-slate-200">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. BIG 4 UNDERLINE-TABBED DISCOVERY MODULE                        */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="overflow-hidden rounded-xl border border-slate-200/95 bg-white dark:border-white/10 dark:bg-[#0E1C33]">
          <div className="px-4 pt-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#E5C16C]">
              Eksplorasi Katalog
            </p>
            <h2 className="mt-0.5 font-sans text-base font-bold tracking-tight text-[#071426] dark:text-white">
              Temukan Sesuai Kebutuhan
            </h2>
          </div>

          {/* Crisp Underline Tabs */}
          <div className="mt-3 grid grid-cols-3 border-b border-slate-200 dark:border-white/10">
            {[
              { id: "flagship" as const, label: "Flagship" },
              { id: "academy" as const, label: "Academy" },
              { id: "segmen" as const, label: "Institusi" },
            ].map((tab) => {
              const active = exploreTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setExploreTab(tab.id)}
                  className={`border-b-2 py-2.5 text-xs font-bold transition ${
                    active
                      ? "border-[#071426] text-[#071426] dark:border-[#D4A039] dark:text-white"
                      : "border-transparent text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: FLAGSHIP */}
          {exploreTab === "flagship" && (
            <div>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {flagships.slice(0, 4).map((flg) => (
                  <Link
                    key={flg.code}
                    href={`/flagship/${flg.slug}#penawaran`}
                    className="flex items-center gap-3 px-4 py-3 transition active:bg-slate-50 dark:active:bg-white/[0.03]"
                  >
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-slate-200">
                      <Image src={flg.imageUrl} alt={flg.titleId} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#0B5FA5] dark:text-[#E5C16C]">
                          {flg.code}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10.5px] text-slate-500 dark:text-slate-400">
                          <Clock className="h-3 w-3" />
                          {flg.durationLabel}
                        </span>
                      </div>
                      <h3 className="mt-0.5 line-clamp-1 font-sans text-xs font-bold text-[#071426] dark:text-white">
                        {flg.titleId}
                      </h3>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
              <div className="border-t border-slate-100 p-3 dark:border-white/10">
                <Link
                  href="/flagship"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#071426] transition active:bg-slate-50 dark:border-white/15 dark:bg-transparent dark:text-white"
                >
                  Lihat Semua {stats.flagships} Flagship
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* TAB 2: ACADEMY */}
          {exploreTab === "academy" && (
            <div>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {academies.map((ac) => (
                  <Link
                    key={ac.code}
                    href={`/academy/${ac.slug}`}
                    className="flex items-center gap-3 px-4 py-3 transition active:bg-slate-50 dark:active:bg-white/[0.03]"
                  >
                    <span
                      className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: ac.colorHex }}
                    >
                      {ac.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-sans text-xs font-bold text-[#071426] dark:text-white">
                        {ac.nameId}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {ac.programCount} program tersedia
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
              <div className="border-t border-slate-100 p-3 dark:border-white/10">
                <Link
                  href="/program"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#071426] text-xs font-bold text-white dark:bg-[#D4A039] dark:text-[#071426]"
                >
                  Jelajahi {stats.programs}+ Program
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* TAB 3: INSTITUSI */}
          {exploreTab === "segmen" && (
            <div>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {segments.map((seg) => (
                  <Link
                    key={seg.slug}
                    href={`/solusi/${seg.slug}`}
                    className="flex items-center gap-3 px-4 py-3 transition active:bg-slate-50 dark:active:bg-white/[0.03]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F4F6F9] text-[#071426] dark:bg-white/10 dark:text-[#E5C16C]">
                      <Building2 className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-sans text-xs font-bold text-[#071426] dark:text-white">
                        {seg.nameId}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {seg.examplesText}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
              <div className="border-t border-slate-100 p-3 dark:border-white/10">
                <Link
                  href="/solusi-hrd-bank"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#071426] dark:border-white/15 dark:bg-transparent dark:text-white"
                >
                  Solusi HRD &amp; CorpU Bank
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. CLEAN 3-STEP METHODOLOGY + ANNUAL PARTNERSHIP STRIP            */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="overflow-hidden rounded-xl border border-slate-200/95 bg-white dark:border-white/10 dark:bg-[#0E1C33]">
          <div className="p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#E5C16C]">
              Alur Pemesanan
            </p>
            <h2 className="mt-0.5 font-sans text-base font-bold tracking-tight text-[#071426] dark:text-white">
              3 Langkah Mulai Training
            </h2>

            <ol className="mt-3.5 divide-y divide-slate-100 dark:divide-white/10">
              {[
                {
                  step: "01",
                  title: "Pilih Program atau Konsultasi",
                  desc: "Tentukan topik, jumlah peserta & jadwal yang diinginkan.",
                },
                {
                  step: "02",
                  title: "Terima Silabus & Estimasi < 24 Jam",
                  desc: "Silabus 25 elemen, profil trainer praktisi & opsi investasi.",
                },
                {
                  step: "03",
                  title: "Pelaksanaan & Laporan Evaluasi",
                  desc: "Sesi In-House / Online lengkap dengan laporan Kirkpatrick.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                  <span className="mt-0.5 font-mono text-xs font-bold text-[#D4A039]">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#071426] dark:text-white">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Link
            href="/harga#kemitraan"
            className="flex items-center justify-between gap-3 border-t border-slate-200 bg-[#071426] px-4 py-3.5 text-white dark:border-white/10"
          >
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#E5C16C]">
                Annual Learning Partnership
              </p>
              <p className="mt-0.5 text-xs font-bold text-white">
                Efisiensi 6–21% untuk 12–60+ kelas / tahun
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#D4A039] text-[#071426]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. EXECUTIVE ADVISORY CTA CARD                                    */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#071426] text-white shadow-sm">
          <div className="h-[3px] w-full bg-[#D4A039]" />
          <div className="p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C16C]">
              Advisory Desk · Respon &lt; 15 Menit
            </p>
            <h2 className="mt-1.5 font-sans text-lg font-bold leading-snug text-white">
              Siap Jadwalkan Training Tim Anda?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Hubungi konsultan Seraya Institute langsung untuk rekomendasi program dan penawaran resmi.
            </p>

            <div className="mt-4 space-y-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-xs font-bold text-white transition active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Chat WhatsApp ({phoneDisplay})</span>
              </a>
              <Link
                href="/tna?tab=rfq"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A039] px-4 text-xs font-extrabold text-[#071426] transition active:scale-[0.98]"
              >
                <span>Minta Proposal &amp; Estimasi Resmi</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <a
                href={`tel:${phoneDisplay.replace(/[^\d+]/g, "")}`}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 text-xs font-semibold text-white/90 transition active:scale-[0.98]"
              >
                <Phone className="h-3.5 w-3.5 text-[#E5C16C]" />
                <span>Telepon Langsung: {phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. CLEAN HAIRLINE FAQ ACCORDION                                   */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="rounded-xl border border-slate-200/95 bg-white px-4 py-4 dark:border-white/10 dark:bg-[#0E1C33]">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#E5C16C]">
            FAQ
          </p>
          <h2 className="mt-0.5 font-sans text-base font-bold tracking-tight text-[#071426] dark:text-white">
            Pertanyaan Umum
          </h2>

          <div className="mt-3 divide-y divide-slate-200/80 dark:divide-white/10">
            {faqs.slice(0, 4).map((faq) => (
              <details key={faq.question} className="group py-3 first:pt-1 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold leading-snug text-[#071426] [&::-webkit-details-marker]:hidden dark:text-white">
                  <span>{faq.question}</span>
                  <Plus className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-45 group-open:text-[#071426] dark:group-open:text-[#E5C16C]" />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
