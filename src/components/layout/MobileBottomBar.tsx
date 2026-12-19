"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, FileText, MessageCircle, ShoppingBag } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/utils";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { settings, cartItems, setCartOpen } = useApp();
  const waUrl = buildWhatsAppUrl(
    settings.contact.whatsappNumber,
    `Halo Tim ${settings.brand.name}, saya ingin berkonsultasi mengenai program training & penawaran untuk institusi kami.`
  );

  const isProgram =
    pathname.startsWith("/program") ||
    pathname.startsWith("/flagship") ||
    pathname.startsWith("/academy");
  const isRfq = pathname.startsWith("/tna");

  return (
    <nav
      aria-label="Navigasi & aksi cepat mobile"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_-10px_rgba(7,20,38,0.16)] backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-[#071426]/98"
    >
      <div className="mx-auto grid max-w-lg grid-cols-[1fr_1fr_1fr_1.35fr] items-center gap-1.5 px-3 py-2">
        <Link
          href="/program"
          aria-current={isProgram ? "page" : undefined}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10.5px] font-semibold transition ${
            isProgram
              ? "bg-slate-100 font-bold text-[#071426] dark:bg-white/10 dark:text-[#E5C16C]"
              : "text-slate-500 hover:text-[#071426] dark:text-slate-300"
          }`}
        >
          <BookOpen className="h-[18px] w-[18px]" />
          <span>Program</span>
        </Link>

        <Link
          href="/tna?tab=rfq"
          aria-current={isRfq ? "page" : undefined}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10.5px] font-semibold transition ${
            isRfq
              ? "bg-slate-100 font-bold text-[#071426] dark:bg-white/10 dark:text-[#E5C16C]"
              : "text-slate-500 hover:text-[#071426] dark:text-slate-300"
          }`}
        >
          <FileText className="h-[18px] w-[18px]" />
          <span>Proposal</span>
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Keranjang penawaran (${cartItems.length} item)`}
          className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10.5px] font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
        >
          <ShoppingBag className="h-[18px] w-[18px]" />
          <span>Keranjang</span>
          {cartItems.length > 0 && (
            <span className="absolute right-2.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D4A039] px-1 text-[10px] font-extrabold text-[#071426]">
              {cartItems.length}
            </span>
          )}
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 text-xs font-bold text-white shadow-xs transition active:scale-[0.98] hover:brightness-110"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
