"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  GitCompareArrows,
  Landmark,
  Laptop,
  Plus,
  ShieldCheck,
  SignalHigh,
  SignalLow,
  SignalMedium,
  Sparkles,
  Users,
} from "lucide-react";
import type { PublicProgramCardDTO } from "@/lib/catalog/queries";
import { resolveProgramCoverImage } from "@/lib/catalog/categories";
import { useApp } from "@/components/providers/AppProviders";
import { TrainingRequirementBadge } from "./TrainingRequirementBadge";

const LEVEL_LABELS: Record<string, string> = {
  BASIC: "Basic",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
  EXECUTIVE: "Executive",
};

function getCategoryPillStyle(academyCode: string): {
  bg: string;
  text: string;
  icon: React.ComponentType<{ className?: string }>;
} {
  switch (academyCode.toUpperCase()) {
    case "GRC":
    case "IAC":
    case "SBC":
      return { bg: "bg-[#FEF7E6] text-[#9A6E18]", text: "#9A6E18", icon: ShieldCheck };
    case "DTC":
      return { bg: "bg-[#EBF2FF] text-[#1A4B8C]", text: "#1A4B8C", icon: Laptop };
    case "LHP":
    case "CXS":
      return { bg: "bg-[#FEF6E8] text-[#9A6E18]", text: "#9A6E18", icon: Users };
    default:
      return { bg: "bg-[#EDF4FF] text-[#173A6E]", text: "#173A6E", icon: Landmark };
  }
}

export function ProgramCard({
  program,
  view = "grid",
}: {
  program: PublicProgramCardDTO;
  view?: "grid" | "list";
}) {
  const {
    addToCart,
    toggleCompare,
    compareList,
    savedPrograms,
    toggleSaved,
  } = useApp();

  const isCompared = compareList.some((c) => c.code === program.code);
  const isSaved = savedPrograms.some((item) => item.code === program.code);
  const coverSrc = resolveProgramCoverImage(
    program.academy.code,
    program.code,
    program.titleId
  );
  const pill = getCategoryPillStyle(program.academy.code);
  const PillIcon = pill.icon;

  const durationText =
    program.days < 1
      ? `${Math.round(program.days * 8)} Jam`
      : `${program.days} Hari`;

  const levelLabel = LEVEL_LABELS[program.level] ?? program.level;
  const LevelIcon =
    program.level === "BASIC"
      ? SignalLow
      : program.level === "INTERMEDIATE"
        ? SignalMedium
        : SignalHigh;

  const handleAdd = () => {
    addToCart({
      refType: "program",
      refId: program.id,
      code: program.code,
      title: program.titleId,
      format: program.formats.includes("INHOUSE") ? "INHOUSE" : program.formats[0] ?? "INHOUSE",
      participants: 25,
      batches: 1,
    });
  };

  const handleCompare = () => {
    toggleCompare({
      id: program.id,
      code: program.code,
      slug: program.slug,
      titleId: program.titleId,
      level: program.level,
      days: program.days,
      academyShort: program.academy.shortName,
      academyColor: program.academy.colorHex,
      inhousePrice: program.inhousePrice,
      publicPrice: program.publicPrice,
      deliverables: program.deliverables,
      topics: program.topics,
    });
  };

  const isList = view === "list";

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_-12px_rgba(8,37,87,0.14)] transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/40 hover:shadow-[0_16px_32px_-14px_rgba(11,95,165,0.2)] dark:border-white/10 dark:bg-[#102038] ${
        isList ? "flex-col sm:flex-row" : "flex-col"
      }`}
    >
      {/* Inset Rounded Cover Image (BOOST course card signature) */}
      <div
        className={`relative shrink-0 ${
          isList ? "p-3 sm:w-56 sm:pr-0" : "p-3 pb-0"
        }`}
      >
        <Link
          href={`/program/${program.slug}`}
          className={`relative block overflow-hidden rounded-xl bg-slate-100 dark:bg-[#091527] ${
            isList ? "h-44 w-full sm:h-full" : "h-[144px] w-full"
          }`}
        >
          <Image
            src={coverSrc}
            alt={program.titleId}
            fill
            unoptimized={coverSrc.endsWith(".svg")}
            sizes={isList ? "(min-width: 640px) 224px, 100vw" : "(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 100vw"}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Card Body */}
      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-3">
        {/* Category Pill & Code / Popular Badge */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span
            className="inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full bg-[#E8F2FC] px-2.5 py-1 text-[10.5px] font-bold text-[#0B5FA5] dark:bg-white/10 dark:text-[#93C5FD]"
          >
            <PillIcon className="h-3 w-3 shrink-0" />
            <span className="truncate">{program.academy.shortName}</span>
          </span>

          {program.isFlagship ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FEF6DC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#9A6E05]">
              <Sparkles className="h-2.5 w-2.5" />
              Populer
            </span>
          ) : program.isNew ? (
            <span className="inline-flex shrink-0 items-center rounded-full bg-[#FEF6DC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#9A6E05]">
              Baru
            </span>
          ) : (
            <span className="font-mono text-[11px] font-extrabold text-[#0B5FA5] dark:text-[#F7D44C]">
              {program.code}
            </span>
          )}
        </div>

        {program.trainingRequirement && (
          <div className="mb-2">
            <TrainingRequirementBadge
              requirement={program.trainingRequirement}
              programCode={program.code}
              label={program.trainingRequirementLabel ?? undefined}
            />
          </div>
        )}

        {/* Title */}
        <h3 className="font-sans text-[15px] font-extrabold leading-snug text-[#082557] line-clamp-2 dark:text-white">
          <Link
            href={`/program/${program.slug}`}
            className="transition hover:text-[#0B5FA5] dark:hover:text-[#F7D44C]"
          >
            {program.titleId}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
          {program.taglineId}
        </p>

        {/* Metadata Row: Level + Duration */}
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11.5px] font-semibold text-[#52627A] dark:border-white/10 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 truncate">
            <LevelIcon className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
            <span className="truncate">{levelLabel}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F7D44C]" />
            {durationText}
          </span>
        </div>

        {/* BOOST Pill Footer CTA + Circular HRD Tools */}
        <div className="mt-3.5 flex items-center gap-1.5">
          <Link
            href={`/program/${program.slug}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B5FA5] px-4 text-xs font-bold text-white shadow-xs transition hover:bg-[#084B84]"
          >
            Lihat Detail
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            title="Tambah ke Keranjang Penawaran"
            aria-label={`Tambah ${program.titleId} ke penawaran`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F8FD] text-[#082557] transition hover:border-[#0B5FA5] hover:bg-[#E8F2FC] hover:text-[#0B5FA5] dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleCompare}
            aria-pressed={isCompared}
            title="Bandingkan program"
            aria-label={`Bandingkan ${program.titleId}`}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
              isCompared
                ? "border-[#0B5FA5] bg-[#E8F2FC] text-[#0B5FA5]"
                : "border-slate-200 bg-[#F4F8FD] text-slate-500 hover:border-[#0B5FA5] hover:text-[#0B5FA5] dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => toggleSaved({ code: program.code, title: program.titleId, slug: program.slug })}
            aria-pressed={isSaved}
            title="Simpan program"
            aria-label={`Simpan ${program.titleId}`}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
              isSaved
                ? "border-[#F5B81A] bg-[#FEF6DC] text-[#9A6E05]"
                : "border-slate-200 bg-[#F4F8FD] text-slate-500 hover:border-[#F5B81A] hover:text-[#9A6E05] dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
