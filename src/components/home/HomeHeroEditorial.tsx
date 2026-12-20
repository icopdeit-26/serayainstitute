"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { HomeHeroSlideItem } from "@/components/home/HomeHeroCarousel";

export function HomeHeroEditorial({
  slides,
  programCount,
}: {
  slides: HomeHeroSlideItem[];
  programCount: number;
}) {
  const slide = slides[0];
  if (!slide) return null;

  const primaryHref = slide.ctaPrimaryJson?.href || "/program";
  const primaryLabel = (slide.ctaPrimaryJson?.labelId || "Lihat Program").replace(
    /\\b306\\b/g,
    String(programCount),
  );
  const secondaryHref = slide.ctaSecondaryJson?.href || "/tna?tab=rfq";
  const imageSrc =
    slide.mediaUrl?.startsWith("/") ? slide.mediaUrl : "/brand/executive-workshop.jpg";

  return (
    <section
      aria-label="Program unggulan Seraya Institute"
      className="border-b border-[#DCE2E9] bg-[#F7F8FA] text-[#142B45]"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-9 bg-[#B18A4A]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#826638]">
              {slide.badgeId || "Learning & Advisory Partner"}
            </p>
          </div>

          <h1 className="font-editorial text-[clamp(2.35rem,5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#142B45]">
            {slide.titleId}
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#536273] sm:text-base sm:leading-8">
            {slide.subtitleId.replace(/\\b306\\b/g, String(programCount))}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#173A5E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#244D73] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#173A5E]"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#AEB9C5] bg-transparent px-6 text-sm font-semibold text-[#173A5E] transition-colors hover:border-[#173A5E] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#173A5E]"
            >
              Konsultasi Institusi
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DCE2E9] pt-5 text-xs text-[#647386]">
            <span>Perbankan &amp; Lembaga Jasa Keuangan</span>
            <span className="hidden h-3 w-px bg-[#C8D0D9] sm:block" />
            <span>{programCount.toLocaleString("id-ID")} program terpublikasi</span>
          </div>
        </div>

        <div className="relative min-h-[280px] overflow-hidden bg-[#E7EBEF] sm:min-h-[390px] lg:min-h-[490px]">
          <Image
            src={imageSrc}
            alt="Suasana pembelajaran dan diskusi profesional Seraya Institute"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/55 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
              Seraya Institute
            </p>
            <p className="mt-2 max-w-sm font-editorial text-xl leading-snug sm:text-2xl">
              Membangun kompetensi. Menguatkan kinerja institusi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
