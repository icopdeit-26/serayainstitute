"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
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
  Sparkles,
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
  "#D97706",
  "#1D4ED8",
  "#0369A1",
];

const QUICK_TOPICS = ["POJK 17/2026", "AI Banking", "Cyber", "Kredit", "APU-PPT"];
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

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
  const prefersReduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [exploreTab, setExploreTab] = useState<"flagship" | "academy" | "segmen">("flagship");
  const [activeIndex, setActiveIndex] = useState(0);
  const [instantWrapIndex, setInstantWrapIndex] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const total = slides.length;
  const hasMultiple = total > 1;

  const goTo = useCallback(
    (target: number) => {
      if (!hasMultiple) return;
      const next = ((target % total) + total) % total;
      if (next === activeIndex) return;
      if (total >= 3) {
        const step = ((next - activeIndex) + total) % total;
        if (step === 1) {
          setInstantWrapIndex((activeIndex - 1 + total) % total);
        } else if (step === total - 1) {
          setInstantWrapIndex((activeIndex + total - 2) % total);
        } else {
          setInstantWrapIndex(null);
        }
      } else {
        setInstantWrapIndex(null);
      }
      setActiveIndex(next);
    },
    [activeIndex, hasMultiple, total]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (instantWrapIndex === null) return;
    const raf = requestAnimationFrame(() => setInstantWrapIndex(null));
    return () => cancelAnimationFrame(raf);
  }, [instantWrapIndex, activeIndex]);

  useEffect(() => {
    if (!hasMultiple || prefersReduced) return;
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext, hasMultiple, prefersReduced]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || !hasMultiple) return;
    const t = e.changedTouches[0];
    if (!t) {
      touchStart.current = null;
      return;
    }
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/program?q=${encodeURIComponent(q)}` : "/program");
  };

  const realRightCount = total >= 3 ? total - 2 : Math.max(0, total - 1);
  const decorativeLeaves = Math.max(0, 4 - realRightCount);

  const appShortcuts = [
    { href: "/program", label: "Program", badge: `${stats.programs}+`, icon: BookOpen, color: "bg-[#E8F2FC] text-[#0B5FA5]" },
    { href: "/flagship", label: "Flagship", badge: `${stats.flagships}`, icon: Award, color: "bg-[#FEF6DC] text-[#9A6E05]" },
    { href: "/kalender", label: "Kalender", badge: "2027", icon: CalendarDays, color: "bg-[#E6F6F4] text-[#0F766E]" },
    { href: "/harga", label: "Biaya", badge: "Hemat", icon: Layers, color: "bg-[#F3EEFE] text-[#6D28D9]" },
    { href: "/hrd-planner", label: "HRD Plan", icon: Compass, color: "bg-[#E8F2FC] text-[#082557]" },
    { href: "/regulasi", label: "Regulasi", icon: ShieldCheck, color: "bg-[#E6F6F4] text-[#0F766E]" },
    { href: "/dokumen", label: "Katalog", icon: Download, color: "bg-[#FEF6DC] text-[#9A6E05]" },
    { href: "/kontak", label: "Kontak", icon: Phone, color: "bg-[#F1F5F9] text-[#082557]" },
  ];

  return (
    <div className="bg-[#F4F7FB] pb-8 dark:bg-[#07101D]">
      {/* ================================================================= */}
      {/* 1. MOBILE APP HERO HEADER + SEARCH + INSTANT CTAs                 */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden rounded-b-[28px] bg-gradient-to-br from-[#061838] via-[#0B3B78] to-[#082557] px-4 pb-6 pt-5 text-white shadow-[0_14px_34px_-14px_rgba(8,37,87,0.45)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#F7D44C]/18 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-bold text-[#F7D44C]">
              <Sparkles className="h-3 w-3 shrink-0" />
              Mitra Training Perbankan &amp; LJK
            </span>
            <span className="rounded-full bg-[#0F766E] px-2.5 py-1 text-[10px] font-extrabold text-white">
              SLA &lt; 24 Jam
            </span>
          </div>

          <h2 className="mt-3.5 font-sans text-[24px] font-extrabold leading-[1.18] tracking-tight text-white">
            Tingkatkan Kompetensi Tim Bank Anda.{" "}
            <span className="text-[#F7D44C]">Siap Patuh &amp; Berdampak.</span>
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-white/85">
            {stats.programs}+ program In-House, Online &amp; Sertifikasi berbasis regulasi OJK &amp; BI. Kirim kebutuhan Anda, terima silabus &amp; estimasi biaya &lt; 24 jam.
          </p>

          {/* Instant Search Bar */}
          <form onSubmit={handleSearch} className="mt-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari program pelatihan"
                placeholder="Cari RBB, AI, Kredit, Cyber, GRC..."
                className="h-11 w-full rounded-xl bg-white pl-10 pr-3 text-xs font-medium text-[#082557] placeholder:text-slate-400 shadow-sm focus:outline-2 focus:outline-[#F7D44C]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#F7D44C] px-4 text-xs font-extrabold text-[#082557] shadow-sm transition active:scale-95"
            >
              Cari
            </button>
          </form>

          {/* Quick Topic Chips */}
          <div className="no-scrollbar -mx-4 mt-2.5 flex items-center gap-1.5 overflow-x-auto px-4">
            {QUICK_TOPICS.map((topic) => (
              <Link
                key={topic}
                href={`/program?q=${encodeURIComponent(topic)}`}
                className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-semibold text-white/90 active:bg-white/20"
              >
                {topic}
              </Link>
            ))}
          </div>

          {/* Primary 1-Tap Conversion Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href="/tna?tab=rfq"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#F7D44C] px-3 text-xs font-extrabold text-[#082557] shadow-md transition active:scale-95"
            >
              <FileText className="h-4 w-4 shrink-0" />
              Minta Proposal
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0F766E] px-3 text-xs font-extrabold text-white shadow-md ring-1 ring-white/25 transition active:scale-95"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. APP LAUNCHER SHORTCUT GRID (8 1-Tap Shortcuts)                 */}
      {/* ================================================================= */}
      <section aria-label="Menu cepat mobile" className="-mt-3 px-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_10px_26px_-14px_rgba(8,37,87,0.16)] dark:border-white/10 dark:bg-[#102038]">
          <div className="grid grid-cols-4 gap-y-3 gap-x-1.5">
            {appShortcuts.map(({ href, label, badge, icon: Icon, color }) => (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center gap-1.5 rounded-xl py-1 text-center transition active:scale-95"
              >
                <span className={`relative flex h-11 w-11 items-center justify-center rounded-2xl ${color} dark:bg-white/10 dark:text-[#F7D44C]`}>
                  <Icon className="h-5 w-5" />
                  {badge && (
                    <span className="absolute -right-1.5 -top-1 rounded-full bg-[#082557] px-1.5 py-0.5 text-[8.5px] font-extrabold leading-none text-[#F7D44C] shadow-xs">
                      {badge}
                    </span>
                  )}
                </span>
                <span className="text-[10.5px] font-bold leading-tight text-[#082557] dark:text-slate-100">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. DEDICATED MOBILE 3D BOOK-FLIP CAROUSEL (ADMIN-MANAGED)         */}
      {/* ================================================================= */}
      {total > 0 && (
        <section
          aria-roledescription="carousel"
          aria-label="Program Training Unggulan Seraya Institute"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-5 px-4"
        >
          <div className="overflow-hidden rounded-3xl bg-[#04070F] px-3.5 pb-4 pt-4 text-white shadow-xl">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#F7D44C]">
                  Program Unggulan 2027
                </p>
                <p className="mt-0.5 text-xs font-bold text-white/90">
                  Ketuk kartu untuk detail &amp; pesan
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="font-mono text-[10.5px] font-bold text-white/60 tabular-nums">
                  {formatNum(activeIndex)}/{formatNum(total - 1)}
                </span>
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Program sebelumnya"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white active:scale-95"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Program berikutnya"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white active:scale-95"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Compact Mobile OFF MENU 3D Book-Flip Fan Stage */}
            <div className="seraya-fan-stage relative flex w-full touch-pan-y items-center justify-center">
              {Array.from({ length: decorativeLeaves }).map((_, dIdx) => {
                const k = realRightCount + dIdx + 1;
                const angleOffset = Math.min(20, (k - 1) * 4);
                return (
                  <div
                    key={`m-decor-${dIdx}`}
                    aria-hidden="true"
                    className="seraya-fan-card pointer-events-none absolute top-1/2 -translate-y-1/2 border border-white/10 bg-[#0A1324]"
                    style={{
                      transform: `translate3d(calc(var(--fan-start-x) + var(--fan-step-x) * ${k - 1}), 0px, calc(-42px - var(--fan-step-z) * ${k - 1})) rotateY(calc(var(--fan-base-angle) + ${angleOffset}deg))`,
                      zIndex: Math.max(1, 18 - k),
                      opacity: Math.max(0.16, 0.52 - k * 0.08),
                    }}
                  />
                );
              })}

              {slides.map((slide, idx) => {
                const dist = ((idx - activeIndex) + total) % total;
                const isPrevLeft = total >= 3 && dist === total - 1;
                const rel = isPrevLeft ? -1 : dist;
                const isActive = rel === 0;
                const isRight = rel > 0;
                const isInstant = instantWrapIndex === idx;

                const bgImage = resolveSlideImage(slide.mediaUrl, idx);
                const accent = resolveSlideAccent(slide.accentHex, idx);
                const primaryHref = slide.ctaPrimaryJson?.href || "/program";
                const primaryLabel = (slide.ctaPrimaryJson?.labelId || "Lihat Detail & Pesan").replace(
                  /\b306\b/g,
                  String(stats.programs)
                );

                let transform = "translate3d(0px, 0px, 16px) rotateY(0deg)";
                let zIndex = 40;
                let opacity = 1;

                if (isPrevLeft) {
                  transform = "translate3d(var(--fan-prev-x), 0px, -60px) rotateY(0deg) scale(0.95)";
                  zIndex = 16;
                  opacity = 0.45;
                } else if (isRight) {
                  const k = rel;
                  const angleOffset = Math.min(20, (k - 1) * 4);
                  transform = `translate3d(calc(var(--fan-start-x) + var(--fan-step-x) * ${k - 1}), 0px, calc(-42px - var(--fan-step-z) * ${k - 1})) rotateY(calc(var(--fan-base-angle) + ${angleOffset}deg))`;
                  zIndex = Math.max(4, 32 - k);
                  opacity = k > 4 ? 0 : Math.max(0.35, 1 - (k - 1) * 0.14);
                }

                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Slide ${idx + 1} dari ${total}: ${slide.titleId}`}
                    onClick={!isActive ? () => goTo(idx) : undefined}
                    className={`seraya-fan-card absolute top-1/2 -translate-y-1/2 ${!isActive ? "cursor-pointer" : ""}`}
                    style={{
                      transformStyle: "preserve-3d",
                      transform,
                      zIndex,
                      opacity,
                      transition:
                        isInstant || prefersReduced
                          ? "none"
                          : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms ease",
                    }}
                  >
                    {/* Front Face */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-[4px] border border-white/15 bg-[#081529] shadow-2xl"
                      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                    >
                      <Image
                        src={bgImage}
                        alt={slide.titleId}
                        fill
                        priority={idx === 0}
                        sizes="80vw"
                        className="object-cover object-center"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(6,14,30,0.48) 0%, rgba(6,14,30,0.78) 48%, rgba(5,12,26,0.98) 100%)",
                        }}
                      />
                      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ backgroundColor: accent }} />
                      <div className="relative z-10 flex h-full flex-col justify-between p-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex max-w-[82%] items-center gap-1 rounded-full border border-white/20 bg-[#081529]/80 px-2.5 py-1 text-[9.5px] font-bold text-[#F7D44C] backdrop-blur-md">
                            <Sparkles className="h-3 w-3 shrink-0" />
                            <span className="truncate">{slide.badgeId || "Program Unggulan"}</span>
                          </span>
                          <span className="font-mono text-[10.5px] font-extrabold text-white/60">
                            {formatNum(idx)}
                          </span>
                        </div>

                        <div>
                          <h3 className="line-clamp-3 font-sans text-[18px] font-extrabold leading-[1.18] text-white">
                            <Link href={primaryHref}>{slide.titleId}</Link>
                          </h3>
                          <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-200/90">
                            {slide.subtitleId.replace(/\b306\b/g, String(stats.programs))}
                          </p>
                          <Link
                            href={primaryHref}
                            className="mt-3.5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#F7D44C] px-4 text-[11.5px] font-extrabold text-[#082557] shadow-md transition active:scale-95"
                          >
                            <span className="truncate">{primaryLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Back Face (Visible on Right 3D Fan) */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-[4px] border border-white/15 bg-[#0A1628]"
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      <Image src={bgImage} alt="" fill sizes="280px" className="object-cover opacity-70" />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(90deg, rgba(4,7,15,0.9) 0%, ${accent}66 55%, rgba(4,7,15,0.55) 100%)`,
                        }}
                      />
                      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[3px]" style={{ backgroundColor: accent }} />
                      <div className="relative z-10 flex h-full justify-end p-2.5">
                        <span className="h-fit rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#F7D44C]">
                          {formatNum(idx)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-30 w-8 bg-gradient-to-l from-[#04070F] to-transparent"
              />
            </div>

            {/* Compact Dot Indicator + Swipe Hint */}
            {hasMultiple && (
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {slides.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Pilih slide ${i + 1}`}
                      aria-current={i === activeIndex ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeIndex ? "w-6 bg-[#F7D44C]" : "w-1.5 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-white/55">
                  Geser atau ketuk kipas →
                </span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 4. TABBED DISCOVERY HUB (Flagship / Academy / Segmen)             */}
      {/* Replaces 3 long vertical desktop sections with 1 crisp app module */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#102038]">
          <div className="seraya-heading-bar">
            <h2 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
              Pilih Sesuai Kebutuhan Anda
            </h2>
            <p className="mt-0.5 text-[11.5px] text-[#52627A] dark:text-slate-300">
              Temukan program unggulan, bidang keahlian, atau jalur institusi Anda.
            </p>
          </div>

          {/* Segmented Pill Tabs */}
          <div className="mt-3.5 grid grid-cols-3 gap-1 rounded-xl bg-[#EEF4FB] p-1 dark:bg-[#081529]">
            {[
              { id: "flagship" as const, label: "Flagship" },
              { id: "academy" as const, label: "Academy" },
              { id: "segmen" as const, label: "Institusi" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExploreTab(tab.id)}
                className={`min-h-[36px] rounded-lg text-xs font-extrabold transition ${
                  exploreTab === tab.id
                    ? "bg-[#082557] text-[#F7D44C] shadow-xs"
                    : "text-[#52627A] dark:text-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: FLAGSHIP LIST */}
          {exploreTab === "flagship" && (
            <div className="mt-3.5 space-y-2.5">
              {flagships.slice(0, 4).map((flg) => (
                <Link
                  key={flg.code}
                  href={`/flagship/${flg.slug}#penawaran`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFD] p-2.5 transition active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                    <Image src={flg.imageUrl} alt={flg.titleId} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-[#E8F2FC] px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                        {flg.code}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#52627A] dark:text-slate-400">
                        <Clock className="h-3 w-3" />
                        {flg.durationLabel}
                      </span>
                    </div>
                    <h3 className="mt-1 line-clamp-2 font-sans text-xs font-extrabold leading-snug text-[#082557] dark:text-white">
                      {flg.titleId}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B5FA5] text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
              <Link
                href="/flagship"
                className="seraya-pill-outline mt-1 h-10 w-full text-xs"
              >
                Lihat Semua {stats.flagships} Program Flagship
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* TAB 2: ACADEMY 2-COL GRID */}
          {exploreTab === "academy" && (
            <div className="mt-3.5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {academies.map((ac) => (
                  <Link
                    key={ac.code}
                    href={`/academy/${ac.slug}`}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFD] p-3 transition active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="flex h-8 w-10 items-center justify-center rounded-lg font-mono text-[10px] font-extrabold text-white"
                        style={{ backgroundColor: ac.colorHex }}
                      >
                        {ac.code}
                      </span>
                      <span className="text-[10px] font-bold text-[#0B5FA5] dark:text-[#F7D44C]">
                        {ac.programCount} prog
                      </span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-sans text-xs font-extrabold leading-snug text-[#082557] dark:text-white">
                      {ac.nameId}
                    </h3>
                  </Link>
                ))}
              </div>
              <Link href="/program" className="seraya-pill-primary h-10 w-full text-xs">
                Jelajahi {stats.programs}+ Program Katalog
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* TAB 3: INSTITUTION SEGMENTS */}
          {exploreTab === "segmen" && (
            <div className="mt-3.5 space-y-2">
              {segments.map((seg) => (
                <Link
                  key={seg.slug}
                  href={`/solusi/${seg.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFD] p-3 transition active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                    <Building2 className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-sans text-xs font-extrabold text-[#082557] dark:text-white">
                      {seg.nameId}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-[#52627A] dark:text-slate-400">
                      {seg.examplesText}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
              <Link href="/solusi-hrd-bank" className="seraya-pill-outline mt-1 h-10 w-full text-xs">
                Solusi HRD &amp; CorpU Bank
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. CARA KERJA CEPAT (3 LANGKAH) + ANNUAL PARTNERSHIP              */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#102038]">
          <div className="seraya-heading-bar">
            <h2 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
              3 Langkah Mudah Mulai Training
            </h2>
            <p className="mt-0.5 text-[11.5px] text-[#52627A] dark:text-slate-300">
              Proses jelas, transparan, dan cepat untuk tim HRD &amp; Procurement.
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {[
              {
                step: "01",
                title: "Sampaikan Kebutuhan / Pilih Program",
                desc: "Pilih program dari katalog atau chat WhatsApp konsultan kami.",
              },
              {
                step: "02",
                title: "Terima Silabus & Estimasi < 24 Jam",
                desc: "Dapatkan silabus 25 elemen, profil trainer praktisi & opsi biaya.",
              },
              {
                step: "03",
                title: "Pelaksanaan In-House / Online + Laporan",
                desc: "Sesi praktik studi kasus, pre/post-test Kirkpatrick & sertifikat.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl bg-[#F4F8FD] p-3 dark:bg-white/[0.04]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#082557] font-mono text-[11px] font-extrabold text-[#F7D44C]">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#082557] dark:text-white">{item.title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#52627A] dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Annual Partnership Efficiency Highlight */}
          <div className="mt-4 rounded-2xl bg-gradient-to-r from-[#082557] to-[#0B5FA5] p-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#F7D44C]">
                  Annual Learning Partnership
                </p>
                <p className="mt-0.5 font-sans text-lg font-extrabold">
                  Hemat Biaya 6–21% / Tahun
                </p>
                <p className="mt-1 text-[11px] text-white/85">
                  Untuk rencana 12–60+ kelas lintas divisi dalam 1 kontrak induk.
                </p>
              </div>
              <Link
                href="/harga#kemitraan"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7D44C] text-[#082557] shadow-sm active:scale-95"
                aria-label="Lihat paket kemitraan tahunan"
              >
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WHY SERAYA TRUST PILLS (Compact 2x2)                           */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { title: "Praktisi Perbankan", desc: "Trainer aktif berpengalaman di bank & LJK." },
            { title: "Kustom Sesuai RBB", desc: "Studi kasus sesuai kebutuhan unit kerja." },
            { title: "Regulasi OJK & BI", desc: "Selaras POJK terbaru, CRMS & UU PDP." },
            { title: "Laporan Lengkap", desc: "Evaluasi Kirkpatrick & sertifikat resmi." },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs dark:border-white/10 dark:bg-[#102038]"
            >
              <CheckCircle2 className="h-5 w-5 text-[#0B5FA5] dark:text-[#F7D44C]" />
              <h3 className="mt-2 font-sans text-xs font-extrabold text-[#082557] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-[#52627A] dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. HIGH-CONVERSION MOBILE ACTION CARD                             */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#082557] via-[#0B5FA5] to-[#084B84] p-5 text-white shadow-lg">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F7D44C]">
            Konsultasi Gratis · Respon &lt; 15 Menit
          </span>
          <h2 className="mt-2.5 font-sans text-xl font-extrabold leading-tight">
            Siap Jadwalkan Training untuk Tim Anda?
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-white/90">
            Langsung chat konsultan kami via WhatsApp atau kirim form permintaan penawaran resmi sekarang.
          </p>

          <div className="mt-4 space-y-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 text-xs font-extrabold text-white shadow-md ring-1 ring-white/30 transition active:scale-95"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              Chat WhatsApp ({phoneDisplay})
            </a>
            <Link
              href="/tna?tab=rfq"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F7D44C] px-5 text-xs font-extrabold text-[#082557] shadow-md transition active:scale-95"
            >
              Minta Proposal &amp; Estimasi Resmi
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${phoneDisplay.replace(/[^\d+]/g, "")}`}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 text-xs font-bold text-white transition active:scale-95"
            >
              <Phone className="h-4 w-4 text-[#F7D44C]" />
              Telepon Langsung: {phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. COMPACT FAQ (Top 4 Pertanyaan Paling Sering Ditanyakan)        */}
      {/* ================================================================= */}
      <section className="mt-5 px-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#102038]">
          <div className="seraya-heading-bar">
            <h2 className="font-sans text-base font-extrabold text-[#082557] dark:text-white">
              Pertanyaan Umum
            </h2>
          </div>
          <div className="mt-3.5 space-y-2">
            {faqs.slice(0, 4).map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200/80 bg-[#F7F9FC] px-3.5 py-3 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2.5 text-xs font-bold leading-snug text-[#082557] [&::-webkit-details-marker]:hidden dark:text-white">
                  <span>{faq.question}</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0B5FA5] text-white transition group-open:rotate-45">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-2.5 border-t border-slate-200/70 pt-2.5 text-[11.5px] leading-relaxed text-[#52627A] dark:border-white/10 dark:text-slate-300">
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
