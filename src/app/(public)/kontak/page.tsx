import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Clock,
  Compass,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getSiteSettings } from "@/lib/cms/settings";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { QuickInquiry } from "@/components/shared/QuickInquiry";
import { QrCodeSvg } from "@/components/shared/QrCodeSvg";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildContactPageJsonLd } from "@/lib/seo/structured-data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Kontak & Konsultasi Pelatihan Perbankan",
  description:
    "Hubungi tim Business & Training Consultation Seraya Institute di Jakarta Selatan melalui WhatsApp resmi, email, atau jadwalkan diskusi TNA & proposal in-house training bank.",
  canonicalPath: "/kontak",
  keywords: [
    "kontak Seraya Institute",
    "konsultasi training perbankan",
    "nomor WhatsApp Seraya Institute",
    "alamat Seraya Institute Jakarta Selatan",
  ],
});

export default async function ContactPage() {
  const [settings, requestHeaders] = await Promise.all([
    getSiteSettings(),
    headers(),
  ]);

  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin menjadwalkan konsultasi pelatihan / meminta penawaran resmi.`
  );
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: "Beranda", path: "/" },
    { name: "Kontak & Konsultasi", path: "/kontak" },
  ]);
  const contactJsonLd = buildContactPageJsonLd(settings, siteUrl);

  return (
    <div className="bg-white text-[#082557] dark:bg-[#07101D] dark:text-white">
      <JsonLd data={[breadcrumbJsonLd, contactJsonLd]} nonce={nonce} />

      {/* ================================================================= */}
      {/* 1. BIG 4 EXECUTIVE CONTACT & ROUTING MASTHEAD                     */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200/90 bg-white pb-10 pt-6 dark:border-white/10 dark:bg-[#0A1628]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Kontak & Konsultasi" }]} />

          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left 7 Cols: Executive Positioning */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Business &amp; Training Advisory Desk
                  </span>
                </div>

                <h1 className="mt-3.5 font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-[#082557] sm:text-4xl lg:text-[44px] dark:text-white">
                  Hubungi Tim{" "}
                  <span className="text-[#0B5FA5] dark:text-[#7CC4FA]">
                    Konsultasi &amp; Kemitraan
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-[15.5px] dark:text-slate-300">
                  Jadwalkan diskusi kebutuhan pelatihan, penyusunan proposal in-house, atau simulasi
                  paket Annual Learning Partnership bersama tim konsultan Seraya Institute.
                </p>
              </div>

              {/* 3 Direct SLA Assurance Metrics */}
              <div className="mt-6 grid gap-3 border-t border-slate-200/80 pt-5 text-xs sm:grid-cols-3 dark:border-white/10">
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0F766E] dark:text-teal-300">
                    SLA Respons
                  </p>
                  <p className="mt-1 font-extrabold text-[#082557] dark:text-white">
                    &lt; {settings.system.leadSlaMinutes} Menit Jam Kerja
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0B5FA5] dark:text-[#F7D44C]">
                    Draft Proposal
                  </p>
                  <p className="mt-1 font-extrabold text-[#082557] dark:text-white">
                    Target &lt; 24 Jam Kerja
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F7D44C]">
                    Tata Kelola Data
                  </p>
                  <p className="mt-1 font-extrabold text-[#082557] dark:text-white">
                    Patuh UU PDP 27/2022
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Big 4 "How Can We Help?" Direct Routing Panel */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FBFF] p-5 shadow-2xs dark:border-white/10 dark:bg-[#102038]">
                <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                  Pilih Jalur Tercepat
                </p>

                <div className="mt-3 space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#0F766E]/25 bg-white p-3.5 shadow-2xs transition hover:border-[#0F766E] hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F5] text-[#0F766E]">
                        <MessageCircle className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                          Chat WhatsApp Resmi
                        </p>
                        <p className="text-[11px] text-[#52627A] dark:text-slate-400">
                          {settings.contact.whatsappDisplay} · Respons cepat
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F766E] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <Link
                    href="/tna?tab=rfq"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition hover:border-[#0B5FA5] hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F2FC] text-[#0B5FA5]">
                        <ClipboardList className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                          Formulir TNA &amp; RFQ Pengadaan
                        </p>
                        <p className="text-[11px] text-[#52627A] dark:text-slate-400">
                          Untuk penawaran resmi &amp; dokumen procurement
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#0B5FA5] transition group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/hrd-planner"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition hover:border-[#0B5FA5] hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF6E0] text-[#B47B09]">
                        <Compass className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                          HRD Training Planner Interaktif
                        </p>
                        <p className="text-[11px] text-[#52627A] dark:text-slate-400">
                          Kurasi program &amp; skema efisien dalam 3 langkah
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#B47B09] transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. QUICK INQUIRY DESK                                             */}
      {/* ================================================================= */}
      <QuickInquiry />

      {/* ================================================================= */}
      {/* 3. OFFICIAL CHANNELS DIRECTORY & QR CONNECT                       */}
      {/* ================================================================= */}
      <section
        id="konsultasi"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Structured Seraya Navy Official Channels Directory */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B5FA5]/30 bg-gradient-to-br from-[#082557] via-[#0B3A75] to-[#0B5FA5] p-6 text-white shadow-[0_20px_48px_-20px_rgba(8,37,87,0.45)] sm:p-8 lg:col-span-7">
            <div>
              <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#F7D44C]">
                Official Directory
              </span>
              <h2 className="mt-1.5 font-sans text-2xl font-extrabold text-white">
                Saluran Resmi {settings.brand.name}
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[#F7D44C]">
                    <Phone className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      Telepon Konsultasi
                    </span>
                  </div>
                  <a
                    href={`tel:${settings.contact.consultationPhoneDisplay.replace(/[^\d+]/g, "")}`}
                    className="mt-2 block text-sm font-extrabold text-white hover:text-[#F7D44C]"
                  >
                    {settings.contact.consultationPhoneDisplay}
                  </a>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[#F7D44C]">
                    <MessageCircle className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      WhatsApp Resmi
                    </span>
                  </div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm font-extrabold text-[#F7D44C] hover:underline"
                  >
                    {settings.contact.whatsappDisplay}
                  </a>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[#F7D44C]">
                    <Mail className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      Email Resmi
                    </span>
                  </div>
                  <a
                    href={`mailto:${settings.contact.email}`}
                    className="mt-2 block truncate text-sm font-bold text-white hover:text-[#F7D44C]"
                  >
                    {settings.contact.email}
                  </a>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-[#F7D44C]">
                    <Clock className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      Jam Operasional
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">
                    {settings.contact.operatingHours}
                  </p>
                </div>

                <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-[#F7D44C]">
                    <MapPin className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      Kantor Pusat
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-100">
                    {settings.contact.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/15 pt-5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F7D44C] px-6 text-xs font-extrabold text-[#082557] shadow-sm transition hover:bg-white sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WhatsApp Sekarang
              </a>
              <Link
                href="/dokumen"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
              >
                <Download className="h-4 w-4" />
                Unduh Katalog 2027
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Clean Executive QR Connect Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FBFF] p-6 text-center shadow-2xs sm:p-8 lg:col-span-5 dark:border-white/10 dark:bg-[#102038]">
            <div>
              <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0B5FA5] dark:text-[#F7D44C]">
                Direct Mobile Access
              </span>
              <h2 className="mt-1.5 font-sans text-xl font-extrabold text-[#082557] dark:text-white">
                Pindai QR untuk Konsultasi Cepat
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#52627A] dark:text-slate-300">
                Terhubung langsung ke meja konsultasi WhatsApp resmi atau simpan tautan katalog{" "}
                {settings.brand.websiteDomain} di ponsel Anda.
              </p>
            </div>

            <div className="my-6 flex flex-wrap justify-center gap-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs dark:border-white/10 dark:bg-white">
                <QrCodeSvg value={waUrl} size={136} label="WhatsApp Resmi Seraya" />
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs dark:border-white/10 dark:bg-white">
                <QrCodeSvg value={siteUrl} size={136} label={settings.brand.websiteDomain} />
              </div>
            </div>

            <p className="inline-flex items-center justify-center gap-1.5 border-t border-slate-200/80 pt-4 text-[11px] font-semibold text-[#52627A] dark:border-white/10 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
              Kanal resmi terverifikasi · {settings.brand.legalName}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
