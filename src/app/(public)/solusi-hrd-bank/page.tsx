import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  Home,
  Scale,
} from "lucide-react";
import { getSiteSettings } from "@/lib/cms/settings";
import { SECTORAL_TRAINING_BUDGET_MANDATES } from "@/lib/catalog/mandatory-training";
import { SectoralBudgetCalculator } from "@/components/catalog/SectoralBudgetCalculator";
import { HrdSolutionsExplorer } from "@/components/hrd/HrdSolutionsExplorer";
import { HRD_PILLARS, type HrdSolutionCardData } from "@/components/hrd/hrd-solutions-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContextualLeadCta, SeoFaqSection } from "@/components/seo/SeoLeadSection";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  type FaqSchemaItem,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Solusi HRD, Human Capital & Corporate University Bank — 10 Layanan",
  description:
    "Pusat solusi HRD & L&D bank: Training Needs Analysis (TNA), Competency Gap Assessment, Annual Training Plan, Optimasi Budget, Learning Path, In-House Custom & Evaluasi Kirkpatrick.",
  canonicalPath: "/solusi-hrd-bank",
  keywords: [
    "solusi HRD bank",
    "training needs analysis bank",
    "annual training plan bank",
    "corporate university perbankan",
    "competency framework bank",
    "optimasi anggaran training bank",
  ],
});

const HRD_SOLUTIONS_10: HrdSolutionCardData[] = [
  {
    no: "01",
    pillarId: "diagnosa",
    title: "Training Needs Analysis (TNA) Berbasis RBB",
    problem:
      "Usulan pelatihan dari divisi sering bersifat reaktif dan belum terhubung ke sasaran Rencana Bisnis Bank (RBB) maupun temuan audit.",
    approach:
      "Pemetaan kebutuhan pelatihan berbasis KPI unit kerja, perubahan regulasi OJK/BI, dan kesenjangan kompetensi prioritas.",
    stages: [
      "Briefing sasaran RBB & KPI",
      "Kuesioner & wawancara user division",
      "Prioritas program & matriks TNA",
    ],
    stakeholders: "Head of HC, L&D Manager, Kepala Divisi Bisnis & Risiko",
    deliverables: "Dokumen TNA Unit Kerja, Peta Prioritas Program (T/S/R), Rekomendasi Katalog 2027",
    businessValue:
      "Anggaran training fokus pada kesenjangan kompetensi yang berdampak langsung pada target bisnis dan kepatuhan.",
    ctaHref: "/tna",
    ctaLabel: "Isi Formulir TNA Online",
  },
  {
    no: "02",
    pillarId: "diagnosa",
    title: "Competency Gap Assessment",
    problem:
      "Sulit membedakan pegawai yang membutuhkan pelatihan teknis mendasar vs penguatan manajerial lanjutan.",
    approach:
      "Pemetaan level kompetensi aktual terhadap target level jabatan (Level 1 Basic hingga Level 4 Executive).",
    stages: [
      "Penetapan standar level jabatan",
      "Asesmen kesenjangan per fungsi",
      "Rekomendasi Individual Development Plan (IDP)",
    ],
    stakeholders: "Talent Management, HR Business Partner, L&D",
    deliverables: "Laporan Gap Kompetensi per Fungsi, Peta Rekomendasi IDP",
    businessValue:
      "Peserta masuk ke kelas yang tepat sasaran sehingga waktu kerja tidak terbuang untuk materi yang tidak relevan.",
    ctaHref: "/pathway",
    ctaLabel: "Lihat Matriks 13 Fungsi × 4 Level",
  },
  {
    no: "03",
    pillarId: "diagnosa",
    title: "Annual Training Plan & Kalender 12 Bulan",
    problem:
      "Pelaksanaan pelatihan sering menumpuk di akhir tahun karena tidak ada jadwal terstruktur sejak Q1.",
    approach:
      "Penyusunan kalender pembelajaran 12 bulan yang diselaraskan dengan siklus pelaporan, audit, dan batas RBB.",
    stages: [
      "Inventarisasi kebutuhan lintas divisi",
      "Penjadwalan per kuartal & segmen",
      "Review berkala Q1–Q4",
    ],
    stakeholders: "L&D Manager, Corporate University, Divisi Perencanaan Strategis",
    deliverables: "Kalender Pelatihan 12 Bulan, Rencana Batch per Kuartal",
    businessValue:
      "Realisasi pelatihan merata sepanjang tahun dan ketersediaan trainer praktisi lebih terjamin.",
    ctaHref: "/kalender",
    ctaLabel: "Lihat Kalender Perbankan 2027",
  },
  {
    no: "04",
    pillarId: "arsitektur",
    title: "Training Budget Optimization (Efisiensi 6–21%)",
    problem:
      "Pembelian kelas secara ad-hoc membuat biaya per peserta tinggi dan proses pengadaan berulang.",
    approach:
      "Analisis titik impas (breakeven) In-House vs Publik serta konsolidasi ke skema Multi-Batch atau Annual Learning Partnership.",
    stages: [
      "Audit rencana jumlah kelas & peserta",
      "Simulasi breakeven & Learning Credits",
      "Penetapan 1 kontrak kemitraan tahunan",
    ],
    stakeholders: "Head of HR, Procurement / Vendor Management, Finance",
    deliverables: "Simulasi Efisiensi Anggaran, Proposal Annual Learning Partnership",
    businessValue:
      "Efisiensi biaya 6–21% dengan tata kelola administrasi pengadaan yang jauh lebih ringkas.",
    ctaHref: "/harga",
    ctaLabel: "Buka Kalkulator & Paket Kemitraan",
  },
  {
    no: "05",
    pillarId: "arsitektur",
    title: "Learning Path Development (15 Jalur Karier)",
    problem:
      "Pelatihan berjalan parsial tanpa kesinambungan dari staf baru hingga pimpinan cabang/divisi.",
    approach:
      "Penerapan 15 Learning Pathway spesialis yang menghubungkan modul Basic → Intermediate → Advanced → Executive.",
    stages: [
      "Pemilihan fungsi prioritas",
      "Penyesuaian urutan modul & sertifikasi",
      "Rollout bertahap per angkatan",
    ],
    stakeholders: "Corporate University, Talent Development, HRBP",
    deliverables: "Blueprint Jalur Pembelajaran Spesialis, Urutan Kurikulum Multi-Tahap",
    businessValue:
      "Mempercepat kesiapan kaderisasi pejabat kunci (branch manager, credit officer, risk & audit leader).",
    ctaHref: "/pathway",
    ctaLabel: "Jelajahi 15 Learning Pathway",
  },
  {
    no: "06",
    pillarId: "arsitektur",
    title: "Employee Competency Framework",
    problem:
      "Kamus kompetensi dan katalog pelatihan sering terpisah sehingga HRD kesulitan mencocokkan program.",
    approach:
      "Integrasi 6 Kompetensi Inti seluruh pegawai bank dengan Matriks Kompetensi 13 Fungsi × 4 Jenjang Jabatan.",
    stages: [
      "Review struktur jabatan bank",
      "Pemetaan kompetensi inti & teknis",
      "Tautan langsung ke kode program pelatihan",
    ],
    stakeholders: "Organization Development (OD), Head of HC",
    deliverables: "Matriks Kompetensi Terpetakan ke Katalog Program & Flagship",
    businessValue:
      "Mempermudah penyusunan IDP, promosi jabatan, dan pertanggungjawaban pengembangan SDM ke Direksi.",
    ctaHref: "/pathway#matriks-fungsi",
    ctaLabel: "Lihat Competency Matrix",
  },
  {
    no: "07",
    pillarId: "eksekusi",
    title: "Customized In-House Training",
    problem:
      "Materi pelatihan umum sering terlalu normatif dan tidak menyentuh kasus transaksi atau kendala riil bank.",
    approach:
      "Kustomisasi silabus 25 elemen, studi kasus internal, serta fasilitasi oleh praktisi senior sesuai segmen bank.",
    stages: [
      "Intake kebutuhan & topik khusus",
      "Penyusunan draft silabus < 24 jam",
      "Pelaksanaan & debrief hasil kelas",
    ],
    stakeholders: "L&D, Unit Bisnis, Unit Operasional & TI",
    deliverables: "Silabus Kustom 25 Elemen, Workbook & Template Kerja, Laporan Evaluasi",
    businessValue:
      "Peserta langsung membawa alat kerja dan rencana aksi yang dapat diterapkan keesokan harinya.",
    ctaHref: "/in-house-training-perbankan",
    ctaLabel: "Pelajari In-House Training",
  },
  {
    no: "08",
    pillarId: "eksekusi",
    title: "Technical & Regulatory Upskilling (OJK / BI / PDP)",
    problem:
      "Perubahan ketentuan OJK & BI (POJK 17/2026 RBB, CRMS, ICOFR, PTIBU, UU PDP, APU PPT) menuntut kesiapan cepat lintas fungsi.",
    approach:
      "Kurasi program berbasis Radar Regulasi 2027 dan 30 acuan ketentuan/standar resmi perbankan.",
    stages: [
      "Pemetaan dampak regulasi ke unit kerja",
      "Workshop teknis & simulasi kepatuhan",
      "Review kesiapan dokumen/kontrol",
    ],
    stakeholders: "Compliance, Risk Management, Internal Audit, Legal, IT Security",
    deliverables: "Pemahaman Operasional Regulasi, Checklist Kesiapan & Kertas Kerja Kontrol",
    businessValue:
      "Mengurangi risiko temuan pemeriksaan regulator dan memperkuat tata kelola bank.",
    ctaHref: "/regulasi",
    ctaLabel: "Buka Radar Regulasi 2027",
  },
  {
    no: "09",
    pillarId: "dampak",
    title: "Leadership & Managerial Development",
    problem:
      "Staf teknis berprestasi sering kesulitan saat dipromosikan menjadi Supervisor, Branch Manager, atau Kepala Divisi.",
    approach:
      "Program kepemimpinan perbankan berbasis kasus nyata: coaching tim cabang, manajemen kinerja, negosiasi, dan kepemimpinan strategis.",
    stages: [
      "Pemetaan tantangan kepemimpinan per jenjang",
      "Workshop & simulasi coaching",
      "Action plan 30–60–90 hari",
    ],
    stakeholders: "Direksi, Head of HC, Pemimpin Wilayah & Cabang",
    deliverables: "Toolkit Kepemimpinan & Coaching, Action Plan Peningkatan Kinerja Unit",
    businessValue:
      "Meningkatkan efektivitas supervisi cabang, retensi talenta, dan pencapaian target tim.",
    ctaHref: "/academy/leadership-human-capital-professional",
    ctaLabel: "Lihat Program Leadership Academy",
  },
  {
    no: "10",
    pillarId: "dampak",
    title: "Training Effectiveness Evaluation (Kirkpatrick L1–L4)",
    problem:
      "Direksi dan komite anggaran menanyakan bukti hasil pelatihan di luar sekadar daftar hadir dan skor kepuasan.",
    approach:
      "Evaluasi berjenjang dari reaksi & pembelajaran (Level 1–2 di setiap kelas) hingga review penerapan perilaku & KPI 30–60–90 hari (Level 3–4 untuk program strategis).",
    stages: [
      "Pre-test & post-test terukur",
      "Review deliverable & action plan",
      "Sesi follow-up implementasi 30–90 hari",
    ],
    stakeholders: "Head of HC, L&D, Atasan Langsung Peserta, Direksi",
    deliverables: "Laporan Pre/Post-Test, Ringkasan Deliverable Unit, Evaluasi Tindak Lanjut",
    businessValue:
      "Memberikan bukti terukur bagi HRD dalam mengevaluasi efektivitas investasi pengembangan SDM.",
    ctaHref: "/tentang",
    ctaLabel: "Pelajari Model Evaluasi Seraya Institute",
  },
];

const EXECUTIVE_METRICS = [
  {
    value: "10",
    label: "Kapabilitas End-to-End",
    detail: "TNA, arsitektur kompetensi, eksekusi hingga evaluasi L1–L4",
  },
  {
    value: "6–21%",
    label: "Efisiensi Biaya Tahunan",
    detail: "Melalui konsolidasi skema Annual Learning Partnership",
  },
  {
    value: "< 24 Jam",
    label: "Target Draft Silabus",
    detail: "Struktur 25 elemen terstandar untuk kesiapan pengadaan bank",
  },
  {
    value: "13 × 4",
    label: "Matriks Kompetensi",
    detail: "13 fungsi kunci perbankan × 4 jenjang jabatan (Basic–Executive)",
  },
];

const HRD_CENTER_FAQS: FaqSchemaItem[] = [
  {
    question: "Apakah Seraya Institute dapat membantu menyusun rencana pelatihan tahunan dari nol?",
    answer:
      "Ya. Melalui kombinasi formulir TNA 2027, HRD Training Planner, dan sesi diskusi bersama konsultan pembelajaran kami, Seraya Institute membantu memetakan kebutuhan lintas divisi menjadi kalender pelatihan 12 bulan beserta simulasi anggarannya.",
  },
  {
    question: "Bagaimana mekanisme kerja sama untuk tim Procurement & Vendor Management bank?",
    answer:
      "Kami menyediakan dokumen lengkap untuk kebutuhan pengadaan: Katalog Resmi 2027, Silabus 25 Elemen, profil kualifikasi trainer, penawaran resmi terstruktur dengan ketentuan wilayah & PPN yang transparan, serta opsi satu kontrak induk melalui Annual Learning Partnership.",
  },
  {
    question: "Apakah Seraya Institute menjamin kenaikan KPI bisnis setelah pelatihan?",
    answer:
      "Secara profesional, Seraya Institute memisahkan target pembelajaran (kompetensi, deliverable, dan rencana aksi) dari target bisnis yang dipengaruhi banyak faktor operasional bank. Evaluasi dampak dilakukan secara transparan melalui kerangka Kirkpatrick Level 1–4.",
  },
];

export default async function HrdSolutionCenterPage() {
  const [settings, requestHeaders] = await Promise.all([getSiteSettings(), headers()]);
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;

  const schemas = [
    buildBreadcrumbJsonLd(siteUrl, [
      { name: "Beranda", path: "/" },
      { name: "Solusi HRD & Corporate University Bank", path: "/solusi-hrd-bank" },
    ]),
    buildServiceJsonLd({
      siteUrl,
      name: "HRD & Corporate University Solution Center untuk Perbankan",
      description:
        "10 solusi strategis pengembangan SDM bank: TNA, Competency Gap Assessment, Annual Training Plan, Budget Optimization, Learning Path, In-House Custom, dan Evaluasi Kirkpatrick.",
      path: "/solusi-hrd-bank",
      serviceType: "Banking Human Capital & Learning Development Advisory",
      providerName: settings.brand.name,
      catalogItems: HRD_SOLUTIONS_10.map((s) => s.title),
    }),
    buildFaqJsonLd(HRD_CENTER_FAQS),
  ];

  return (
    <div className="bg-[var(--surface)]">
      <JsonLd data={schemas} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. EXECUTIVE HERO BAND (Big 4 Institutional Navy Split Layout)    */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061830] text-white">
        {/* Crisp top gold hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#A8843E] via-[#E2C78E] to-[#A8843E]"
        />
        {/* Subtle architectural drafting grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Soft directional navy spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 88% 18%, rgba(27,75,138,0.42), transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20">
          {/* Minimal Integrated Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs text-slate-300/80">
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-[#E2C78E]">
              <Home className="h-3.5 w-3.5" />
              <span>Beranda</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-semibold text-white">Solusi HRD &amp; Corporate University Bank</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            {/* Left Column: Editorial Headline & Action Hierarchy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#E2C78E]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E2C78E]">
                  Banking Human Capital Practice
                </span>
              </div>

              <h1 className="mt-4 font-editorial text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Solusi Pengembangan SDM untuk{" "}
                <span className="italic text-[#E2C78E]">HRD, L&amp;D &amp; Corporate University</span>{" "}
                Bank
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200/85 sm:text-base">
                Dirancang khusus untuk Head of Human Capital, L&amp;D Manager, HRBP, dan
                Procurement perbankan—menyatukan pemetaan TNA berbasis RBB, optimalisasi anggaran
                tahunan, eksekusi kelas kustom, dan evaluasi dampak pasca kelas.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/hrd-planner"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#E2C78E] px-5 text-sm font-bold text-[#061830] transition hover:bg-white"
                >
                  <Compass className="h-4 w-4" />
                  Gunakan HRD Training Planner
                </Link>
                <Link
                  href="/tna"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/30 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:border-[#E2C78E] hover:bg-white/10"
                >
                  <ClipboardCheck className="h-4 w-4 text-[#E2C78E]" />
                  Isi TNA Form / RFQ 2027
                </Link>
                <Link
                  href="/dokumen"
                  className="inline-flex min-h-[46px] items-center gap-2 px-2 text-sm font-semibold text-slate-200 underline decoration-white/30 underline-offset-4 transition hover:text-[#E2C78E] hover:decoration-[#E2C78E]"
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#E2C78E]" />
                  Unduh Paket Katalog &amp; Template HRD
                </Link>
              </div>
            </div>

            {/* Right Column: Big 4 Executive Summary Dossier */}
            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E2C78E]">
                    Executive Brief
                  </span>
                  <span className="font-mono text-[10.5px] tracking-wider text-slate-300/75">
                    KATALOG 2027
                  </span>
                </div>

                <dl className="divide-y divide-white/10">
                  {EXECUTIVE_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="grid grid-cols-12 items-baseline gap-3 py-3.5 first:pt-4 last:pb-0"
                    >
                      <dt className="col-span-4 font-editorial text-2xl font-semibold text-white tabular-nums sm:text-[26px]">
                        {metric.value}
                      </dt>
                      <dd className="col-span-8">
                        <p className="text-xs font-bold text-white">{metric.label}</p>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-slate-300/80">
                          {metric.detail}
                        </p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. 4-STAGE STRATEGIC VALUE CHAIN (Editorial Joined Strip)         */}
      {/* ================================================================= */}
      <section
        aria-label="Rantai nilai 4 pilar solusi HRD"
        className="border-b border-[var(--border-strong)] bg-[var(--card-bg)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HRD_PILLARS.map((pillar, idx) => (
              <a
                key={pillar.id}
                href="#portofolio-solusi"
                className={`group flex flex-col justify-between py-6 transition hover:bg-[var(--surface)]/70 ${
                  idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"
                } sm:px-4 lg:first:pl-0 lg:last:pr-0`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A8843E]">
                      Tahap {pillar.numeral}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
                      {pillar.range}
                    </span>
                  </div>
                  <h2 className="mt-2 font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--royal)]">
                    {pillar.label}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pillar.summary}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-[2px] w-10 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: pillar.accentHex }}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. INTERACTIVE 10 SOLUTIONS EXPLORER (Dossier / Matrix Switcher)  */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <HrdSolutionsExplorer solutions={HRD_SOLUTIONS_10} />

        {/* =============================================================== */}
        {/* 4. EXHIBIT 01 — REGULATORY BUDGET MANDATES (Big 4 Data Exhibit) */}
        {/* =============================================================== */}
        <section
          aria-labelledby="exhibit-ojk-heading"
          className="mt-16 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)]"
        >
          <div className="h-[3px] w-full bg-[#0B1F3A]" aria-hidden="true" />

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-strong)] pb-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#A8843E]">
                  <Scale className="h-3.5 w-3.5" />
                  Exhibit 01 · Acuan Regulasi Anggaran SDM OJK
                </span>
                <h2
                  id="exhibit-ojk-heading"
                  className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  Kewajiban Minimum Dana Pendidikan &amp; Pelatihan Bank dan LJK
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  Selain kewajiban pelatihan tahunan dan berkala, OJK menetapkan porsi minimum
                  anggaran pengembangan kualitas SDM lintas sektor sebagai dasar penyusunan rencana
                  pembelajaran tahunan dan RBB.
                </p>
              </div>
              <Link
                href="/regulasi#pelatihan-tahunan"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white lg:self-auto"
              >
                Lihat Matriks Wajib Tahunan OJK &amp; BI
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Joined Hairline Data Strip — Economist / McKinsey Exhibit Style */}
            <div className="mt-6 grid divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--surface)]/55 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {SECTORAL_TRAINING_BUDGET_MANDATES.map((item) => (
                <div key={item.sector} className="flex flex-col justify-between p-5">
                  <div>
                    <p className="font-editorial text-4xl font-semibold leading-none text-[#0B1F3A] tabular-nums dark:text-[#E2C78E]">
                      {item.percentage}
                    </p>
                    <h3 className="mt-3 font-sans text-sm font-bold text-[var(--text-primary)]">
                      {item.sector}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Basis: {item.basis}
                    </p>
                    {item.note && (
                      <p className="mt-2 text-[11px] italic leading-relaxed text-[var(--text-secondary)]">
                        {item.note}
                      </p>
                    )}
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 border-t border-[var(--border-subtle)] pt-3 text-xs font-bold text-[#A8843E] underline underline-offset-2 transition hover:text-[#0B1F3A] dark:text-[#E2C78E]"
                  >
                    {item.regulation}
                  </a>
                </div>
              ))}
            </div>

            <SectoralBudgetCalculator />

            <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
              Catatan metodologi: Penelusuran regulasi per 24 November 2026 dan bukan inventaris
              lengkap seluruh ketentuan sektoral. Sebelum digunakan dalam perencanaan resmi,
              validasikan kembali terhadap izin usaha dan ketentuan pelaksanaan masing-masing
              institusi.
            </p>
          </div>
        </section>

        <ContextualLeadCta
          eyebrow="KONSULTASI STRATEGIS HRD & PROCUREMENT"
          title="Jadwalkan Diskusi 30 Menit untuk Rencana Kompetensi & Anggaran Bank Anda"
          description="Tim konsultan Seraya Institute membantu menyusun peta TNA, rekomendasi program prioritas, serta simulasi paket Annual Learning Partnership."
          whatsappNumber={settings.contact.whatsappNumber}
          whatsappMessage={`Halo Tim ${settings.brand.name}, kami dari Divisi HRD/L&D ingin mendiskusikan solusi pengembangan kompetensi SDM bank kami.`}
          primaryHref="/hrd-planner"
          primaryLabel="Mulai HRD Training Planner"
          secondaryHref="/tna?tab=rfq"
          secondaryLabel="Ajukan Proposal (RFQ)"
        />
      </section>

      <SeoFaqSection
        title="Pertanyaan Umum Tim HRD & Procurement Bank"
        items={HRD_CENTER_FAQS}
        ctaHref="/hrd-planner"
        ctaLabel="Buka HRD Training Planner"
      />
    </div>
  );
}
