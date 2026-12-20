import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getFilterFacets, queryPublicPrograms } from "@/lib/catalog/queries";
import { getSiteSettings } from "@/lib/cms/settings";
import { getPublicPriceMode } from "@/lib/auth/price-access";
import { ProgramExplorerClient } from "@/components/catalog/ProgramExplorerClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from "@/lib/seo/structured-data";
import { buildWhatsAppUrl } from "@/lib/utils";

const FILTER_QUERY_KEYS = [
  "q", "category", "academy", "cluster", "level", "days", "duration",
  "format", "segment", "regulation", "flagship", "lang", "sort", "page", "mandatory",
] as const;

async function getPublishedProgramCount(): Promise<number> {
  try {
    const count = await prisma.program.count({
      where: { status: "PUBLISHED", deletedAt: null },
    });
    return count;
  } catch {
    return 0;
  }
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [sp, totalPrograms] = await Promise.all([searchParams, getPublishedProgramCount()]);
  const hasFacetParams = FILTER_QUERY_KEYS.some((key) => {
    const val = sp[key];
    if (typeof val !== "string" || !val.trim()) return false;
    if (key === "page" && val === "1") return false;
    return true;
  });

  return buildPageMetadata({
    title: `Katalog ${totalPrograms || ""} Program Pelatihan Perbankan 2027 (In-House, Online & Publik)`.replace(/\s+/g, " "),
    description: `Jelajahi ${totalPrograms || "beragam"} program pelatihan perbankan & LJK, termasuk program terkait regulasi OJK/BI dari level Basic hingga Executive. Ajukan konsultasi dan penawaran.`,
    canonicalPath: "/program",
    noIndex: hasFacetParams,
    keywords: [
      "katalog pelatihan perbankan 2027",
      "daftar training perbankan",
      "pelatihan in-house bank",
      "pelatihan regulasi OJK",
      "program kompetensi bank",
    ],
  });
}

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Identifikasi Kebutuhan",
    desc: "Pilih program sesuai gap kompetensi, RBB, dan kewajiban regulasi OJK/BI.",
  },
  {
    step: "02",
    title: "Desain & Kustomisasi",
    desc: "Penyesuaian silabus 25 elemen, studi kasus internal, serta opsi skema In-House/Online.",
  },
  {
    step: "03",
    title: "Pelaksanaan & Simulasi",
    desc: "Difasilitasi praktisi perbankan dengan kertas kerja dan rencana aksi aplikatif.",
  },
  {
    step: "04",
    title: "Evaluasi & Dampak",
    desc: "Laporan pre/post-test Kirkpatrick dan dokumen pertanggungjawaban HRD.",
  },
];

export default async function ProgramExplorerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const pick = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);

  const facetsTask = getFilterFacets();
  const [settings, requestHeaders] = await Promise.all([getSiteSettings(), headers()]);
  const { pricing } = settings;
  const mode = await getPublicPriceMode(pricing);
  const [results, facets] = await Promise.all([
    queryPublicPrograms({
      q: pick("q"),
      mandatory: pick("mandatory"),
      category: pick("category"),
      academy: pick("academy"),
      cluster: pick("cluster"),
      level: pick("level"),
      days: pick("days"),
      duration: pick("duration"),
      format: pick("format"),
      segment: pick("segment"),
      regulation: pick("regulation"),
      flagship: pick("flagship"),
      lang: pick("lang"),
      sort: pick("sort") as
        | "relevance"
        | "popular"
        | "price_asc"
        | "price_desc"
        | "duration_asc"
        | "newest"
        | undefined,
      page: pick("page") ? Number(pick("page")) : 1,
      pageSize: 9,
    }, mode, pricing),
    facetsTask,
  ]);

  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: "Beranda", path: "/" },
    { name: "Katalog Program 2027", path: "/program" },
  ]);
  const publishedCount = await getPublishedProgramCount();
  const itemListJsonLd = buildItemListJsonLd({
    siteUrl,
    name: `Katalog ${publishedCount || ""} Program Pelatihan Perbankan 2027`.replace(/\s+/g, " "),
    description:
      "Daftar program pelatihan perbankan & jasa keuangan Seraya Institute berbasis kebutuhan industri dan regulasi OJK/BI.",
    path: "/program",
    items: results.items.map((p) => ({
      name: `${p.code} — ${p.titleId}`,
      url: `/program/${p.slug}`,
      description: p.taglineId,
    })),
  });

  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin berkonsultasi dan meminta rekomendasi program pelatihan dari Katalog 2027.`
  );

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#07101D]">
      <JsonLd data={[breadcrumbJsonLd, itemListJsonLd]} nonce={nonce} />

      {/* ================================================================= */}
      {/* BIG 4 LIGHT EXECUTIVE EDITORIAL MASTHEAD                          */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pt-6 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#52627A] dark:text-slate-400"
          >
            <Link href="/" className="transition hover:text-[#0B5FA5] dark:hover:text-white">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold text-[#082557] dark:text-slate-200">
              Katalog Program 2027
            </span>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Cols: Authoritative Editorial Positioning */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Practice Catalog · 2027
                  </span>
                </div>

                <h1 className="mt-3.5 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[44px] dark:text-white">
                  Program Pengembangan Kompetensi{" "}
                  <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">Perbankan &amp; LJK</span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                  Kurikulum pelatihan terstruktur yang disusun praktisi perbankan — selaras dengan
                  regulasi OJK &amp; Bank Indonesia serta target kinerja bisnis dari level{" "}
                  <strong className="font-bold text-[#082557] dark:text-white">
                    Basic hingga Executive
                  </strong>
                  .
                </p>
              </div>

              {/* Executive Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/tna?tab=rfq"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#082557] px-6 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B5FA5] sm:text-sm dark:bg-[#F7D44C] dark:text-[#082557]"
                >
                  Ajukan Proposal (RFQ)
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-xs font-bold text-[#082557] shadow-2xs transition hover:border-[#0B5FA5] hover:text-[#0B5FA5] sm:text-sm dark:border-white/20 dark:bg-white/5 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#0B5FA5] dark:text-[#F7D44C]" />
                  Konsultasi Advisory Desk
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Integrated Seraya Navy Executive Curriculum Ledger */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#082557] text-white shadow-[0_20px_50px_-20px_rgba(8,37,87,0.38)] dark:border-white/15">
                <div className="relative h-32 w-full overflow-hidden sm:h-36">
                  <Image
                    src="/brand/executive-boardroom.jpg"
                    alt="Sesi executive advisory & pelatihan perbankan Seraya Institute"
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082557] via-[#082557]/40 to-transparent" />
                  <span className="absolute bottom-3 left-5 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F7D44C]">
                    Executive Curriculum Ledger
                  </span>
                </div>

                <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10">
                  <div className="px-5 py-3.5">
                    <p className="font-sans text-2xl font-extrabold tabular-nums text-[#F7D44C]">
                      {publishedCount || results.total}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-200">
                      Program Terstruktur
                    </p>
                  </div>
                  <div className="px-5 py-3.5">
                    <p className="font-sans text-2xl font-extrabold tabular-nums text-white">
                      {facets.academies.length}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-200">
                      Practice Academies
                    </p>
                  </div>
                  <div className="px-5 py-3.5">
                    <p className="font-sans text-xl font-extrabold text-white">4 Level</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-300">
                      Basic · Inter · Adv · Exec
                    </p>
                  </div>
                  <div className="px-5 py-3.5">
                    <p className="font-sans text-xl font-extrabold text-[#F7D44C]">&lt; 24 Jam</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-300">
                      Draft Silabus &amp; Estimasi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Explorer */}
      <ProgramExplorerClient
        initialItems={results.items}
        total={results.total}
        page={results.page}
        totalPages={results.totalPages}
        facets={facets}
        allowPriceSort={mode === "exact"}
        publishedTotal={publishedCount || results.total}
      />

      {/* Crawlable catalogue pagination, preserving the current filters. */}
      {results.totalPages > 1 && (
        <nav aria-label="Halaman katalog" className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 pb-10 text-xs">
          {[results.page - 1, results.page + 1].filter((page) => page >= 1 && page <= results.totalPages).map((page) => {
            const params = new URLSearchParams();
            for (const key of FILTER_QUERY_KEYS) {
              const value = pick(key);
              if (key !== "page" && value) params.set(key, value);
            }
            if (page > 1) params.set("page", String(page));
            const query = params.toString();
            return (
              <Link
                key={page}
                href={query ? `/program?${query}` : "/program"}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 font-semibold text-[#071426] transition hover:border-[#071426] dark:border-white/15 dark:bg-[#102038] dark:text-white"
              >
                {page < results.page ? "Halaman sebelumnya" : "Halaman berikutnya"}
              </Link>
            );
          })}
        </nav>
      )}

      {/* ================================================================= */}
      {/* BIG 4 ENGAGEMENT METHODOLOGY STRIP                                */}
      {/* ================================================================= */}
      <section
        aria-label="Metodologi Pelaksanaan Pelatihan"
        className="border-t border-white/10 bg-[#082557] py-14 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#F7D44C]">
                Engagement Methodology
              </span>
              <h2 className="mt-1.5 font-sans text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Alur Pelaksanaan Pelatihan Terstandar
              </h2>
            </div>
            <Link
              href="/tna?tab=rfq"
              className="inline-flex h-10 w-fit items-center gap-2 rounded-full bg-[#F7D44C] px-5 text-xs font-extrabold text-[#082557] transition hover:bg-white"
            >
              Mulai Diskusi TNA / RFQ
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-white/20 pt-4 transition hover:border-[#F7D44C]"
              >
                <span className="font-mono text-xs font-extrabold tracking-widest text-[#F7D44C]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-sans text-sm font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
