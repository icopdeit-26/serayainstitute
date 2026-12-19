"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Compass,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import type { NavMenuItem } from "@/lib/cms/settings";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/utils";

export interface HeaderAcademyLink {
  code: string;
  slug: string;
  shortName: string;
  colorHex: string;
  programCount: number;
}

interface HeaderLink {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
}

const SERVICE_LINKS: HeaderLink[] = [
  {
    label: "HRD Training Planner (Interaktif)",
    desc: "Petakan kebutuhan & dapatkan rekomendasi dari katalog program",
    href: "/hrd-planner",
  },
  {
    label: "Solusi HRD & Corporate University",
    desc: "10 solusi TNA, Competency Gap, Training Plan & Evaluasi",
    href: "/solusi-hrd-bank",
  },
  {
    label: "In-House Training Perbankan",
    desc: "Kurikulum custom 25–30 peserta/batch & studi kasus bank",
    href: "/in-house-training-perbankan",
  },
  {
    label: "Solusi per Segmen Institusi",
    desc: "Bank Umum, BPD, Bank Syariah, BPR & Lembaga Keuangan",
    href: "/solusi/bank-umum-bpd",
  },
  {
    label: "Request Tema Khusus",
    desc: "Ajukan topik pelatihan custom — draft silabus < 24 jam",
    href: "/request-tema",
  },
];

const ACADEMY_TOPICS: Record<string, string> = {
  SBG: "Kredit bisnis, CASA & akuisisi nasabah",
  OPX: "Operasional cabang, kliring & efisiensi proses",
  TFB: "ALCO, likuiditas, valas & keuangan bank",
  CSD: "RBB, strategi bisnis & pengembangan korporat",
  GRC: "POJK, manajemen risiko & kepatuhan OJK/BI",
  IAC: "Audit intern, ICOFR & investigasi anti-fraud",
  DTC: "AI perbankan, keamanan siber & PTIBU",
  CXS: "Layanan prima, penanganan keluhan & retensi",
  LHP: "Kepemimpinan, coaching & human capital",
  SBC: "CRMS OJK, TKBI & keuangan berkelanjutan",
  RDG: "Transformasi BPD & sektor pemerintahan",
  ISB: "Akad syariah, tata kelola & bisnis UUS/BUS",
};

const PROGRAM_QUICK_META: Record<
  string,
  {
    titleId: string;
    descId: string;
    badge?: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  "/flagship": {
    titleId: "Program Flagship",
    descId: "15 masterclass prioritas dengan Opsi A/B/C",
    badge: "Unggulan",
    Icon: Award,
  },
  "/kalender": {
    titleId: "Kalender Publik 2027",
    descId: "Jadwal kelas terbuka sepanjang tahun 2027",
    Icon: CalendarDays,
  },
  "/pathway": {
    titleId: "Learning Pathways",
    descId: "Jalur berjenjang Basic hingga Executive",
    Icon: Compass,
  },
  "/training-perbankan": {
    titleId: "Ringkasan Training Bank",
    descId: "Panduan format In-House, Online & Hybrid",
    Icon: BookOpen,
  },
};

const PROGRAM_MENU_PATHS = new Set(["/program", "/training-perbankan", "/flagship", "/kalender", "/pathway"]);
const MOBILE_LINK_CLASS = "flex min-h-[42px] items-center rounded-lg px-3 text-sm font-semibold text-[#0F2342] hover:bg-slate-50 dark:text-white dark:hover:bg-white/5";

type DesktopMenu = "program" | "services";

export function SiteHeader({
  menuItems,
  academies,
}: {
  menuItems: NavMenuItem[];
  academies: HeaderAcademyLink[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { cartItems, setCartOpen, locale, settings } = useApp();
  const [desktopMenu, setDesktopMenu] = useState<{ name: DesktopMenu; pinned: boolean } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const programMenuOpen = desktopMenu?.name === "program";
  const servicesMenuOpen = desktopMenu?.name === "services";
  const catalogLink = menuItems.find((item) => item.href === "/program");
  const programLinks: HeaderLink[] = [
    ...(!menuItems.some(({ href }) => href === "/training-perbankan") ? [
      { label: "Ringkasan Training Perbankan", href: "/training-perbankan" },
    ] : []),
    ...menuItems.filter(({ href }) => href !== "/program" && PROGRAM_MENU_PATHS.has(href)).map(menuLink),
  ];
  const serviceLinks = [
    ...SERVICE_LINKS.filter(({ href }) => !menuItems.some((item) => item.href === href)),
    ...menuItems.filter(({ href }) => !PROGRAM_MENU_PATHS.has(href)).map(menuLink),
  ];

  function menuLink(item: NavMenuItem): HeaderLink {
    return { label: locale === "en" ? item.labelEn : item.labelId, href: item.href, badge: item.badge };
  }

  function desktopMenuHandlers(name: DesktopMenu) {
    return {
      onPointerEnter: (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse") {
          setDesktopMenu((current) => current?.name === name ? current : { name, pinned: false });
        }
      },
      onPointerLeave: (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
          setDesktopMenu((current) => current?.name === name && !current.pinned ? null : current);
        }
      },
      onBlur: (event: React.FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setDesktopMenu((current) => current?.name === name ? null : current);
        }
      },
    };
  }

  function toggleDesktopMenu(name: DesktopMenu) {
    setDesktopMenu((current) => current?.name === name && current.pinned ? null : { name, pinned: true });
  }

  function handleEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return;
    const controls = searchOpen ? "header-search" : mobileOpen ? "header-mobile" : desktopMenu && `header-${desktopMenu.name}`;
    if (!controls) return;
    event.preventDefault();
    setDesktopMenu(null);
    setSearchOpen(false);
    setMobileOpen(false);
    event.currentTarget.querySelector<HTMLButtonElement>(`button[aria-controls="${controls}"]`)?.focus();
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/program?q=${encodeURIComponent(q)}` : "/program");
  };

  const isProgramActive =
    pathname.startsWith("/program") ||
    pathname.startsWith("/training-perbankan") ||
    pathname.startsWith("/academy") ||
    pathname.startsWith("/flagship") ||
    pathname.startsWith("/kalender") ||
    pathname.startsWith("/pathway");

  const isServiceActive =
    pathname.startsWith("/hrd-planner") ||
    pathname.startsWith("/solusi-hrd-bank") ||
    pathname.startsWith("/in-house-training-perbankan") ||
    pathname.startsWith("/tna") ||
    pathname.startsWith("/solusi") ||
    pathname.startsWith("/request-tema") ||
    pathname.startsWith("/harga") ||
    pathname.startsWith("/dokumen");

  const isInsightActive =
    pathname.startsWith("/insight") ||
    pathname.startsWith("/regulasi") ||
    pathname.startsWith("/topik");

  const phoneDisplay = settings.contact.consultationPhoneDisplay || "0878 8333 6017";
  const logoFullSrc = settings.brand.logoFullUrl || "/brand/seraya-logo.png";
  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin berkonsultasi dan meminta rekomendasi program training untuk institusi kami.`
  );

  return (
    <header onKeyDown={handleEscape} className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/98 shadow-[0_2px_14px_-8px_rgba(8,37,87,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-[#081529]/98">
      {/* Main Navigation Row */}
      <div className="relative mx-auto flex h-[62px] max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
        {/* Official Seraya Institute Full Horizontal Logo */}
        <Link href="/" onClick={() => setMobileOpen(false)} className="group flex min-w-0 shrink-0 items-center">
          <span className="inline-flex items-center rounded-lg dark:bg-white dark:px-2.5 dark:py-1">
            <Image
              src={logoFullSrc}
              alt={`Logo ${settings.brand.name}`}
              width={216}
              height={64}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </span>
        </Link>

        {/* Center Navigation: Beranda | Program Training ⌄ | Layanan ⌄ | Tentang Kami | Insight */}
        <nav
          aria-label="Navigasi utama"
          className="hidden h-full items-center gap-1 lg:flex xl:gap-2"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`relative inline-flex h-full items-center px-3 text-[13.5px] font-semibold transition ${
              pathname === "/"
                ? "text-[#0B5FA5] dark:text-white"
                : "text-[#334663] hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Beranda
            {pathname === "/" && (
              <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[#F5B81A]" />
            )}
          </Link>

          {/* Program Training Dropdown */}
          <div
            className="flex h-full items-center"
            {...desktopMenuHandlers("program")}
          >
            <button
              type="button"
              onClick={() => toggleDesktopMenu("program")}
              aria-expanded={programMenuOpen}
              aria-controls="header-program"
              className={`relative inline-flex h-full items-center gap-1 px-3 text-[13.5px] font-semibold transition ${
                isProgramActive
                  ? "text-[#0B5FA5] dark:text-white"
                  : "text-[#334663] hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Program Training
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${programMenuOpen ? "rotate-180" : ""}`}
              />
              {isProgramActive && (
                <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[#F5B81A]" />
              )}
            </button>

            {programMenuOpen && (
              <div id="header-program" className="absolute left-1/2 top-full w-[min(920px,calc(100vw-2rem))] -translate-x-1/2 pt-1.5">
                <div className="max-h-[calc(100dvh-108px)] overflow-y-auto rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-18px_rgba(8,37,87,0.22)] dark:border-white/15 dark:bg-[#0E1E36]">
                  {/* Top Summary & Primary Catalog CTA */}
                  <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 bg-[#F8FBFF] px-6 py-4 dark:border-white/10 dark:bg-[#0A172B]">
                    <div className="seraya-heading-bar">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B5FA5] dark:text-[#F5B81A]">
                        Katalog Program Pelatihan Perbankan 2027
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-bold text-[#082557] dark:text-white">{academies.length} Academy spesialis</span>
                        {" · "}
                        <span className="font-bold text-[#082557] dark:text-white">
                          {academies.reduce((count, academy) => count + academy.programCount, 0)} program terstruktur
                        </span>
                        {" · "}Basic hingga Executive
                      </p>
                    </div>
                    <Link
                      href="/program"
                      onClick={() => setDesktopMenu(null)}
                      className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#0B5FA5] px-5 text-xs font-bold text-white shadow-sm shadow-[#0B5FA5]/25 transition hover:bg-[#082557]"
                    >
                      Jelajahi Semua Program
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Two-Zone Structured Body: 12 Academies (Left) + Guided Shortcuts (Right) */}
                  <div className="grid grid-cols-12 gap-5 p-5">
                    {/* Left 8 Cols: 12 Specialist Academies with Human-Readable Topic Hints */}
                    <div className="col-span-8">
                      <div className="mb-2.5 flex items-center justify-between px-1">
                        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                          Pilih Berdasarkan Bidang &amp; Academy
                        </p>
                        <span className="text-[11px] font-medium text-slate-400">
                          Klik untuk lihat silabus
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        {academies.map((ac) => (
                          <Link
                            key={ac.code}
                            href={`/academy/${ac.slug}`}
                            onClick={() => setDesktopMenu(null)}
                            className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 text-left transition hover:border-[#0B5FA5]/20 hover:bg-[#F4F8FD] dark:hover:border-white/10 dark:hover:bg-white/5"
                          >
                            <span
                              className="mt-0.5 flex h-8 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-extrabold text-white shadow-2xs transition group-hover:scale-105"
                              style={{ backgroundColor: ac.colorHex }}
                            >
                              {ac.code}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="truncate text-[12.5px] font-extrabold text-[#082557] transition group-hover:text-[#0B5FA5] dark:text-white dark:group-hover:text-[#F7D44C]">
                                  {ac.shortName}
                                </p>
                                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600 transition group-hover:bg-[#0B5FA5]/10 group-hover:text-[#0B5FA5] dark:bg-white/10 dark:text-slate-300">
                                  {ac.programCount}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {ACADEMY_TOPICS[ac.code] ?? `${ac.programCount} program terstruktur`}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Right 4 Cols: Guided Shortcuts & Interactive Planner Highlight */}
                    <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F4F8FD] p-3.5 dark:border-white/10 dark:bg-[#0A1628]">
                      <div>
                        <p className="px-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0B5FA5] dark:text-[#F5B81A]">
                          Jalur Cepat
                        </p>
                        <div className="mt-2 space-y-1">
                          {programLinks.map((item) => {
                            const meta = PROGRAM_QUICK_META[item.href];
                            const Icon = meta?.Icon ?? BookOpen;
                            const displayLabel = meta?.titleId ?? item.label;
                            const displayDesc = meta?.descId;
                            const displayBadge = meta?.badge ?? item.badge;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setDesktopMenu(null)}
                                className="group flex items-start gap-2.5 rounded-xl bg-white/80 p-2.5 transition hover:bg-white hover:shadow-xs dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F2FC] text-[#0B5FA5] transition group-hover:bg-[#0B5FA5] group-hover:text-white dark:bg-white/10 dark:text-[#F7D44C]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <p className="truncate text-xs font-extrabold text-[#082557] group-hover:text-[#0B5FA5] dark:text-white">
                                      {displayLabel}
                                    </p>
                                    {displayBadge && (
                                      <span className="shrink-0 rounded-full bg-[#FEF6E0] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#B47B09] dark:bg-[#F7D44C]/20 dark:text-[#F7D44C]">
                                        {displayBadge}
                                      </span>
                                    )}
                                  </div>
                                  {displayDesc && (
                                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                                      {displayDesc}
                                    </p>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Mini Guided Consultation Card */}
                      <div className="mt-3 rounded-xl bg-gradient-to-br from-[#082557] to-[#0B5FA5] p-3.5 text-white">
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#F7D44C]">
                          <Sparkles className="h-3 w-3" />
                          <span>Rekomendasi Cepat</span>
                        </div>
                        <p className="mt-1 text-xs font-bold leading-snug">
                          Bingung pilih program untuk divisi Anda?
                        </p>
                        <Link
                          href="/hrd-planner"
                          onClick={() => setDesktopMenu(null)}
                          className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F7D44C] px-3 py-1.5 text-[11px] font-extrabold text-[#082557] transition hover:bg-white"
                        >
                          Buka HRD Planner
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Layanan Dropdown */}
          <div
            className="relative flex h-full items-center"
            {...desktopMenuHandlers("services")}
          >
            <button
              type="button"
              onClick={() => toggleDesktopMenu("services")}
              aria-expanded={servicesMenuOpen}
              aria-controls="header-services"
              className={`relative inline-flex h-full items-center gap-1 px-3 text-[13.5px] font-semibold transition ${
                isServiceActive
                  ? "text-[#0B5FA5] dark:text-white"
                  : "text-[#334663] hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Layanan
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${servicesMenuOpen ? "rotate-180" : ""}`}
              />
              {isServiceActive && (
                <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[#F5B81A]" />
              )}
            </button>

            {servicesMenuOpen && (
              <div id="header-services" className="absolute left-0 top-full w-[330px] pt-1">
                <div className="max-h-[calc(100dvh-120px)] overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-[#082557]/15 dark:border-white/15 dark:bg-[#0E1E36]">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDesktopMenu(null)}
                      className="block rounded-xl px-3.5 py-2.5 transition hover:bg-[#F4F8FD] dark:hover:bg-white/5"
                    >
                      <p className="text-xs font-bold text-[#082557] dark:text-white">
                        {item.label}{item.badge && <span className="ml-2 text-[#B47B09] dark:text-[#F5B81A]">{item.badge}</span>}
                      </p>
                      {item.desc && <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/tentang"
            aria-current={pathname === "/tentang" ? "page" : undefined}
            className={`relative inline-flex h-full items-center px-3 text-[13.5px] font-semibold transition ${
              pathname.startsWith("/tentang")
                ? "text-[#0B5FA5] dark:text-white"
                : "text-[#334663] hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Tentang Kami
            {pathname.startsWith("/tentang") && (
              <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[#F5B81A]" />
            )}
          </Link>

          <Link
            href="/insight"
            aria-current={pathname === "/insight" ? "page" : undefined}
            className={`relative inline-flex h-full items-center px-3 text-[13.5px] font-semibold transition ${
              isInsightActive
                ? "text-[#0B5FA5] dark:text-white"
                : "text-[#334663] hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Insight
            {isInsightActive && (
              <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[#F5B81A]" />
            )}
          </Link>
        </nav>

        {/* Right Action Cluster: Quote Cart + Search Icon + BOOST Pill CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Daftar penawaran (${cartItems.length} item)`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F4F8FD] text-[#082557] transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F5B81A] px-1 text-[10px] font-extrabold text-[#082557]">
                {cartItems.length}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMobileOpen(false);
              setDesktopMenu(null);
            }}
            aria-label={searchOpen ? "Tutup pencarian program" : "Cari program pelatihan"}
            aria-expanded={searchOpen}
            aria-controls="header-search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#082557] transition hover:bg-[#E8F2FC] hover:text-[#0B5FA5] dark:text-white dark:hover:bg-white/10"
          >
            {searchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
          </button>

          <Link
            href="/tna?tab=rfq"
            className="inline-flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#0B5FA5] px-3.5 text-xs font-bold text-white shadow-sm shadow-[#0B5FA5]/30 transition hover:bg-[#084B84] sm:hidden"
          >
            Proposal
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/kontak"
            className="hidden h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#0B5FA5] px-5 text-[13px] font-bold text-white shadow-sm shadow-[#0B5FA5]/30 transition hover:bg-[#084B84] sm:inline-flex"
          >
            Hubungi Kami
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((v) => !v);
              setSearchOpen(false);
              setDesktopMenu(null);
            }}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="header-mobile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#082557] lg:hidden dark:border-white/15 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Quick Search Dropdown Bar */}
      {searchOpen && (
        <div id="header-search" className="border-t border-slate-200/80 bg-white px-4 py-3 shadow-md dark:border-white/10 dark:bg-[#0E1E36]">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                aria-label="Cari program pelatihan"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari program training, regulasi OJK, sertifikasi, atau topik..."
                autoFocus
                className="h-10 w-full rounded-full border border-slate-300 bg-[#F4F8FD] pl-10 pr-4 text-sm text-[#082557] focus:border-[#0B5FA5] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#091527] dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="h-10 rounded-full bg-[#0B5FA5] px-5 text-xs font-bold text-white transition hover:bg-[#084B84]"
            >
              Cari
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="header-mobile" className="max-h-[calc(100dvh-130px)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden dark:border-white/10 dark:bg-[#0E1E36]">
          <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center gap-2">
            <input
              type="search"
              aria-label="Cari program pelatihan"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari program training..."
              className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#0F2342] dark:border-white/15 dark:bg-[#091527] dark:text-white"
            />
            <button
              type="submit"
              className="h-10 rounded-lg bg-[#0F2342] px-4 text-xs font-bold text-white"
            >
              Cari
            </button>
          </form>

          <nav aria-label="Navigasi utama mobile" className="grid gap-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS} aria-current={pathname === "/" ? "page" : undefined}>
              Beranda
            </Link>
            <details className="group">
              <summary className={`${MOBILE_LINK_CLASS} cursor-pointer justify-between list-none [&::-webkit-details-marker]:hidden`}>
                Program Training
                <ChevronDown className="h-4 w-4 group-open:rotate-180" />
              </summary>
              <div className="ml-3 border-l border-slate-200 pl-2 dark:border-white/10">
                <Link href="/program" onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS}
                  aria-current={pathname === "/program" ? "page" : undefined}>
                  {catalogLink ? menuLink(catalogLink).label : "Lihat Semua Program"}
                </Link>
                {[...programLinks, ...academies.map((academy): HeaderLink => ({ label: academy.shortName, href: `/academy/${academy.slug}` }))].map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS}
                    aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}{item.badge && <span className="ml-2 text-xs text-[#936215] dark:text-[#E2C78E]">{item.badge}</span>}
                  </Link>
                ))}
              </div>
            </details>
            <details className="group">
              <summary className={`${MOBILE_LINK_CLASS} cursor-pointer justify-between list-none [&::-webkit-details-marker]:hidden`}>
                Layanan
                <ChevronDown className="h-4 w-4 group-open:rotate-180" />
              </summary>
              <div className="ml-3 border-l border-slate-200 pl-2 dark:border-white/10">
                {serviceLinks.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS}
                    aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}{item.badge && <span className="ml-2 text-xs text-[#936215] dark:text-[#E2C78E]">{item.badge}</span>}
                  </Link>
                ))}
              </div>
            </details>
            <Link href="/tentang" onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS}
              aria-current={pathname === "/tentang" ? "page" : undefined}>
              Tentang Kami
            </Link>
            <Link href="/insight" onClick={() => setMobileOpen(false)} className={MOBILE_LINK_CLASS}
              aria-current={pathname === "/insight" ? "page" : undefined}>
              Insight
            </Link>
          </nav>

          <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 dark:border-white/10">
            <Link
              href="/tna?tab=rfq"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B5FA5] text-sm font-bold text-white shadow-sm transition hover:bg-[#084B84]"
            >
              Minta Proposal &amp; Estimasi
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0F766E] px-3 text-xs font-bold text-white transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Chat WhatsApp
              </a>
              <a
                href={`tel:${phoneDisplay.replace(/[^\d+]/g, "")}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F8FD] px-3 text-xs font-bold text-[#082557] dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#0B5FA5] dark:text-[#F5B81A]" />
                {phoneDisplay}
              </a>
            </div>
            <p className="pt-1 text-center text-[11px] text-slate-500 dark:text-slate-400">
              Respons tim konsultan &lt; 15 menit (Senin–Jumat, 08.30–17.30 WIB)
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
