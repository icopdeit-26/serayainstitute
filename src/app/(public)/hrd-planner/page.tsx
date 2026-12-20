import type { Metadata } from "next";
import { headers } from "next/headers";
import { ClipboardCheck, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getSiteSettings } from "@/lib/cms/settings";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { HrdTrainingPlannerClient } from "@/components/planner/HrdTrainingPlannerClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "HRD Training Planner — Susun Rencana Pelatihan & Rekomendasi Program Bank",
  description:
    "Alat interaktif untuk HRD, L&D & Corporate University bank: petakan kebutuhan kompetensi, dapatkan rekomendasi dari katalog program 2027, estimasi format/skema, dan ajukan proposal resmi.",
  canonicalPath: "/hrd-planner",
  keywords: [
    "HRD training planner bank",
    "rencana pelatihan karyawan bank",
    "cara membuat training plan bank",
    "rekomendasi program training perbankan",
    "request proposal training bank",
  ],
});

export default async function HrdTrainingPlannerPage() {
  const [academies, programs, settings, requestHeaders] = await Promise.all([
    prisma.academy.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: { sortOrder: "asc" },
      select: {
        code: true,
        shortName: true,
        nameId: true,
        colorHex: true,
        _count: { select: { programs: { where: { status: "PUBLISHED", deletedAt: null } } } },
      },
    }),
    prisma.program.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: [{ isFlagship: "desc" }, { popularityScore: "desc" }, { code: "asc" }],
      select: {
        code: true,
        slug: true,
        titleId: true,
        taglineId: true,
        level: true,
        days: true,
        formats: true,
        objectives: true,
        isFlagship: true,
        popularityScore: true,
        academy: { select: { code: true, shortName: true } },
      },
    }),
    getSiteSettings(),
    headers(),
  ]);

  const academyOptions = academies.map((a) => ({
    code: a.code,
    shortName: a.shortName,
    nameId: a.nameId,
    colorHex: a.colorHex,
    programCount: a._count.programs,
  }));

  const catalogItems = programs.map((p) => ({
    code: p.code,
    slug: p.slug,
    titleId: p.titleId,
    taglineId: p.taglineId,
    level: p.level,
    days: Number(p.days),
    formats: p.formats,
    objectives: p.objectives,
    academyCode: p.academy.code,
    academyShortName: p.academy.shortName,
    isFlagship: p.isFlagship,
    popularityScore: p.popularityScore,
  }));

  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const schemas = [
    buildBreadcrumbJsonLd(siteUrl, [
      { name: "Beranda", path: "/" },
      { name: "Solusi HRD Bank", path: "/solusi-hrd-bank" },
      { name: "HRD Training Planner", path: "/hrd-planner" },
    ]),
    buildServiceJsonLd({
      siteUrl,
      name: "HRD Training Planner — Perencanaan Pelatihan Perbankan 2027",
      description: `Alat perencanaan pelatihan interaktif untuk memilih program dari ${catalogItems.length} program Seraya Institute dan mengajukan permintaan proposal resmi.`,
      path: "/hrd-planner",
      serviceType: "Interactive Banking Training Needs Planner",
      providerName: settings.brand.name,
    }),
  ];

  return (
    <div className="bg-[#F7F9FC] dark:bg-[#07101D]">
      <JsonLd data={schemas} nonce={nonce} />

      {/* ================================================================= */}
      {/* BIG 4 EXECUTIVE ADVISORY DIAGNOSTIC MASTHEAD                      */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pb-10 pt-6 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Solusi HRD Bank", href: "/solusi-hrd-bank" },
              { label: "HRD Training Planner" },
            ]}
          />

          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left 7 Cols: Editorial Positioning */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Interactive Advisory Diagnostic · 3 Langkah Cepat
                  </span>
                </div>

                <h1 className="mt-3.5 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[42px] dark:text-white">
                  HRD Training Planner —{" "}
                  <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">
                    Petakan Kebutuhan &amp; Rekomendasi Program
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                  Bantu Divisi HRD, L&amp;D, dan User Division menyusun ringkasan kebutuhan
                  pelatihan, menemukan program paling relevan dari{" "}
                  <strong className="font-bold text-[#082557] dark:text-white">
                    {catalogItems.length} program Katalog 2027
                  </strong>
                  , serta langsung mengajukan permintaan proposal resmi.
                </p>
              </div>

              {/* 3 Governance Assurance Pillars */}
              <div className="mt-6 grid gap-3 border-t border-slate-200/80 pt-5 text-xs sm:grid-cols-3 dark:border-white/10">
                <div className="flex items-start gap-2">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FA5]" />
                  <div>
                    <p className="font-extrabold text-[#082557] dark:text-white">Katalog Resmi 2027</p>
                    <p className="mt-0.5 text-[11px] text-[#52627A] dark:text-slate-400">
                      {academies.length} Academy · {catalogItems.length} program
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="font-extrabold text-[#082557] dark:text-white">Target &lt; 24 Jam Kerja</p>
                    <p className="mt-0.5 text-[11px] text-[#52627A] dark:text-slate-400">
                      Draft silabus &amp; estimasi awal
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <div>
                    <p className="font-extrabold text-[#082557] dark:text-white">Kepatuhan UU PDP</p>
                    <p className="mt-0.5 text-[11px] text-[#52627A] dark:text-slate-400">
                      UU No. 27 Tahun 2022
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Seraya Navy Diagnostic Output Preview Panel */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#082557] text-white shadow-[0_20px_48px_-20px_rgba(8,37,87,0.4)] dark:border-white/15">
                <div className="border-b border-white/10 px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7D44C]">
                    <Sparkles className="h-3 w-3" /> Output yang Anda Dapatkan
                  </span>
                  <p className="mt-1 text-sm font-extrabold text-white">
                    Ringkasan TNA &amp; Kurasi Program dalam 3 Menit
                  </p>
                </div>

                <div className="divide-y divide-white/10 px-6 py-2">
                  {[
                    {
                      no: "01",
                      title: "Kurasi Program Katalog 2027",
                      desc: "Rekomendasi otomatis sesuai Academy, level, dan sasaran RBB.",
                    },
                    {
                      no: "02",
                      title: "Skema & Estimasi Batch Optimal",
                      desc: "Perbandingan In-House, Online, hingga Annual Learning Partnership.",
                    },
                    {
                      no: "03",
                      title: "Nomor Referensi Proposal Resmi",
                      desc: "Siap ditindaklanjuti konsultan untuk kebutuhan HRD & Procurement.",
                    },
                  ].map((out) => (
                    <div key={out.no} className="flex items-start gap-3.5 py-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/12 font-mono text-[10.5px] font-extrabold text-[#F7D44C]">
                        {out.no}
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-white">{out.title}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">
                          {out.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <HrdTrainingPlannerClient academies={academyOptions} catalog={catalogItems} />
      </section>
    </div>
  );
}
