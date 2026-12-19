"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  GitCompareArrows,
  Plus,
  SignalHigh,
  SignalLow,
  SignalMedium,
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

  const formatSummary = program.formats.includes("INHOUSE")
    ? "In-House / Online"
    : program.formats.includes("ONLINE")
      ? "Live Online"
      : "Tatap Muka";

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
      className={`group flex overflow-hidden rounded-2xl border border-slate-200/95 bg-white shadow-[0_6px_20px_-14px_rgba(8,37,87,0.14)] transition duration-200 hover:-translate-y-0.5 hover:border-[#0B5FA5]/40 hover:shadow-[0_18px_36px_-18px_rgba(8,37,87,0.22)] dark:border-white/10 dark:bg-[#0E1C33] dark:hover:border-[#F7D44C]/50 ${
        isList ? "flex-col sm:flex-row" : "flex-col"
      }`}
    >
      {/* Full-Bleed Architectural Publication Cover */}
      <div
        className={`relative shrink-0 overflow-hidden bg-[#071426] ${
          isList ? "h-44 w-full sm:h-auto sm:w-56" : "h-[138px] w-full"
        }`}
      >
        <Link href={`/program/${program.slug}`} className="relative block h-full w-full">
          <Image
            src={coverSrc}
            alt={program.titleId}
            fill
            unoptimized={coverSrc.endsWith(".svg")}
            sizes={
              isList
                ? "(min-width: 640px) 224px, 100vw"
                : "(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 100vw"
            }
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/25 to-transparent" />
          {/* Precision Top Practice Color Rule */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{ backgroundColor: program.academy.colorHex }}
          />
          {/* Corner Status Micro-Tag */}
          {(program.isFlagship || program.isNew) && (
            <span className="absolute right-3 top-3 rounded-xs bg-[#D4A039] px-2 py-0.5 font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-[#071426]">
              {program.isFlagship ? "Flagship" : "Baru"}
            </span>
          )}
          {/* Bottom Scrim Metadata: Program Code + Practice Name */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3.5 pb-2.5">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#E5C16C]">
              {program.code}
            </span>
            <span className="max-w-[70%] truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-white/85">
              {program.academy.shortName}
            </span>
          </div>
        </Link>
      </div>

      {/* Card Body */}
      <div className="relative flex flex-1 flex-col p-4">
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
        <h3 className="line-clamp-2 font-sans text-[15px] font-bold leading-snug tracking-tight text-[#071426] dark:text-white">
          <Link
            href={`/program/${program.slug}`}
            className="transition hover:text-[#0B5FA5] dark:hover:text-[#E5C16C]"
          >
            {program.titleId}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {program.taglineId}
        </p>

        {/* Structured Tabular Metadata Row */}
        <div className="mt-4 flex items-center justify-between gap-2 border-y border-slate-100 py-2 text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 truncate">
            <LevelIcon className="h-3.5 w-3.5 shrink-0 text-[#071426] dark:text-[#E5C16C]" />
            <span className="truncate">{levelLabel}</span>
          </span>
          <span className="h-3 w-px shrink-0 bg-slate-200 dark:bg-white/15" aria-hidden="true" />
          <span className="inline-flex shrink-0 items-center gap-1">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#071426] dark:text-[#E5C16C]" />
            <span>{durationText}</span>
          </span>
          <span className="hidden h-3 w-px shrink-0 bg-slate-200 sm:inline-block dark:bg-white/15" aria-hidden="true" />
          <span className="hidden truncate text-[10.5px] text-slate-500 sm:inline dark:text-slate-400">
            {formatSummary}
          </span>
        </div>

        {/* Crisp Executive Action Bar */}
        <div className="mt-3.5 flex items-center gap-1.5">
          <Link
            href={`/program/${program.slug}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#082557] px-3.5 text-xs font-extrabold text-white transition hover:bg-[#0B5FA5] dark:bg-[#F7D44C] dark:text-[#082557] dark:hover:bg-white"
          >
            <span>Lihat Silabus</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            title="Tambah ke Keranjang Penawaran"
            aria-label={`Tambah ${program.titleId} ke penawaran`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-[#071426] transition hover:border-[#071426] hover:bg-[#F8FAFC] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#D4A039]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleCompare}
            aria-pressed={isCompared}
            title="Bandingkan program"
            aria-label={`Bandingkan ${program.titleId}`}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition ${
              isCompared
                ? "border-[#071426] bg-[#071426] text-[#E5C16C] dark:border-[#D4A039] dark:bg-[#D4A039] dark:text-[#071426]"
                : "border-slate-300 bg-white text-slate-500 hover:border-[#071426] hover:text-[#071426] dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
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
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition ${
              isSaved
                ? "border-[#D4A039] bg-[#FDF8EC] text-[#9A6E05] dark:bg-[#D4A039]/20 dark:text-[#E5C16C]"
                : "border-slate-300 bg-white text-slate-500 hover:border-[#D4A039] hover:text-[#9A6E05] dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
