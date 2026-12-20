import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/cms/settings";
import { buildWhatsAppUrl } from "@/lib/utils";

const CATALOG_LINKS = [
  { label: "Training Perbankan", href: "/training-perbankan" },
  { label: "In-House Training Bank", href: "/in-house-training-perbankan" },
  { label: "Katalog Program 2027", href: "/program" },
  { label: "Program Flagship", href: "/flagship" },
  { label: "Kalender Pelatihan 2027", href: "/kalender" },
  { label: "Learning Pathway & Matriks", href: "/pathway" },
];

const SERVICE_LINKS = [
  { label: "HRD Training Planner", href: "/hrd-planner" },
  { label: "Solusi HRD & CorpU Bank", href: "/solusi-hrd-bank" },
  { label: "Harga & Annual Partnership", href: "/harga" },
  { label: "Formulir TNA & RFQ Resmi", href: "/tna" },
  { label: "Insight & Resource Center", href: "/insight" },
  { label: "Standar Associate Trainer", href: "/trainer" },
  { label: "Trust Center & Due Diligence", href: "/trust-center" },
];

export async function SiteFooter({ settings }: { settings: SiteSettings }) {
  const phoneDisplay = settings.contact.consultationPhoneDisplay || "0878 8333 6017";
  const emailDisplay = settings.contact.email || "learning@serayainstitute.id";
  const addressDisplay =
    settings.contact.address &&
    settings.contact.address.trim() !== "" &&
    settings.contact.address.trim() !== "Jakarta, Indonesia"
      ? settings.contact.address
      : "Graha Mustika Ratu Lt. 7, Jl. Jend. Gatot Subroto Kav. 74–75, Jakarta Selatan";

  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin berkonsultasi mengenai program training perbankan.`
  );

  const logoFullSrc = settings.brand.logoFullUrl || "/brand/seraya-logo.png";

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface)] pb-24 text-[var(--text-primary)] lg:pb-0 dark:border-white/10 dark:bg-[#071528] dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-7 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          {/* Column 1: Official Seraya Institute Logo + Direct Lead CTA */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center rounded-lg dark:bg-white dark:px-2.5 dark:py-1.5">
              <Image
                src={logoFullSrc}
                alt={`Logo ${settings.brand.name}`}
                width={216}
                height={64}
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>

            <p className="mt-3.5 max-w-sm text-xs leading-relaxed text-[#52627A] sm:mt-4 dark:text-slate-300">
              {settings.brand.positioning}. Academy spesialis dan program pelatihan
              berbasis regulasi OJK &amp; BI, serta Annual Learning Partnership untuk perbankan &amp; LJK Indonesia.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:gap-2.5">
              <Link
                href="/tna?tab=rfq"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0B5FA5] px-4 text-xs font-bold text-white shadow-xs transition hover:bg-[#084B84] sm:min-h-[40px] sm:px-4.5"
              >
                Ajukan Penawaran
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#0F766E]/35 bg-[#0F766E]/10 px-4 text-xs font-bold text-[#0F766E] transition hover:bg-[#0F766E] hover:text-white sm:min-h-[40px] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/10 dark:text-[#5EEAD4]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Mobile Compact Link Accordions (< sm) */}
          <div className="space-y-2.5 sm:hidden">
            <details className="group rounded-2xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 dark:border-white/10 dark:bg-[#102038]">
              <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-xs font-extrabold text-[#082557] [&::-webkit-details-marker]:hidden dark:text-white">
                <span>Katalog 2027</span>
                <ChevronDown className="h-4 w-4 text-[#0B5FA5] transition group-open:rotate-180 dark:text-[#F7D44C]" />
              </summary>
              <ul className="mt-3 space-y-2 border-t border-slate-200/70 pt-3 text-xs font-medium text-[#334663] dark:border-white/10 dark:text-slate-300">
                {CATALOG_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 py-0.5 hover:text-[#0B5FA5]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F5B81A]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <details className="group rounded-2xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 dark:border-white/10 dark:bg-[#102038]">
              <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-xs font-extrabold text-[#082557] [&::-webkit-details-marker]:hidden dark:text-white">
                <span>Layanan &amp; Kemitraan</span>
                <ChevronDown className="h-4 w-4 text-[#0B5FA5] transition group-open:rotate-180 dark:text-[#F7D44C]" />
              </summary>
              <ul className="mt-3 space-y-2 border-t border-slate-200/70 pt-3 text-xs font-medium text-[#334663] dark:border-white/10 dark:text-slate-300">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-2 py-0.5 hover:text-[#0B5FA5]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F5B81A]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* Column 2: Katalog & Program (Tablet & Desktop) */}
          <div className="hidden sm:block lg:col-span-2">
            <h3 className="seraya-heading-bar font-sans text-sm font-extrabold text-[#082557] dark:text-white">
              Katalog 2027
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-[#334663] dark:text-slate-300">
              {CATALOG_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 transition hover:text-[#0B5FA5] dark:hover:text-[#F5B81A]"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F5B81A]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Layanan & Kemitraan (Tablet & Desktop) */}
          <div className="hidden sm:block lg:col-span-3">
            <h3 className="seraya-heading-bar font-sans text-sm font-extrabold text-[#082557] dark:text-white">
              Layanan &amp; Kemitraan
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-[#334663] dark:text-slate-300">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 transition hover:text-[#0B5FA5] dark:hover:text-[#F5B81A]"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F5B81A]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak & Alamat Resmi (NAP Consistency for Local SEO) */}
          <div className="lg:col-span-3">
            <h3 className="seraya-heading-bar font-sans text-sm font-extrabold text-[#082557] dark:text-white">
              Kontak Kami
            </h3>
            <address className="mt-4 not-italic">
              <ul className="space-y-3 text-[13px] leading-relaxed text-[#334663] dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FA5] dark:text-[#F5B81A]" />
                  <span>{addressDisplay}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0B5FA5] dark:text-[#F5B81A]" />
                  <a
                    href={`mailto:${emailDisplay}`}
                    className="font-medium transition hover:text-[#0B5FA5] dark:hover:text-[#F5B81A]"
                  >
                    {emailDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#0B5FA5] dark:text-[#F5B81A]" />
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#082557] transition hover:text-[#0B5FA5] dark:text-white"
                  >
                    {phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#0B5FA5] dark:text-[#F5B81A]" />
                  <span>{settings.contact.operatingHours}</span>
                </li>
              </ul>
            </address>
          </div>
        </div>
      </div>

      {/* BOOST-inspired Solid Brand Blue Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-[#071528] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-white/95">
            &copy; {new Date().getFullYear()}{" "}
            {settings.brand.legalName && settings.brand.legalName !== settings.brand.name
              ? `${settings.brand.name} (${settings.brand.legalName})`
              : settings.brand.name}
            . Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-white/90">
            <Link href="/dokumen" className="transition hover:text-[#F7D44C]">
              Unduh Katalog
            </Link>
            <Link href="/regulasi" className="transition hover:text-[#F7D44C]">
              Regulasi OJK &amp; BI
            </Link>
            <Link href="/tentang" className="transition hover:text-[#F7D44C]">
              Tentang Kami
            </Link>
            <Link href="/kontak" className="transition hover:text-[#F7D44C]">
              Konsultasi
            </Link>
            <Link href="/privasi" className="transition hover:text-[#F7D44C]">
              Kebijakan Privasi (UU PDP)
            </Link>
            <Link href="/terms" className="transition hover:text-[#F7D44C]">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
