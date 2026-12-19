"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, ShieldCheck } from "lucide-react";
import { formSubmissionAttempt, type FormSubmissionAttempt } from "@/lib/leads/submission-request";
import { dispatchAnalyticsEvent } from "@/lib/analytics/events";

export function QuickInquiry({ isEn = false }: { isEn?: boolean }) {
  const attempt = useRef<FormSubmissionAttempt | null>(null);
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const fieldClass =
    "mt-1.5 block h-11 w-full rounded-xl border border-slate-300/90 bg-[#F8FBFF] px-3.5 text-sm text-[#082557] placeholder:text-slate-400 transition focus:border-[#0B5FA5] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#091527] dark:text-white dark:focus:border-[#F7D44C]";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = new FormData(event.currentTarget);
    const body = JSON.stringify({
      name: String(form.get("name") ?? ""),
      organization: String(form.get("organization") ?? ""),
      email: String(form.get("email") ?? ""),
      topic: String(form.get("topic") ?? ""),
      pdpConsent: form.get("consent") === "on",
    });
    busy.current = true;
    setPending(true);
    setError("");
    try {
      attempt.current = formSubmissionAttempt(body, attempt.current);
      const response = await fetch("/api/requests/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body,
      });
      const data = await response.json();
      if (!response.ok || !data.ok || typeof data.referenceCode !== "string") {
        setError(
          isEn
            ? "We could not submit your request. Check your details and try again."
            : data.error || "Pengajuan belum berhasil. Silakan coba kembali."
        );
        return;
      }
      setReference(data.referenceCode);
      attempt.current = null;
      dispatchAnalyticsEvent("submit_contact_form", { source: "quick_inquiry" });
    } catch {
      setError(isEn ? "Connection error. Please try again." : "Koneksi gagal. Silakan coba kembali.");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  const nextSteps = [
    {
      no: "01",
      title: "Peninjauan Kebutuhan",
      desc: "Konsultan kami menelaah topik, profil peserta, dan konteks regulasi institusi Anda.",
    },
    {
      no: "02",
      title: "Draft Silabus & Estimasi < 24 Jam",
      desc: "Anda menerima rekomendasi modul 25 elemen beserta kisaran investasi awal.",
    },
    {
      no: "03",
      title: "Penawaran Resmi & Penjadwalan",
      desc: "Finalisasi ruang lingkup, opsi praktisi trainer, dan dokumen untuk procurement.",
    },
  ];

  return (
    <section
      id="quick-inquiry"
      className="scroll-mt-24 border-b border-slate-200/80 bg-[#F7F9FC] py-12 sm:py-16 dark:border-white/10 dark:bg-[#07101D]"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left 5 Cols: Editorial Brief + What Happens Next */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[2.5px] w-7 bg-[#F5B81A]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FA5] dark:text-[#F7D44C]">
              HRD &amp; Learning Desk
            </span>
          </div>

          <h2 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-tight text-[#082557] sm:text-3xl dark:text-white">
            Konsultasikan Kebutuhan Pelatihan Anda
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
            Cukup mulai dengan empat informasi singkat. Tim advisory Seraya Institute akan
            menindaklanjuti kebutuhan Anda tanpa komitmen pembelian.
          </p>

          {/* 3-Step Next Actions Ledger */}
          <div className="mt-6 space-y-3.5 border-t border-slate-200/90 pt-6 dark:border-white/10">
            <p className="font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Alur Tindak Lanjut
            </p>
            {nextSteps.map((st) => (
              <div key={st.no} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#082557] font-mono text-[10px] font-extrabold text-[#F7D44C]">
                  {st.no}
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                    {st.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#52627A] dark:text-slate-400">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Enterprise RFQ Shortcut Card */}
          <Link
            href="/tna?tab=rfq"
            className="group mt-6 flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:border-[#0B5FA5]/40 hover:shadow-sm dark:border-white/10 dark:bg-[#102038]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0B5FA5] dark:bg-white/10 dark:text-[#F7D44C]">
                <ClipboardList className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-[#082557] dark:text-white">
                  Sudah siap untuk pengadaan resmi?
                </p>
                <p className="text-[11px] text-[#52627A] dark:text-slate-400">
                  Buka formulir TNA &amp; Enterprise RFQ 2027
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#0B5FA5] transition group-hover:translate-x-1 dark:text-[#F7D44C]" />
          </Link>
        </div>

        {/* Right 7 Cols: Elevated Big 4 Inquiry Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_46px_-22px_rgba(8,37,87,0.2)] lg:col-span-7 dark:border-white/10 dark:bg-[#102038]">
          <div className="h-[3.5px] w-full bg-gradient-to-r from-[#082557] via-[#0B5FA5] to-[#F5B81A]" />

          <div className="border-b border-slate-200/80 bg-[#F9FBFE] px-6 py-4 sm:px-8 dark:border-white/10 dark:bg-[#0D1A30]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-[#082557] dark:text-white">
                Formulir Konsultasi Cepat
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F766E] dark:bg-teal-500/20 dark:text-teal-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Dilindungi UU PDP 27/2022
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {reference ? (
              <div
                role="status"
                className="rounded-2xl border border-[#0F766E]/25 bg-[#F0FAF8] p-6 text-sm dark:border-teal-500/30 dark:bg-teal-950/30"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
                  <div>
                    <p className="font-extrabold text-[#082557] dark:text-white">
                      Permintaan Konsultasi Berhasil Diterima
                    </p>
                    <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">
                      Nomor referensi Anda:{" "}
                      <span className="rounded bg-white px-2 py-0.5 font-mono font-extrabold text-[#082557] shadow-2xs">
                        {reference}
                      </span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                      Tim konsultan Seraya Institute akan segera menghubungi Anda melalui email
                      perusahaan yang dicantumkan.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit} aria-busy={pending}>
                <label className="text-xs font-extrabold text-[#082557] dark:text-slate-200">
                  Nama Lengkap / PIC
                  <input
                    className={fieldClass}
                    name="name"
                    autoComplete="name"
                    placeholder="Contoh: Budi Santoso"
                    required
                    minLength={2}
                    maxLength={120}
                  />
                </label>

                <label className="text-xs font-extrabold text-[#082557] dark:text-slate-200">
                  Institusi / Bank / LJK
                  <input
                    className={fieldClass}
                    name="organization"
                    autoComplete="organization"
                    placeholder="Contoh: Bank Daerah / Bank Umum"
                    required
                    minLength={2}
                    maxLength={160}
                  />
                </label>

                <label className="text-xs font-extrabold text-[#082557] sm:col-span-2 dark:text-slate-200">
                  Email Aktif Perusahaan
                  <input
                    className={fieldClass}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nama@bankanda.co.id"
                    required
                    maxLength={254}
                  />
                </label>

                <label className="text-xs font-extrabold text-[#082557] sm:col-span-2 dark:text-slate-200">
                  Topik atau Kebutuhan Training
                  <input
                    className={fieldClass}
                    name="topic"
                    placeholder="Mis. POJK 17/2026 RBB, Credit Analysis, AI Banking, atau Annual Partnership"
                    required
                    minLength={5}
                    maxLength={220}
                  />
                </label>

                <label className="mt-1 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-3 text-xs leading-relaxed text-[#475569] sm:col-span-2 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                  <input
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#082557]"
                    type="checkbox"
                    name="consent"
                    required
                  />
                  <span>
                    Saya menyetujui pemrosesan data untuk menindaklanjuti permintaan konsultasi ini
                    sesuai{" "}
                    <Link
                      className="font-bold text-[#0B5FA5] underline dark:text-[#F7D44C]"
                      href="/privasi"
                    >
                      kebijakan privasi
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 sm:col-span-2 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#082557] px-6 text-sm font-extrabold text-white shadow-md shadow-[#082557]/20 transition hover:bg-[#0B5FA5] disabled:opacity-60 sm:col-span-2 dark:bg-[#F7D44C] dark:text-[#082557] dark:hover:bg-white"
                >
                  <span>{pending ? "Mengirim Permintaan..." : "Ajukan Konsultasi Sekarang"}</span>
                  {!pending && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
