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

  const isProgram = pathname.startsWith("/program") || pathname.startsWith("/flagship") || pathname.startsWith("/academy");
  const isRfq = pathname.startsWith("/tna");

  return (
    <nav
      aria-label="Navigasi & aksi cepat mobile"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200/90 bg-white/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(8,37,87,0.18)] backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-[#081529]/98"
    >
      <div className="mx-auto grid max-w-lg grid-cols-[1fr_1fr_1fr_1.35fr] items-center gap-1 px-2 py-1.5">
        <Link
          href="/program"
          aria-current={isProgram ? "page" : undefined}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-bold transition ${
            isProgram
              ? "bg-[#E8F2FC] text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]"
              : "text-[#475569] hover:text-[#0B5FA5] dark:text-slate-300"
          }`}
        >
          <BookOpen className="h-4.5 w-4.5" />
          <span>Program</span>
        </Link>

        <Link
          href="/tna?tab=rfq"
          aria-current={isRfq ? "page" : undefined}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-bold transition ${
            isRfq
              ? "bg-[#E8F2FC] text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]"
              : "text-[#475569] hover:text-[#0B5FA5] dark:text-slate-300"
          }`}
        >
          <FileText className="h-4.5 w-4.5" />
          <span>Proposal</span>
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Keranjang penawaran (${cartItems.length} item)`}
          className="relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-bold text-[#082557] transition hover:bg-[#F4F8FD] dark:text-slate-200 dark:hover:bg-white/5"
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span>Keranjang</span>
          {cartItems.length > 0 && (
            <span className="absolute right-3 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F5B81A] px-1 text-[10px] font-extrabold text-[#082557] shadow-xs">
              {cartItems.length}
            </span>
          )}
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0F766E] px-3 text-xs font-extrabold text-white shadow-md shadow-[#0F766E]/30 transition active:scale-95 hover:brightness-110"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
