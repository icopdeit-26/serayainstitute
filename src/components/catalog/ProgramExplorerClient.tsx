"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Cog,
  Landmark,
  Laptop,
  LayoutGrid,
  List,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Users,
  X,
} from "lucide-react";
import type { PublicProgramCardDTO } from "@/lib/catalog/queries";
import { CATALOG_CATEGORIES } from "@/lib/catalog/categories";
import { useApp } from "@/components/providers/AppProviders";
import { Modal } from "@/components/shared/Modal";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ProgramCard } from "./ProgramCard";

interface Facets {
  academies: Array<{
    code: string;
    slug: string;
    nameId: string;
    shortName: string;
    colorHex: string;
    _count: { programs: number };
  }>;
  segments: Array<{ slug: string; nameId: string; status: string }>;
  regulations: Array<{ code: string; title: string }>;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "bisnis-sales": BarChart3,
  operasional: Cog,
  "grc-risiko": ShieldCheck,
  "pengembangan-sdm": Users,
  "customer-experience": Star,
  "digital-teknologi": Laptop,
};

const LEVEL_OPTIONS = [
  { value: "BASIC", badge: "Basic", sub: "Pemula", dot: "bg-teal-600" },
  { value: "INTERMEDIATE", badge: "Intermediate", sub: "Menengah", dot: "bg-[#0B5FA5]" },
  { value: "ADVANCED", badge: "Advanced", sub: "Lanjutan", dot: "bg-indigo-600" },
  { value: "EXECUTIVE", badge: "Executive", sub: "Pimpinan", dot: "bg-[#D4A039]" },
];

const FORMAT_OPTIONS = [
  { value: "PUBLIC", label: "In-Class / Tatap Muka" },
  { value: "ONLINE", label: "Virtual / Live Online" },
  { value: "HYBRID", label: "Blended Learning" },
  { value: "INHOUSE", label: "In-House / Customized" },
];

const DURATION_OPTIONS = [
  { value: "lte1", label: "≤ 1 Hari" },
  { value: "2", label: "2 Hari" },
  { value: "3to5", label: "3 – 5 Hari" },
  { value: "gt5", label: "> 5 Hari" },
];

const REGULATORY_FILTER_OPTIONS = [
  {
    value: "annual",
    label: "Wajib Tahunan",
    dotClass: "bg-rose-700",
    activeClass: "border-[#071426] bg-[#071426] text-white dark:border-[#D4A039] dark:bg-[#D4A039] dark:text-[#071426]",
  },
  {
    value: "supporting",
    label: "Mendukung Program Tahunan",
    dotClass: "bg-amber-500",
    activeClass: "border-[#071426] bg-[#071426] text-white dark:border-[#D4A039] dark:bg-[#D4A039] dark:text-[#071426]",
  },
  {
    value: "bi",
    label: "Ketentuan BI",
    dotClass: "bg-indigo-700",
    activeClass: "border-[#071426] bg-[#071426] text-white dark:border-[#D4A039] dark:bg-[#D4A039] dark:text-[#071426]",
  },
];

function parseListParam(val: string | null): string[] {
  if (!val) return [];
  return val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildPaginationPages(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  if (current <= 4) {
    pages.push(2, 3, 4, 5, "ellipsis", total);
  } else if (current >= total - 3) {
    pages.push("ellipsis", total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push("ellipsis", current - 1, current, current + 1, "ellipsis", total);
  }
  return pages;
}

export function ProgramExplorerClient({
  initialItems,
  total,
  page,
  totalPages,
  facets,
  allowPriceSort,
  publishedTotal,
}: {
  initialItems: PublicProgramCardDTO[];
  total: number;
  page: number;
  totalPages: number;
  facets: Facets;
  allowPriceSort: boolean;
  publishedTotal?: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { savedPrograms, toggleSaved, locale, settings } = useApp();
  const isEn = locale === "en";

  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const activeQuery = searchParams.get("q") ?? "";
  const requestedTopic = activeQuery.trim().slice(0, 220);
  const customTopicHref = requestedTopic
    ? `/request-tema?${new URLSearchParams({ topic: requestedTopic }).toString()}#custom-topic-form`
    : "/request-tema#custom-topic-form";
  const focusSearch = searchParams.get("focus") === "search";

  useEffect(() => {
    if (focusSearch) searchInput.current?.focus();
  }, [focusSearch]);

  const selectedCategories = parseListParam(searchParams.get("category"));
  const selectedLevels = parseListParam(searchParams.get("level"));
  const selectedFormats = parseListParam(searchParams.get("format"));
  const selectedDurations = parseListParam(searchParams.get("duration"));
  const activeAcademy = searchParams.get("academy") || "";
  const activeSegment = searchParams.get("segment") || "";
  const activeRegulation = searchParams.get("regulation") || "";
  const activeFlagship = searchParams.get("flagship") || "";
  const activeRequirement = searchParams.get("mandatory");
  const requestedSort = searchParams.get("sort");
  const activeSort = !allowPriceSort && requestedSort?.startsWith("price_") ? "relevance" : requestedSort || "relevance";

  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya butuh rekomendasi program training yang tepat dari Katalog 2027.`
  );

  const categoryCounts = useMemo(() => {
    const academyMap = new Map(
      facets.academies.map((a) => [a.code.toUpperCase(), a._count.programs])
    );
    const counts: Record<string, number> = {};
    for (const cat of CATALOG_CATEGORIES) {
      counts[cat.key] = cat.academyCodes.reduce(
        (sum, code) => sum + (academyMap.get(code) ?? 0),
        0
      );
    }
    return counts;
  }, [facets.academies]);

  const totalCatalogCount =
    publishedTotal ?? facets.academies.reduce((sum, a) => sum + a._count.programs, 0);

  function updateParam(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("focus");
    for (const [k, v] of Object.entries(updates)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.push(qs ? `/program?${qs}` : "/program");
  }

  function toggleMultiParam(key: string, value: string, currentList: string[]) {
    const exists = currentList.includes(value);
    const nextList = exists
      ? currentList.filter((item) => item !== value)
      : [...currentList, value];
    updateParam({
      [key]: nextList.length > 0 ? nextList.join(",") : null,
      ...(key === "category" ? { academy: null } : {}),
    });
  }

  function selectSingleCategoryTab(catKey: string | null) {
    updateParam({
      category: catKey,
      academy: null,
    });
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = searchInput.current?.value.trim() || "";
    if (searchInput.current) searchInput.current.value = query;
    updateParam({ q: query || null });
  }

  function clearAll() {
    if (searchInput.current) searchInput.current.value = "";
    router.push("/program");
  }

  const activeFilterCount =
    selectedCategories.length +
    selectedLevels.length +
    selectedFormats.length +
    selectedDurations.length +
    (activeAcademy ? 1 : 0) +
    (activeSegment ? 1 : 0) +
    (activeRegulation ? 1 : 0) +
    (activeFlagship ? 1 : 0) +
    (activeRequirement ? 1 : 0) +
    (searchParams.get("q") ? 1 : 0);

  const hasFilters = activeFilterCount > 0;
  const isAllTabActive = selectedCategories.length === 0 && !activeAcademy;
  const paginationItems = buildPaginationPages(page, totalPages);

  return (
    <div className="bg-[#F8FAFC] pb-16 dark:bg-[#07101D]">
      {/* ================================================================= */}
      {/* 1. ANCHORED BIG 4 PRACTICE NAVIGATION BAR                         */}
      {/* ================================================================= */}
      <div className="border-b border-slate-200/90 bg-[#F8FBFF] dark:border-white/10 dark:bg-[#0B172B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Pilih Practice Area"
            className="no-scrollbar -mx-4 flex items-stretch gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {/* Tab 1: Semua Practice */}
            <button
              type="button"
              role="tab"
              aria-selected={isAllTabActive}
              onClick={() => selectSingleCategoryTab(null)}
              className={`group relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-[3px] px-3.5 py-4 text-xs font-extrabold transition ${
                isAllTabActive
                  ? "border-[#0B5FA5] text-[#082557] dark:border-[#F7D44C] dark:text-white"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-[#082557] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Landmark
                className={`h-4 w-4 shrink-0 ${
                  isAllTabActive ? "text-[#0B5FA5] dark:text-[#F7D44C]" : "text-slate-400 group-hover:text-[#082557] dark:group-hover:text-white"
                }`}
              />
              <span>Semua Program</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                  isAllTabActive
                    ? "bg-[#082557] text-[#F7D44C] dark:bg-[#F7D44C] dark:text-[#082557]"
                    : "bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                }`}
              >
                {totalCatalogCount}
              </span>
            </button>

            {/* Tabs 2–7: 6 Banking Practice Areas */}
            {CATALOG_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.key] ?? Landmark;
              const isActive =
                selectedCategories.length === 1 && selectedCategories[0] === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectSingleCategoryTab(isActive ? null : cat.key)}
                  className={`group relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-[3px] px-3.5 py-4 text-xs font-extrabold transition ${
                    isActive
                      ? "border-[#0B5FA5] text-[#082557] dark:border-[#F7D44C] dark:text-white"
                      : "border-transparent text-slate-500 hover:border-slate-300 hover:text-[#082557] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#0B5FA5] dark:text-[#F7D44C]" : "text-slate-400 group-hover:text-[#082557] dark:group-hover:text-white"
                    }`}
                  />
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                      isActive
                        ? "bg-[#082557] text-[#F7D44C] dark:bg-[#F7D44C] dark:text-[#082557]"
                        : "bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    {categoryCounts[cat.key] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. EXECUTIVE SEARCH & REFINED REGULATORY FILTER BAR               */}
      {/* ================================================================= */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(8,37,87,0.14)] sm:p-5 dark:border-white/10 dark:bg-[#0E1C33]">
          <form onSubmit={handleSearch} className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                id="catalog-search"
                key={activeQuery}
                ref={searchInput}
                defaultValue={activeQuery}
                maxLength={120}
                aria-label="Cari program pelatihan"
                placeholder="Cari judul program, kode regulasi, atau topik (mis. POJK 17/2026, LCR, APU-PPT, AI)..."
                className="h-11 w-full scroll-mt-24 rounded-full border border-slate-300 bg-[#F8FBFF] pl-11 pr-4 text-sm text-[#082557] placeholder:text-slate-400 transition focus:border-[#0B5FA5] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#091527] dark:text-white dark:focus:border-[#F7D44C]"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="h-11 flex-1 rounded-full bg-[#082557] px-7 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B5FA5] sm:flex-none dark:bg-[#F7D44C] dark:text-[#082557] dark:hover:bg-white"
              >
                Cari Program
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="catalog-filters"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-[#082557] lg:hidden dark:border-white/15 dark:bg-[#102038] dark:text-white"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filter
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[#082557] px-1.5 py-0.5 font-mono text-[10px] text-[#F7D44C]">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Disciplined Big 4 Regulatory Compliance Filter Strip */}
          <div
            role="group"
            aria-label="Filter kebutuhan pelatihan"
            className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-white/10"
          >
            <span className="mr-1 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Kepatuhan Regulasi:
            </span>
            {REGULATORY_FILTER_OPTIONS.map(({ value, label, dotClass, activeClass }) => {
              const selected = activeRequirement === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateParam({ mandatory: selected ? null : value })}
                  className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition ${
                    selected
                      ? activeClass
                      : "border-slate-200 bg-[#F8FBFF] text-[#082557] hover:border-[#0B5FA5]/45 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${selected ? "bg-[#F7D44C]" : dotClass}`}
                  />
                  <span>{label}</span>
                  {selected && <X className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 3. MAIN SPLIT: PRECISION FILTER SIDEBAR + EXECUTIVE CATALOG GRID  */}
      {/* ================================================================= */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* LEFT SIDEBAR */}
          <aside
            id="catalog-filters"
            aria-label="Filter Program"
            className={`space-y-5 lg:col-span-3 ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            {/* Precision Filter Ledger */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(8,37,87,0.12)] dark:border-white/10 dark:bg-[#0E1C33]">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-[#071426] dark:text-white">
                    Filter Katalog
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="rounded bg-[#071426] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#E5C16C]">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={!hasFilters}
                  className="text-xs font-semibold text-[#0B5FA5] transition hover:underline disabled:opacity-35 dark:text-[#93C5FD]"
                >
                  Reset
                </button>
              </div>

              {/* Practice Area */}
              <div className="mt-4">
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Practice Area
                </h3>
                <div className="mt-2.5 space-y-2">
                  {CATALOG_CATEGORIES.map((cat) => {
                    const checked = selectedCategories.includes(cat.key);
                    return (
                      <label
                        key={cat.key}
                        className="flex cursor-pointer items-center justify-between gap-2 text-xs text-slate-700 hover:text-[#071426] dark:text-slate-300"
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleMultiParam("category", cat.key, selectedCategories)
                            }
                            className="h-4 w-4 rounded-xs border-slate-300 accent-[#071426]"
                          />
                          <span className={checked ? "font-bold text-[#071426] dark:text-white" : ""}>
                            {cat.label}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-slate-400">
                          {categoryCounts[cat.key] ?? 0}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Level Kompetensi */}
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/10">
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Level Kompetensi
                </h3>
                <div className="mt-2.5 space-y-2">
                  {LEVEL_OPTIONS.map((lvl) => {
                    const checked = selectedLevels.includes(lvl.value);
                    return (
                      <label
                        key={lvl.value}
                        className="flex cursor-pointer items-center justify-between gap-2 text-xs text-slate-700 hover:text-[#071426] dark:text-slate-300"
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleMultiParam("level", lvl.value, selectedLevels)
                            }
                            className="h-4 w-4 rounded-xs border-slate-300 accent-[#071426]"
                          />
                          <span className={`h-2 w-2 rounded-full ${lvl.dot}`} aria-hidden="true" />
                          <span className={checked ? "font-bold text-[#071426] dark:text-white" : ""}>
                            {lvl.badge}
                          </span>
                        </span>
                        <span className="text-[11px] text-slate-400">{lvl.sub}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Format Pelaksanaan */}
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/10">
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Format Pelaksanaan
                </h3>
                <div className="mt-2.5 space-y-2">
                  {FORMAT_OPTIONS.map((fmt) => {
                    const checked = selectedFormats.includes(fmt.value);
                    return (
                      <label
                        key={fmt.value}
                        className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700 hover:text-[#071426] dark:text-slate-300"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleMultiParam("format", fmt.value, selectedFormats)
                          }
                          className="h-4 w-4 rounded-xs border-slate-300 accent-[#071426]"
                        />
                        <span className={checked ? "font-bold text-[#071426] dark:text-white" : ""}>
                          {fmt.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Durasi */}
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/10">
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Durasi Program
                </h3>
                <div className="mt-2.5 space-y-2">
                  {DURATION_OPTIONS.map((dur) => {
                    const checked = selectedDurations.includes(dur.value);
                    return (
                      <label
                        key={dur.value}
                        className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700 hover:text-[#071426] dark:text-slate-300"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleMultiParam("duration", dur.value, selectedDurations)
                          }
                          className="h-4 w-4 rounded-xs border-slate-300 accent-[#071426]"
                        />
                        <span className={checked ? "font-bold text-[#071426] dark:text-white" : ""}>
                          {dur.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Big 4 Executive Advisory Desk Card */}
            <div className="overflow-hidden rounded-2xl border border-[#0B5FA5]/30 bg-gradient-to-br from-[#082557] via-[#0B3A75] to-[#0B5FA5] text-white shadow-[0_18px_36px_-16px_rgba(8,37,87,0.4)]">
              <div className="h-[3.5px] w-full bg-[#F5B81A]" />
              <div className="p-5">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F7D44C]">
                  Advisory Desk · HRD &amp; L&amp;D
                </p>
                <h3 className="mt-2 font-sans text-base font-extrabold leading-snug text-white">
                  Butuh Rekomendasi Program Khusus?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Sampaikan profil risiko, RBB, atau target unit Anda. Tim konsultan kami menyiapkan draft silabus &amp; estimasi &lt; 24 jam kerja.
                </p>
                <div className="mt-4 space-y-2">
                  <Link
                    href="/tna?tab=rfq"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#F7D44C] px-4 text-xs font-extrabold text-[#082557] shadow-sm transition hover:bg-white"
                  >
                    Ajukan Proposal (RFQ)
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-bold text-white transition hover:border-white/60 hover:bg-white/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#F7D44C]" />
                    WhatsApp ({settings.contact.consultationPhoneDisplay})
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT RESULTS COLUMN */}
          <div className="lg:col-span-9">
            {/* Results Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/90 pb-3.5 dark:border-white/10">
              <p className="text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                Menampilkan{" "}
                <strong className="font-bold tabular-nums text-[#071426] dark:text-white">
                  {initialItems.length}
                </strong>{" "}
                dari{" "}
                <strong className="font-bold tabular-nums text-[#071426] dark:text-white">
                  {total}
                </strong>{" "}
                program
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSavedOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-[#071426] transition hover:border-[#071426] dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#D4A039]" aria-hidden="true" />
                  Tersimpan ({savedPrograms.length})
                </button>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sort-programs"
                    className="hidden text-xs font-medium text-slate-500 sm:inline dark:text-slate-400"
                  >
                    Urutkan:
                  </label>
                  <select
                    id="sort-programs"
                    value={activeSort}
                    onChange={(e) => updateParam({ sort: e.target.value })}
                    className="h-9 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-[#071426] focus:border-[#071426] focus:outline-none dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                  >
                    <option value="relevance">Paling Relevan</option>
                    {allowPriceSort && <option value="price_asc">Harga Terendah</option>}
                    {allowPriceSort && <option value="price_desc">Harga Tertinggi</option>}
                    <option value="duration_asc">Durasi Tersingkat</option>
                    <option value="newest">Terbaru 2027</option>
                  </select>
                </div>

                <div className="inline-flex overflow-hidden rounded-md border border-slate-300 bg-white dark:border-white/15 dark:bg-[#0E1C33]">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    aria-label="Tampilan grid"
                    aria-pressed={view === "grid"}
                    className={`flex h-9 w-9 items-center justify-center transition ${
                      view === "grid"
                        ? "bg-[#071426] text-white dark:bg-[#D4A039] dark:text-[#071426]"
                        : "text-slate-500 hover:text-[#071426] dark:text-slate-300"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    aria-label="Tampilan daftar"
                    aria-pressed={view === "list"}
                    className={`flex h-9 w-9 items-center justify-center transition ${
                      view === "list"
                        ? "bg-[#071426] text-white dark:bg-[#D4A039] dark:text-[#071426]"
                        : "text-slate-500 hover:text-[#071426] dark:text-slate-300"
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Tags */}
            {(activeAcademy || activeSegment || activeRegulation || searchParams.get("q")) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {searchParams.get("q") && (
                  <button
                    type="button"
                    onClick={() => updateParam({ q: null })}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#071426] hover:border-[#071426]"
                  >
                    Kata kunci: &ldquo;{searchParams.get("q")}&rdquo;
                    <X className="h-3 w-3 text-slate-400" />
                  </button>
                )}
                {activeAcademy && (
                  <button
                    type="button"
                    onClick={() => updateParam({ academy: null })}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#071426] hover:border-[#071426]"
                  >
                    Academy: {activeAcademy}
                    <X className="h-3 w-3 text-slate-400" />
                  </button>
                )}
                {activeSegment && (
                  <button
                    type="button"
                    onClick={() => updateParam({ segment: null })}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#071426] hover:border-[#071426]"
                  >
                    Segmen: {activeSegment}
                    <X className="h-3 w-3 text-slate-400" />
                  </button>
                )}
                {activeRegulation && (
                  <button
                    type="button"
                    onClick={() => updateParam({ regulation: null })}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#071426] hover:border-[#071426]"
                  >
                    Regulasi: {activeRegulation}
                    <X className="h-3 w-3 text-slate-400" />
                  </button>
                )}
              </div>
            )}

            {/* Program Cards Grid / Empty State */}
            {initialItems.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white px-5 py-10 text-center shadow-2xs sm:px-10 sm:py-12 dark:border-white/10 dark:bg-[#0E1C33]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4A039]/30 bg-[#D4A039]/10 text-[#C99632]">
                  <Search aria-hidden="true" className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-sans text-lg font-bold text-[#071426] dark:text-white">
                  {isEn ? "Haven't found the right training program?" : "Belum menemukan pelatihan yang sesuai?"}
                </h2>
                <p className="mx-auto mt-2 max-w-md break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {requestedTopic
                    ? (isEn ? <>No programs match &ldquo;{requestedTopic}&rdquo; with your current filters.</> : <>Belum ada program yang sesuai dengan &ldquo;{requestedTopic}&rdquo; pada filter saat ini.</>)
                    : (isEn ? "No programs match your current filters." : "Tidak ada program yang sesuai dengan filter saat ini.")}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isEn
                    ? "Seraya Institute can design a custom syllabus, recommend trainers, and prepare an initial proposal for your institution."
                    : "Seraya Institute siap merancang silabus khusus, merekomendasikan trainer praktisi, dan menyiapkan penawaran awal sesuai kebutuhan institusi Anda."}
                </p>
                <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
                  <Link
                    href={customTopicHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#071426] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#E5C16C] transition hover:bg-[#0B5FA5] hover:text-white"
                  >
                    {isEn ? "Request a Custom Training Topic" : "Ajukan Tema Pelatihan Khusus"}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#071426] transition hover:border-[#071426] dark:border-white/20 dark:text-white"
                  >
                    {isEn ? "Reset All Filters" : "Reset Semua Filter"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div
                  className={
                    view === "grid"
                      ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                      : "flex flex-col gap-4"
                  }
                >
                  {initialItems.map((program) => (
                    <ProgramCard key={program.id} program={program} view={view} />
                  ))}
                </div>

                {/* Numbered Pagination */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Navigasi halaman katalog"
                    className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
                  >
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => updateParam({ page: String(page - 1) })}
                      className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-[#071426] transition hover:border-[#071426] disabled:opacity-40 dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Sebelumnya
                    </button>

                    {paginationItems.map((item, idx) =>
                      item === "ellipsis" ? (
                        <span
                          key={`ellipsis-${idx}`}
                          className="inline-flex h-9 w-8 items-center justify-center text-xs font-bold text-slate-400"
                        >
                          &hellip;
                        </span>
                      ) : (
                        <button
                          key={item}
                          type="button"
                          onClick={() => updateParam({ page: String(item) })}
                          aria-current={item === page ? "page" : undefined}
                          className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-md border px-2.5 font-mono text-xs font-bold transition ${
                            item === page
                              ? "border-[#071426] bg-[#071426] text-[#E5C16C] dark:border-[#D4A039] dark:bg-[#D4A039] dark:text-[#071426]"
                              : "border-slate-300 bg-white text-[#071426] hover:border-[#071426] dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => updateParam({ page: String(page + 1) })}
                      className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-[#071426] transition hover:border-[#071426] disabled:opacity-40 dark:border-white/15 dark:bg-[#0E1C33] dark:text-white"
                    >
                      Berikutnya
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {savedOpen && (
        <Modal label="Program Tersimpan" onClose={() => setSavedOpen(false)} className="grid place-items-center bg-[#071426]/65 p-4 backdrop-blur-xs">
          <div className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-lg border border-slate-200 bg-[var(--card-bg)] p-5 shadow-2xl dark:border-white/15">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-3 dark:border-white/10">
              <h2 className="font-sans text-base font-bold text-[#071426] dark:text-white">
                Program Tersimpan
              </h2>
              <button type="button" aria-label="Tutup program tersimpan" onClick={() => setSavedOpen(false)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-[var(--surface-muted)]">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {savedPrograms.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--text-secondary)]">Gunakan tombol Simpan pada kartu program untuk menambahkannya di sini.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--border-subtle)]">
                {savedPrograms.map((program) => (
                  <li key={program.code} className="flex items-center justify-between gap-3 py-3">
                    <Link href={`/program/${encodeURIComponent(program.slug ?? program.code)}`} onClick={() => setSavedOpen(false)} className="min-w-0 break-words text-sm font-semibold hover:underline">
                      {program.title}
                      {program.title !== program.code && <span className="mt-0.5 block font-mono text-xs text-[var(--text-secondary)]">{program.code}</span>}
                    </Link>
                    <button type="button" aria-label={`Hapus ${program.title} dari tersimpan`} onClick={() => toggleSaved(program)}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-md hover:bg-[var(--surface-muted)]">
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
