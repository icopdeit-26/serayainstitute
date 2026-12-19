import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { Clock, ClipboardList, Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/cms/settings";
import { getServerLocale } from "@/lib/i18n/locale";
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
  const [settings, locale, requestHeaders] = await Promise.all([
    getSiteSettings(),
    getServerLocale(),
    headers(),
  ]);
  const isEn = locale === "en";

  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    isEn
      ? `Hello ${settings.brand.name} Team, I would like to schedule a training consultation or request an official proposal.`
      : `Halo Tim ${settings.brand.name}, saya ingin menjadwalkan konsultasi pelatihan / meminta penawaran resmi.`
  );
  const siteUrl = resolveSiteUrl(settings);
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: "Beranda", path: "/" },
    { name: "Kontak & Konsultasi", path: "/kontak" },
  ]);
  const contactJsonLd = buildContactPageJsonLd(settings, siteUrl);

  return (
    <div>
      <JsonLd data={[breadcrumbJsonLd, contactJsonLd]} nonce={nonce} />
      <section className="border-b border-[var(--border-subtle)] py-12 rti-page-aura">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: isEn ? "Contact & Consultation" : "Kontak & Konsultasi" }]} />
          <span className="inline-flex rounded-full bg-[var(--teal)]/12 px-3 py-1 text-xs font-bold text-[var(--teal)]">
            {isEn
              ? `Response SLA < ${settings.system.leadSlaMinutes} Minutes (Business Hours)`
              : `SLA Respons < ${settings.system.leadSlaMinutes} Menit Jam Kerja`}
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            {isEn
              ? "Contact Our Business & Training Consultation Team"
              : "Hubungi Tim Business & Training Consultation"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {isEn
              ? "Schedule a training needs discussion, in-house proposal, or annual learning partnership simulation with the Seraya Institute advisory team."
              : "Jadwalkan diskusi kebutuhan pelatihan, in-house proposal, atau simulasi paket kemitraan tahunan bersama tim Seraya Institute."}
          </p>
        </div>
      </section>

      <QuickInquiry isEn={isEn} />
      <section id="konsultasi" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* BOOST-inspired Solid Brand Blue Official Channels Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#082557] via-[#0B5FA5] to-[#084B84] p-7 text-white shadow-xl shadow-[#0B5FA5]/20 lg:col-span-7">
            <h2 className="seraya-heading-bar font-sans text-xl font-extrabold text-white">
              {isEn ? `Official Channels — ${settings.brand.name}` : `Saluran Resmi ${settings.brand.name}`}
            </h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#F7D44C]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-white">
                    Business &amp; Training Consultation
                  </p>
                  <a href={`tel:${settings.contact.consultationPhoneDisplay.replace(/[^\d+]/g, "")}`} className="text-white/85 hover:text-[#F7D44C] hover:underline">
                    {settings.contact.consultationPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#F7D44C]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-white">
                    {isEn ? "Official WhatsApp" : "WhatsApp Resmi"}
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#F7D44C] hover:underline"
                  >
                    {settings.contact.whatsappDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#F7D44C]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-white">
                    {isEn ? "Official Email" : "Email Resmi"}
                  </p>
                  <a href={`mailto:${settings.contact.email}`} className="text-white/85 hover:text-[#F7D44C] hover:underline">
                    {settings.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#F7D44C]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-white">
                    {isEn ? "Operating Hours" : "Jam Operasional"}
                  </p>
                  <p className="text-white/85">
                    {isEn ? "Monday–Friday, 08:30–17:30 WIB" : settings.contact.operatingHours}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#F7D44C]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-white">
                    {isEn ? "Address" : "Alamat"}
                  </p>
                  <p className="text-white/85">{settings.contact.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F7D44C] px-6 text-sm font-extrabold text-[#082557] shadow-sm transition hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" />
                {isEn ? "Chat on WhatsApp Now" : "Chat WhatsApp Sekarang"}
              </a>
              <Link
                href="/tna"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#082557] transition hover:bg-[#E8F2FC]"
              >
                <ClipboardList className="h-4 w-4" />
                {isEn ? "TNA Form & RFQ 2027" : "Isi TNA Form / RFQ 2027"}
              </Link>
              <Link
                href="/dokumen"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/50 px-5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <Download className="h-4 w-4" />
                {isEn ? "Download 2027 Catalog" : "Unduh Katalog 2027"}
              </Link>
            </div>
          </div>

          <div className="rti-card flex flex-col items-center justify-center p-7 text-center lg:col-span-5">
            <h2 className="seraya-heading-bar font-sans text-lg font-extrabold text-[#082557] dark:text-white">
              {isEn ? "Scan QR for Quick Consultation" : "Pindai QR untuk Konsultasi Cepat"}
            </h2>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              {isEn
                ? `Connect directly to our official WhatsApp desk or bookmark the ${settings.brand.websiteDomain} catalog.`
                : `Langsung terhubung ke WhatsApp resmi atau simpan tautan katalog ${settings.brand.websiteDomain}.`}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <QrCodeSvg
                value={waUrl}
                size={140}
                label={isEn ? "Official Seraya Institute WhatsApp" : "WhatsApp Resmi Seraya Institute"}
              />
              <QrCodeSvg value={siteUrl} size={140} label={settings.brand.websiteDomain} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
