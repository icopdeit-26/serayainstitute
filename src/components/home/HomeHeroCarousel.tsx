"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  HeroSlideInfographic,
  resolveInfographicTheme,
} from "@/components/home/HeroSlideInfographic";

export interface HomeHeroSlideItem {
  id: string;
  badgeId: string | null;
  titleId: string;
  subtitleId: string;
  mediaUrl: string | null;
  accentHex: string | null;
  ctaPrimaryJson: { labelId: string; href: string };
  ctaSecondaryJson: { labelId: string; href: string } | null;
}

const DEFAULT_SLIDE_ACCENTS = [
  "#0B5FA5",
  "#38BDF8",
  "#0F766E",
  "#6366F1",
  "#1D4ED8",
  "#0369A1",
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function resolveSlideAccent(accentHex: string | null, index: number): string {
  if (accentHex && /^#[0-9a-f]{6}$/i.test(accentHex.trim())) {
    return accentHex.trim();
  }
  return DEFAULT_SLIDE_ACCENTS[index % DEFAULT_SLIDE_ACCENTS.length];
}

function formatSlideNumber(idx: number): string {
  return String(idx + 1).padStart(2, "0");
}

function renderAccentHeadline(title: string) {
  const sentences = title
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length >= 2) {
    const lead = sentences.slice(0, -1).join(" ");
    const highlight = sentences[sentences.length - 1];
    return (
      <>
        {lead}{" "}
        <span className="text-[#0B5FA5]">{highlight}</span>
      </>
    );
  }

  return title;
}

export function HomeHeroCarousel({
  slides,
  programCount,
}: {
  slides: HomeHeroSlideItem[];
  programCount: number;
}) {
  const total = slides.length;
  const hasMultiple = total > 1;
  const prefersReduced = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [instantWrapIndex, setInstantWrapIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (targetIndex: number) => {
      if (!hasMultiple) return;
      const normalized = ((targetIndex % total) + total) % total;
      if (normalized === activeIndex) return;

      // Prevent the single wrapped card from sweeping across the active card in 3D space.
      if (total >= 3) {
        const forwardStep = ((normalized - activeIndex) + total) % total;
        if (forwardStep === 1) {
          const prevLeftIdx = (activeIndex - 1 + total) % total;
          setInstantWrapIndex(prevLeftIdx);
        } else if (forwardStep === total - 1) {
          const farRightIdx = (activeIndex + total - 2) % total;
          setInstantWrapIndex(farRightIdx);
        } else {
          setInstantWrapIndex(null);
        }
      } else {
        setInstantWrapIndex(null);
      }

      setActiveIndex(normalized);
    },
    [activeIndex, hasMultiple, total]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  // Clear instant-wrap flag on the next animation frame after the silent reposition.
  useEffect(() => {
    if (instantWrapIndex === null) return;
    const raf = requestAnimationFrame(() => {
      setInstantWrapIndex(null);
    });
    return () => cancelAnimationFrame(raf);
  }, [instantWrapIndex, activeIndex]);

  // Autoplay (pauses on hover, explicit pause, or reduced motion preference)
  useEffect(() => {
    if (!hasMultiple || isPaused || isHovering || prefersReduced) return;
    const timer = setInterval(() => {
      goNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [goNext, hasMultiple, isHovering, isPaused, prefersReduced]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || !hasMultiple) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStart.current = null;
      return;
    }
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    // Trigger only on intentional horizontal swipes so vertical scrolling stays natural.
    if (Math.abs(deltaX) > 38 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  if (total === 0) return null;

  const activeSlide = slides[activeIndex] ?? slides[0];
  const activeSecondaryHref = activeSlide.ctaSecondaryJson?.href;
  const activeSecondaryLabel = activeSlide.ctaSecondaryJson?.labelId?.replace(
    /\b306\b/g,
    String(programCount)
  );

  // Number of real queued fan cards on the right
  const realRightCount = total >= 3 ? total - 2 : Math.max(0, total - 1);
  // Tightly stacked unread book-page leaves behind the preview slides for a natural thick-book silhouette
  const decorativeBackLeaves = Math.max(4, 8 - realRightCount);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Program Training Unggulan Seraya Institute"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#E5EFFA] via-[#EDF4FC] to-[#E6F0FA] text-[#082557] select-none lg:min-h-[min(calc(100svh-73px),760px)]"
    >
      {/* Bright airy daylight studio atmosphere with soft directional Seraya blue + warm gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 64% at 70% 46%, rgba(11,95,165,0.11) 0%, rgba(245,184,26,0.06) 46%, rgba(230,240,250,0) 82%)",
        }}
      />
      {/* Far-Right Studio Vignette Fade along viewport edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 top-14 z-20 w-10 bg-gradient-to-l from-[#E8F1FB] via-[#E8F1FB]/75 to-transparent sm:w-16 lg:w-20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-3.5 pb-12 pt-4 sm:px-6 sm:pb-14 sm:pt-5 lg:px-8 lg:pb-14 lg:pt-4">
        {/* Mobile-First Clarity Strip: Instant understanding of WHAT Seraya does & WHAT to do next */}
        <div className="mb-3.5 rounded-2xl border border-[#0B5FA5]/15 bg-white/85 px-3.5 py-2.5 shadow-2xs sm:hidden">
          <p className="text-[11px] font-extrabold tracking-wide text-[#0B5FA5]">
            Mitra Training Perbankan &amp; LJK Indonesia
          </p>
          <p className="mt-0.5 text-[11.5px] leading-snug text-[#334663]">
            In-House, Online &amp; Sertifikasi berbasis regulasi OJK/BI. Ketuk program di bawah untuk lihat silabus &amp; minta penawaran.
          </p>
        </div>

        {/* Minimal Editorial Top Strip (Responsive for Phone, Tablet & Desktop) */}
        <div className="mb-2 flex items-center justify-between gap-2 sm:mb-2.5">
          <div className="inline-flex min-w-0 items-center gap-2">
            <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#F5B81A] shadow-[0_0_10px_rgba(245,184,26,0.7)]" />
            <span className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#082557]/80 sm:text-[11px] sm:tracking-[0.18em]">
              Program Unggulan 2027 · Seraya
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="font-mono text-[11px] font-bold tracking-widest text-[#334663] tabular-nums">
              {formatSlideNumber(activeIndex)}/{formatSlideNumber(total - 1)}
            </span>
            {hasMultiple && (
              <div className="ml-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Program sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/90 bg-white/90 text-[#082557] shadow-xs transition active:scale-95 hover:border-[#0B5FA5] hover:bg-[#0B5FA5] hover:text-white sm:h-10 sm:w-10 lg:h-8 lg:w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Program berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/90 bg-white/90 text-[#082557] shadow-xs transition active:scale-95 hover:border-[#0B5FA5] hover:bg-[#0B5FA5] hover:text-white sm:h-10 sm:w-10 lg:h-8 lg:w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                {!prefersReduced && (
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? "Putar otomatis carousel" : "Jeda putar otomatis carousel"}
                    className="hidden h-10 items-center gap-1.5 rounded-full border border-slate-300/90 bg-white/90 px-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#082557] shadow-xs transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] sm:inline-flex lg:h-8"
                  >
                    {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                    <span>{isPaused ? "Putar" : "Jeda"}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* UNIFIED RESPONSIVE 3D BOOK-FLIP / STACKED FAN STAGE               */}
        {/* Scales cleanly across HP (<640px), iPad Portrait (768px),         */}
        {/* iPad Landscape (1024px), and Desktop (1280px+) via CSS variables. */}
        {/* ================================================================= */}
        <div className="seraya-fan-stage relative flex w-full touch-pan-y items-center justify-center">
          {/* Tightly Stacked Unread Book-Page Leaves (crisp ivory paper-block silhouette behind preview slides) */}
          {Array.from({ length: decorativeBackLeaves }).map((_, dIdx) => {
            const d = dIdx + 1;
            const realBase = Math.max(0, realRightCount - 1);
            const angleOffset = Math.min(18, realBase * 2.2 + d * 0.9);
            const opacity = Math.max(0.32, 0.92 - d * 0.1);

            return (
              <div
                key={`decor-leaf-${dIdx}`}
                aria-hidden="true"
                className="seraya-fan-card pointer-events-none absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-slate-300/85 bg-[#F8FAFD] shadow-[0_14px_34px_-12px_rgba(8,37,87,0.16)] sm:rounded-[20px]"
                style={{
                  transform: `translate3d(calc(var(--fan-start-x) + var(--fan-step-x) * ${realBase} + var(--fan-leaf-step-x, 9px) * ${d}), 0px, calc(var(--fan-base-z, -42px) - var(--fan-step-z) * ${realBase} - var(--fan-leaf-step-z, 18px) * ${d})) rotateY(calc(var(--fan-base-angle) + ${angleOffset}deg))`,
                  zIndex: Math.max(1, 20 - d),
                  opacity,
                }}
              >
                {/* Curved light-paper gradient: soft shadow toward binding spine, bright coated ivory toward outer rim */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(270deg, rgba(15,35,66,0.22) 0%, rgba(226,236,248,0.85) 45%, rgba(250,252,255,0.96) 92%, rgba(255,255,255,1) 100%)",
                  }}
                />
                {/* Crisp physical paper-edge rim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-slate-300/90 via-white to-slate-300/70"
                />
              </div>
            );
          })}

          {/* Real Interactive Admin-Managed Slide Cards */}
          {slides.map((slide, idx) => {
            const forwardDist = ((idx - activeIndex) + total) % total;
            const isPrevLeft = total >= 3 && forwardDist === total - 1;
            const rel = isPrevLeft ? -1 : forwardDist;
            const isActive = rel === 0;
            const isQueuedRight = rel > 0;
            const isInstant = instantWrapIndex === idx;

            const infographicTheme = resolveInfographicTheme(slide.titleId, slide.badgeId, idx);
            const accent = resolveSlideAccent(slide.accentHex, idx);
            const primaryHref = slide.ctaPrimaryJson?.href || "/program";
            const primaryLabel = (slide.ctaPrimaryJson?.labelId || "Lihat Detail & Pesan").replace(
              /\b306\b/g,
              String(programCount)
            );
            const secondaryHref = slide.ctaSecondaryJson?.href;
            const secondaryLabel = slide.ctaSecondaryJson?.labelId?.replace(
              /\b306\b/g,
              String(programCount)
            );
            const cleanSubtitle = slide.subtitleId.replace(/\b306\b/g, String(programCount));

            // 3D Book-Flip Fan Transform (responsive via CSS variables on .seraya-fan-stage)
            let transform = "translate3d(var(--fan-active-x), 0px, 16px) rotateY(0deg)";
            let zIndex = 40;
            let faceOpacity = 1;
            const isHiddenDeep = isQueuedRight && rel > 6;

            if (isPrevLeft) {
              transform = "translate3d(var(--fan-prev-x), 0px, -64px) rotateY(0deg) scale(0.96)";
              zIndex = 18;
              faceOpacity = 0.52;
            } else if (isQueuedRight) {
              const k = rel;
              const angleOffset = Math.min(16, (k - 1) * 2.2);
              transform = `translate3d(calc(var(--fan-start-x) + var(--fan-step-x) * ${k - 1}), 0px, calc(var(--fan-base-z, -42px) - var(--fan-step-z) * ${k - 1})) rotateY(calc(var(--fan-base-angle) + ${angleOffset}deg))`;
              zIndex = Math.max(4, 34 - k);
              faceOpacity = k > 6 ? 0 : Math.max(0.55, 1 - (k - 1) * 0.14);
            }

            const Heading = idx === 0 ? "h1" : "h2";

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} dari ${total}: ${slide.titleId}`}
                aria-hidden={!isActive && !isQueuedRight && !isPrevLeft ? "true" : undefined}
                onClick={!isActive ? () => goTo(idx) : undefined}
                className={`seraya-fan-card group absolute top-1/2 -translate-y-1/2 ${
                  !isActive ? "cursor-pointer" : ""
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transform,
                  zIndex,
                  visibility: isHiddenDeep ? "hidden" : "visible",
                  transition:
                    isInstant || prefersReduced
                      ? "none"
                      : "transform 740ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform",
                }}
              >
                {/* ======================================================= */}
                {/* FRONT FACE (Visible flat on left: Active Open Page)     */}
                {/* ======================================================= */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-slate-200/95 bg-white shadow-[0_26px_64px_-18px_rgba(8,37,87,0.22),0_4px_14px_-4px_rgba(8,37,87,0.08)] sm:rounded-[20px]"
                  style={{
                    transform: "rotateY(0deg) translateZ(1px)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    opacity: faceOpacity,
                    transition: isInstant || prefersReduced ? "none" : "opacity 500ms ease",
                  }}
                >
                  {/* Bespoke Light-Theme Banking Data Infographic Artwork */}
                  <HeroSlideInfographic
                    theme={infographicTheme}
                    programCount={programCount}
                  />

                  {/* Left-to-right daylight readability veil (desktop) + bottom veil (mobile) */}
                  <div
                    className="absolute inset-0 hidden sm:block"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.90) 42%, rgba(255,255,255,0.22) 56%, rgba(255,255,255,0) 68%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 sm:hidden"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.78) 46%, rgba(255,255,255,0.98) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3.5px]"
                    style={{ backgroundColor: accent }}
                  />
                  {/* Soft realistic book-spine gutter shadow on the right binding edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#082557]/16 via-[#082557]/5 to-transparent sm:w-14"
                  />

                  {/* Card Content (Proportionally scaled for Phone, iPad & Desktop) */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 lg:p-7">
                    {/* Top Row: Badge + Slide Index */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex max-w-[85%] items-center gap-1.5 rounded-full border border-[#0B5FA5]/20 bg-[#EBF4FD]/95 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#082557] backdrop-blur-xs sm:px-3 sm:text-[10.5px]">
                        <Sparkles className="h-3 w-3 shrink-0 text-[#D97706]" />
                        <span className="truncate">
                          {slide.badgeId || "Program Unggulan 2027"}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-extrabold tracking-widest text-[#082557]/45 sm:text-xs">
                        {formatSlideNumber(idx)}
                      </span>
                    </div>

                    {/* Bottom-Left Showcase Copy & Transaction CTAs (framed clear of right-side infographic) */}
                    <div className="sm:max-w-[52%] lg:max-w-[49%]">
                      <Heading className="line-clamp-3 font-sans text-[19px] font-extrabold leading-[1.16] tracking-tight text-[#082557] sm:text-2xl lg:text-[28px]">
                        <Link
                          href={primaryHref}
                          className="transition hover:text-[#0B5FA5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5FA5]"
                        >
                          {renderAccentHeadline(slide.titleId)}
                        </Link>
                      </Heading>

                      <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-[#475569] sm:mt-3 sm:text-xs lg:text-[13px]">
                        {cleanSubtitle}
                      </p>

                      {/* Action Buttons directly to Detail & Transaction CTA */}
                      <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                        <Link
                          href={primaryHref}
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#0B5FA5] px-4 text-[11.5px] font-extrabold text-white shadow-md shadow-[#0B5FA5]/25 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-[#082557] sm:min-h-[42px] sm:w-auto sm:px-5 sm:text-xs"
                        >
                          <span className="truncate">{primaryLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </Link>
                        {secondaryHref && secondaryLabel && (
                          <Link
                            href={secondaryHref}
                            className="hidden min-h-[42px] items-center gap-1.5 rounded-full border border-slate-300 bg-white/95 px-4 text-xs font-bold text-[#082557] shadow-2xs transition hover:border-[#0B5FA5] hover:bg-[#F4F8FD] hover:text-[#0B5FA5] sm:inline-flex"
                          >
                            {secondaryLabel}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* =========================================================== */}
                {/* BACK FACE (Natural Light Unopened Book Page in Right Stack) */}
                {/* =========================================================== */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-slate-300/90 bg-white shadow-[0_22px_50px_-14px_rgba(8,37,87,0.24)] transition-colors duration-300 group-hover:border-[#0B5FA5]/60 sm:rounded-[20px]"
                  style={{
                    transform: "rotateY(180deg) translateZ(1px)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    opacity: faceOpacity,
                    transition: isInstant || prefersReduced ? "none" : "opacity 500ms ease",
                  }}
                >
                  <HeroSlideInfographic
                    theme={infographicTheme}
                    programCount={programCount}
                    isBackFace
                  />

                  {/* Natural light book-page lighting: subtle binding shadow on left spine -> bright paper edge on right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(8,37,87,0.26) 0%, rgba(8,37,87,0.08) 26%, rgba(255,255,255,0) 64%, rgba(255,255,255,0.22) 94%, rgba(255,255,255,0.5) 100%)",
                    }}
                  />
                  {/* Tactile physical paper-edge rim highlight along the outer swinging edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-[2.5px] bg-gradient-to-b from-slate-300 via-white to-slate-300/80 transition duration-300 group-hover:from-[#0B5FA5] group-hover:via-[#F5B81A] group-hover:to-[#0B5FA5]"
                  />

                  {/* Minimal unobtrusive page folio corner */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-right sm:p-5">
                    <div className="flex items-center justify-end">
                      <span className="rounded-full border border-slate-300/90 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#082557] shadow-2xs backdrop-blur-xs transition group-hover:border-[#0B5FA5] group-hover:bg-[#0B5FA5] group-hover:text-white">
                        {formatSlideNumber(idx)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-8 bg-gradient-to-r from-[#E8F1FB] to-transparent md:block lg:w-10"
          />
        </div>

        {/* Mobile-Only Secondary Action + Swipe Hint (keeps mobile 3D card uncrowded) */}
        <div className="mt-3 flex items-center justify-between gap-2 sm:hidden">
          {activeSecondaryHref && activeSecondaryLabel ? (
            <Link
              href={activeSecondaryHref}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 text-[11px] font-bold text-[#082557] shadow-2xs transition active:scale-95"
            >
              {activeSecondaryLabel}
              <ArrowUpRight className="h-3 w-3 text-[#0B5FA5]" />
            </Link>
          ) : (
            <span />
          )}
          {hasMultiple && (
            <span className="font-mono text-[10px] font-semibold tracking-wide text-[#475569]">
              Geser atau ketuk kipas →
            </span>
          )}
        </div>
      </div>

      {/* Signature Asymmetric Bottom Curved Wave Cutout transitioning into the page */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-20 h-8 w-full sm:h-10 lg:h-12"
      >
        <path
          d="M0,48 C340,94 680,4 1060,46 C1240,66 1365,58 1440,34 L1440,86 L0,86 Z"
          className="fill-[#F7F9FC] dark:fill-[#07101D]"
        />
      </svg>
    </section>
  );
}
