"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Globe,
  ImageIcon,
  LayoutList,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";

interface BlockItem {
  id: string;
  blockKey: string;
  blockType: string;
  titleId: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface HomeSlideEditable {
  id?: string;
  badgeId: string;
  titleId: string;
  subtitleId: string;
  mediaUrl: string;
  accentHex: string;
  ctaPrimaryJson: { labelId: string; href: string };
  ctaSecondaryJson: { labelId: string; href: string } | null;
  sortOrder: number;
  status: "DRAFT" | "IN_REVIEW" | "PUBLISHED" | "ARCHIVED";
}

export interface CatalogPickerOption {
  kind: "flagship" | "program";
  code: string;
  slug: string;
  titleId: string;
  taglineId: string;
  badgeText: string;
  detailHref: string;
  suggestedMediaUrl: string;
  accentHex: string;
}

export interface HomeSeoEditable {
  titleId: string;
  seoTitle: string;
  seoDescription: string;
}

const SLIDE_IMAGE_PRESETS = [
  { url: "/brand/carousel-slide-01.jpg", label: "Hero · Kolaborasi SDM Bank" },
  { url: "/brand/carousel-slide-02.jpg", label: "Hero · Review RBB & Regulasi" },
  { url: "/brand/carousel-slide-03.jpg", label: "Hero · Kelas In-House Training" },
  { url: "/brand/carousel-slide-04.jpg", label: "Hero · AI, Risiko & Siber Bank" },
  { url: "/brand/hero-banking-team.jpg", label: "Tim Perbankan" },
  { url: "/brand/executive-boardroom.jpg", label: "Executive Boardroom" },
  { url: "/brand/digital-banking-ai.jpg", label: "AI & Digital Banking" },
  { url: "/brand/cat-cyber-digital.jpg", label: "Cybersecurity" },
  { url: "/brand/cat-risk-grc.jpg", label: "GRC & Audit" },
  { url: "/brand/executive-workshop.jpg", label: "Executive Workshop" },
  { url: "/brand/cat-credit-audit.jpg", label: "Kredit & Pembiayaan" },
  { url: "/brand/cat-treasury-finance.jpg", label: "Treasury & ALCO" },
  { url: "/brand/theme-regulation-law.jpg", label: "Regulasi & ESG" },
  { url: "/brand/theme-customer-service.jpg", label: "Customer Experience" },
];

type BuilderTab = "slides" | "blocks" | "seo";

export function HomePageBuilderClient({
  initialBlocks,
  initialSeo,
  initialSlides,
  catalogOptions = [],
  canEdit,
}: {
  initialBlocks: BlockItem[];
  initialSeo: HomeSeoEditable;
  initialSlides: HomeSlideEditable[];
  catalogOptions?: CatalogPickerOption[];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<BuilderTab>("slides");
  const [blocks, setBlocks] = useState(() =>
    initialBlocks.map((block, index) => ({ ...block, sortOrder: index + 1 }))
  );
  const [seo, setSeo] = useState<HomeSeoEditable>(initialSeo);
  const [slides, setSlides] = useState<HomeSlideEditable[]>(initialSlides);
  const [deletedSlideIds, setDeletedSlideIds] = useState<string[]>([]);
  const [catalogFilter, setCatalogFilter] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ success: boolean; text: string } | null>(null);

  const filteredCatalog = useMemo(() => {
    const q = catalogFilter.trim().toLowerCase();
    if (!q) return catalogOptions;
    return catalogOptions.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.titleId.toLowerCase().includes(q) ||
        item.taglineId.toLowerCase().includes(q)
    );
  }, [catalogFilter, catalogOptions]);

  const flagshipOptions = useMemo(
    () => filteredCatalog.filter((o) => o.kind === "flagship"),
    [filteredCatalog]
  );
  const programOptions = useMemo(
    () => filteredCatalog.filter((o) => o.kind === "program"),
    [filteredCatalog]
  );

  function moveBlock(idx: number, dir: -1 | 1) {
    setFeedback(null);
    setBlocks((current) => {
      const target = idx + dir;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next.map((block, index) => ({ ...block, sortOrder: index + 1 }));
    });
  }

  function moveSlide(idx: number, dir: -1 | 1) {
    setFeedback(null);
    setSlides((current) => {
      const target = idx + dir;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next.map((slide, index) => ({ ...slide, sortOrder: index + 1 }));
    });
  }

  function addSlide() {
    if (slides.length >= 12) return;
    setFeedback(null);
    const defaultOption = catalogOptions[0];
    setSlides((prev) => [
      ...prev,
      {
        badgeId: defaultOption?.badgeText ?? "Program Training Unggulan 2027",
        titleId: defaultOption?.titleId ?? "Judul Program Unggulan Baru. Siap untuk Tim Anda.",
        subtitleId:
          defaultOption?.taglineId ??
          "Pelatihan perbankan terkini berbasis studi kasus nyata dan siap dikustomisasi untuk kebutuhan institusi Anda.",
        mediaUrl: defaultOption?.suggestedMediaUrl ?? "/brand/hero-banking-team.jpg",
        accentHex: defaultOption?.accentHex ?? "#0B5FA5",
        ctaPrimaryJson: {
          labelId: "Lihat Detail & Pesan Program",
          href: defaultOption?.detailHref ?? "/flagship",
        },
        ctaSecondaryJson: { labelId: "Ajukan Penawaran (RFQ)", href: "/tna?tab=rfq" },
        sortOrder: prev.length + 1,
        status: "PUBLISHED",
      },
    ]);
  }

  function removeSlide(idx: number) {
    setFeedback(null);
    setSlides((prev) => {
      const removed = prev[idx];
      if (removed?.id) {
        setDeletedSlideIds((ids) => (ids.includes(removed.id!) ? ids : [...ids, removed.id!]));
      }
      return prev
        .filter((_, i) => i !== idx)
        .map((slide, index) => ({ ...slide, sortOrder: index + 1 }));
    });
  }

  function applyCatalogToSlide(idx: number, key: string) {
    if (!key) return;
    const option = catalogOptions.find((o) => `${o.kind}:${o.code}` === key);
    if (!option) return;
    setFeedback(null);
    setSlides((prev) =>
      prev.map((slide, i) =>
        i === idx
          ? {
              ...slide,
              badgeId: option.badgeText,
              titleId: option.titleId,
              subtitleId: option.taglineId,
              mediaUrl: option.suggestedMediaUrl,
              accentHex: option.accentHex,
              ctaPrimaryJson: {
                labelId: "Lihat Detail & Pesan Program",
                href: option.detailHref,
              },
              ctaSecondaryJson: slide.ctaSecondaryJson ?? {
                labelId: "Ajukan Penawaran (RFQ)",
                href: "/tna?tab=rfq",
              },
            }
          : slide
      )
    );
  }

  async function savePayload(body: object, successText: string, clearDeleted = false) {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/pages/home", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ success: false, text: data.error || "Gagal menyimpan perubahan Beranda." });
        return;
      }
      if (clearDeleted) {
        setDeletedSlideIds([]);
      }
      setFeedback({ success: true, text: successText });
      router.refresh();
    } catch {
      setFeedback({ success: false, text: "Koneksi terputus. Coba simpan kembali." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <div
          role={feedback.success ? "status" : "alert"}
          className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-semibold ${
            feedback.success
              ? "border-[var(--teal)]/40 bg-[var(--teal)]/10"
              : "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {feedback.success && <CheckCircle2 className="h-4 w-4 text-[var(--teal)]" />}
          {feedback.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-2">
        {[
          { id: "slides" as const, label: `Carousel Program Unggulan (${slides.length})`, icon: Sparkles },
          { id: "blocks" as const, label: `Susunan Blok (${blocks.length})`, icon: LayoutList },
          { id: "seo" as const, label: "SEO & Meta Beranda", icon: Globe },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setTab(item.id); setFeedback(null); }}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold transition ${
                tab === item.id
                  ? "bg-[var(--navy)] text-white"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: HERO CAROUSEL SLIDES */}
      {tab === "slides" && (
        <div className="space-y-4 text-xs">
          <div className="rti-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="max-w-2xl space-y-1">
              <p className="font-bold text-[var(--text-primary)]">
                Menu Carousel Program Training Unggulan (Halaman Utama)
              </p>
              <p className="text-[var(--text-secondary)]">
                Pilih program unggulan terbaru sesuai kebutuhan klien dari katalog, atur gambar latar, dan arahkan CTA langsung ke halaman detail &amp; transaksi penawaran (<code>#penawaran</code>). Slide berstatus <strong>PUBLISHED</strong> langsung tampil di carousel beranda.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {catalogOptions.length > 0 && (
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-secondary)]" />
                  <input
                    type="search"
                    value={catalogFilter}
                    onChange={(e) => setCatalogFilter(e.target.value)}
                    placeholder="Filter katalog program..."
                    aria-label="Filter pilihan katalog program"
                    className="min-h-[36px] w-48 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] pl-8 pr-3 text-xs"
                  />
                </div>
              )}
              {canEdit && (
                <button
                  type="button"
                  onClick={addSlide}
                  disabled={saving || slides.length >= 12}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--royal)] bg-[var(--royal)]/5 px-3.5 font-bold text-[var(--royal)] transition hover:bg-[var(--royal)] hover:text-white disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" /> Tambah Slide Program
                </button>
              )}
            </div>
          </div>

          {slides.length === 0 && (
            <div className="rti-card p-6 text-center text-[var(--text-secondary)]">
              Belum ada slide carousel. Klik <strong>Tambah Slide Program</strong> untuk menambahkan program unggulan ke halaman utama.
            </div>
          )}

          <div className="space-y-4">
            {slides.map((slide, idx) => {
              const previewImage =
                slide.mediaUrl && /^\/brand\/[\w/-]+\.(png|webp|jpe?g)$/i.test(slide.mediaUrl)
                  ? slide.mediaUrl
                  : SLIDE_IMAGE_PRESETS[idx % SLIDE_IMAGE_PRESETS.length].url;

              return (
                <div key={slide.id ?? `new-${idx}`} className="rti-card space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center rounded-lg bg-[var(--navy)] px-2.5 py-1 font-mono text-[11px] font-bold text-[#F7D44C]">
                        SLIDE 0{idx + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          slide.status === "PUBLISHED"
                            ? "bg-[var(--teal)]/15 text-[var(--teal)]"
                            : "bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                        }`}
                      >
                        {slide.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status slide ${idx + 1}`}
                        disabled={!canEdit || saving}
                        value={slide.status}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) =>
                              i === idx ? { ...s, status: e.target.value as HomeSlideEditable["status"] } : s
                            )
                          )
                        }
                        className="min-h-[34px] rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 font-bold"
                      >
                        <option value="PUBLISHED">PUBLISHED (Tampil)</option>
                        <option value="DRAFT">DRAFT</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, -1)}
                        disabled={!canEdit || saving || idx === 0}
                        aria-label="Naikkan slide"
                        className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, 1)}
                        disabled={!canEdit || saving || idx === slides.length - 1}
                        aria-label="Turunkan slide"
                        className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => removeSlide(idx)}
                          disabled={saving}
                          aria-label={`Hapus slide ${idx + 1}`}
                          className="rounded-lg border border-red-300 p-1.5 text-red-600 transition hover:bg-red-50 disabled:opacity-30"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Live Compact Slide Preview */}
                  <div className="relative overflow-hidden rounded-xl bg-[#082557] px-5 py-4 text-white">
                    <Image
                      src={previewImage}
                      alt={slide.titleId}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover object-center opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#082557]/92 via-[#0B5FA5]/78 to-[#082557]/75" />
                    <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 text-[10px] font-bold text-[#F7D44C]">
                          <Sparkles className="h-3 w-3" />
                          {slide.badgeId || "Program Unggulan 2027"}
                        </span>
                        <p className="mt-1.5 truncate font-sans text-base font-extrabold text-white">
                          {slide.titleId || "Judul Slide"}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-white/85">
                          {slide.subtitleId}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#082557]">
                          {slide.ctaPrimaryJson.labelId}
                          <ArrowRight className="h-3 w-3" />
                        </span>
                        {slide.ctaPrimaryJson.href && (
                          <a
                            href={slide.ctaPrimaryJson.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/10 px-2.5 py-1.5 text-[10.5px] font-semibold text-white hover:bg-white/20"
                          >
                            Uji Tautan <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Program / Flagship Auto-Fill Picker */}
                  {canEdit && catalogOptions.length > 0 && (
                    <div className="rounded-xl border border-[#0B5FA5]/25 bg-[#E8F2FC]/55 p-3 dark:border-white/10 dark:bg-white/5">
                      <label className="grid gap-1.5 font-bold text-[#082557] dark:text-white">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[#0B5FA5] dark:text-[#F7D44C]" />
                          Tautkan Program / Flagship Unggulan dari Katalog (Auto-Isi Detail &amp; CTA Transaksi)
                        </span>
                        <select
                          aria-label={`Pilih program unggulan untuk slide ${idx + 1}`}
                          disabled={saving}
                          defaultValue=""
                          onChange={(e) => {
                            applyCatalogToSlide(idx, e.target.value);
                            e.target.value = "";
                          }}
                          className="min-h-[38px] rounded-lg border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3 font-normal text-[var(--text-primary)]"
                        >
                          <option value="">
                            — Pilih program atau flagship untuk mengisi slide ini otomatis ({filteredCatalog.length} tersedia) —
                          </option>
                          {flagshipOptions.length > 0 && (
                            <optgroup label="Program Flagship Unggulan 2027">
                              {flagshipOptions.map((opt) => (
                                <option key={`flagship:${opt.code}`} value={`flagship:${opt.code}`}>
                                  [{opt.code}] {opt.titleId}
                                </option>
                              ))}
                            </optgroup>
                          )}
                          {programOptions.length > 0 && (
                            <optgroup label="Program Katalog Populer">
                              {programOptions.map((opt) => (
                                <option key={`program:${opt.code}`} value={`program:${opt.code}`}>
                                  [{opt.code}] {opt.titleId}
                                </option>
                              ))}
                            </optgroup>
                          )}
                        </select>
                      </label>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1 font-bold">
                      Badge Atas (Kategori / Kode Program)
                      <input
                        disabled={!canEdit || saving}
                        value={slide.badgeId}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) => (i === idx ? { ...s, badgeId: e.target.value } : s))
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold">
                      Warna Aksen (Hex)
                      <input
                        disabled={!canEdit || saving}
                        value={slide.accentHex}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) => (i === idx ? { ...s, accentHex: e.target.value } : s))
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold sm:col-span-2">
                      Headline Utama Slide (Klik di beranda akan mengarah ke CTA Utama)
                      <input
                        disabled={!canEdit || saving}
                        value={slide.titleId}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) => (i === idx ? { ...s, titleId: e.target.value } : s))
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold sm:col-span-2">
                      Subjudul / Nilai Tambah untuk Klien
                      <textarea
                        rows={2}
                        disabled={!canEdit || saving}
                        value={slide.subtitleId}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) => (i === idx ? { ...s, subtitleId: e.target.value } : s))
                          )
                        }
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5 font-normal"
                      />
                    </label>

                    {/* Background Image Preset Picker */}
                    <div className="space-y-2 sm:col-span-2">
                      <label className="grid gap-1 font-bold">
                        <span className="inline-flex items-center gap-1.5">
                          <ImageIcon className="h-3.5 w-3.5 text-[var(--royal)]" />
                          Gambar Latar Slide (Preset Galeri / Path Lokal <code>/brand/...</code>)
                        </span>
                        <input
                          disabled={!canEdit || saving}
                          value={slide.mediaUrl}
                          placeholder="/brand/hero-banking-team.jpg"
                          onChange={(e) =>
                            setSlides((prev) =>
                              prev.map((s, i) => (i === idx ? { ...s, mediaUrl: e.target.value } : s))
                            )
                          }
                          className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono font-normal"
                        />
                      </label>
                      {canEdit && (
                        <div className="flex flex-wrap gap-1.5">
                          {SLIDE_IMAGE_PRESETS.map((preset) => {
                            const selected = slide.mediaUrl === preset.url;
                            return (
                              <button
                                key={preset.url}
                                type="button"
                                disabled={saving}
                                onClick={() =>
                                  setSlides((prev) =>
                                    prev.map((s, i) => (i === idx ? { ...s, mediaUrl: preset.url } : s))
                                  )
                                }
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                                  selected
                                    ? "border-[var(--royal)] bg-[var(--royal)] text-white"
                                    : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--royal)]"
                                }`}
                              >
                                <span className="relative h-4 w-6 overflow-hidden rounded-xs">
                                  <Image src={preset.url} alt="" fill sizes="24px" className="object-cover" />
                                </span>
                                {preset.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <label className="grid gap-1 font-bold">
                      CTA Utama — Label Tombol
                      <input
                        disabled={!canEdit || saving}
                        value={slide.ctaPrimaryJson.labelId}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) =>
                              i === idx
                                ? { ...s, ctaPrimaryJson: { ...s.ctaPrimaryJson, labelId: e.target.value } }
                                : s
                            )
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold">
                      CTA Utama — Tautan Detail Program (contoh: <code>/flagship/...#penawaran</code>)
                      <input
                        disabled={!canEdit || saving}
                        value={slide.ctaPrimaryJson.href}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) =>
                              i === idx
                                ? { ...s, ctaPrimaryJson: { ...s.ctaPrimaryJson, href: e.target.value } }
                                : s
                            )
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold">
                      CTA Sekunder — Label (Opsional)
                      <input
                        disabled={!canEdit || saving}
                        value={slide.ctaSecondaryJson?.labelId ?? ""}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) =>
                              i === idx
                                ? {
                                    ...s,
                                    ctaSecondaryJson: e.target.value
                                      ? { labelId: e.target.value, href: s.ctaSecondaryJson?.href || "/tna?tab=rfq" }
                                      : null,
                                  }
                                : s
                            )
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-normal"
                      />
                    </label>
                    <label className="grid gap-1 font-bold">
                      CTA Sekunder — Tautan Lokal
                      <input
                        disabled={!canEdit || saving || !slide.ctaSecondaryJson}
                        value={slide.ctaSecondaryJson?.href ?? ""}
                        onChange={(e) =>
                          setSlides((prev) =>
                            prev.map((s, i) =>
                              i === idx && s.ctaSecondaryJson
                                ? { ...s, ctaSecondaryJson: { ...s.ctaSecondaryJson, href: e.target.value } }
                                : s
                            )
                          )
                        }
                        className="min-h-[38px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono font-normal disabled:opacity-50"
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>

          {canEdit && (
            <button
              type="button"
              disabled={saving || (slides.length === 0 && deletedSlideIds.length === 0)}
              onClick={() =>
                savePayload(
                  {
                    slides: slides.map((s, idx) => ({
                      ...s,
                      mediaUrl: s.mediaUrl.trim() || null,
                      sortOrder: idx + 1,
                    })),
                    ...(deletedSlideIds.length > 0 ? { deleteSlideIds: deletedSlideIds } : {}),
                  },
                  "Seluruh Carousel Program Unggulan Beranda berhasil disimpan & langsung aktif di halaman utama.",
                  true
                )
              }
              className="min-h-[44px] rounded-xl bg-[var(--navy)] px-6 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--royal)] disabled:opacity-40"
            >
              {saving ? "Menyimpan..." : "Simpan & Publikasikan Carousel Beranda"}
            </button>
          )}
        </div>
      )}

      {/* TAB 2: BLOCKS */}
      {tab === "blocks" && (
        <div className="space-y-4">
          <div className="rti-card divide-y divide-[var(--border-subtle)]">
            {blocks.length === 0 && <p className="p-4 text-xs">Belum ada blok Beranda yang dapat diatur.</p>}
            {blocks.map((b, idx) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 p-4 text-xs">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] font-mono font-bold">
                    {b.sortOrder}
                  </span>
                  <div className="min-w-0 flex-1">
                    <input
                      aria-label={`Judul blok ${b.blockType}`}
                      disabled={!canEdit || saving}
                      value={b.titleId ?? ""}
                      placeholder={b.blockKey}
                      onChange={(e) =>
                        setBlocks((prev) =>
                          prev.map((row) => (row.id === b.id ? { ...row, titleId: e.target.value } : row))
                        )
                      }
                      className="min-h-[34px] w-full max-w-md rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 font-bold text-[var(--text-primary)]"
                    />
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">{b.blockType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex cursor-pointer items-center gap-1.5 font-semibold">
                    <input
                      type="checkbox"
                      checked={b.isActive}
                      disabled={!canEdit || saving}
                      onChange={() =>
                        setBlocks((prev) =>
                          prev.map((row) => (row.id === b.id ? { ...row, isActive: !row.isActive } : row))
                        )
                      }
                      className="h-4 w-4 accent-[var(--teal)]"
                    />
                    Aktif
                  </label>
                  <button
                    type="button"
                    onClick={() => moveBlock(idx, -1)}
                    disabled={!canEdit || saving || idx === 0}
                    aria-label="Naikkan urutan"
                    className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBlock(idx, 1)}
                    disabled={!canEdit || saving || idx === blocks.length - 1}
                    aria-label="Turunkan urutan"
                    className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {canEdit && (
            <button
              type="button"
              disabled={saving || blocks.length === 0}
              onClick={() =>
                savePayload(
                  {
                    blocks: blocks.map(({ id, sortOrder, isActive, titleId }) => ({
                      id,
                      sortOrder,
                      isActive,
                      ...(titleId !== null ? { titleId } : {}),
                    })),
                  },
                  "Susunan blok Beranda berhasil disimpan & langsung aktif di halaman publik."
                )
              }
              className="min-h-[44px] rounded-xl bg-[var(--navy)] px-6 text-xs font-bold text-white"
            >
              {saving ? "Menyimpan..." : "Simpan & Publikasikan Susunan Beranda"}
            </button>
          )}
        </div>
      )}

      {/* TAB 3: HOMEPAGE SEO */}
      {tab === "seo" && (
        <div className="rti-card space-y-4 p-5 text-xs">
          <div>
            <h2 className="font-sans text-base font-bold">Metadata SEO Halaman Beranda (/)</h2>
            <p className="mt-0.5 text-[var(--text-secondary)]">
              Mengatur tag <code>&lt;title&gt;</code>, <code>meta description</code>, dan preview OpenGraph beranda di Google &amp; WhatsApp.
            </p>
          </div>
          <label className="grid gap-1 font-bold">
            SEO Title Beranda ({seo.seoTitle.length}/160 karakter — ideal 50–65)
            <input
              disabled={!canEdit || saving}
              maxLength={160}
              value={seo.seoTitle}
              onChange={(e) => setSeo({ ...seo, seoTitle: e.target.value })}
              placeholder="Pelatihan Perbankan & Jasa Keuangan 2027 — In-House, Sertifikasi & Kemitraan"
              className="min-h-[40px] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-normal"
            />
          </label>
          <label className="grid gap-1 font-bold">
            Meta Description Beranda ({seo.seoDescription.length}/320 karakter — ideal 135–160)
            <textarea
              rows={3}
              disabled={!canEdit || saving}
              maxLength={320}
              value={seo.seoDescription}
              onChange={(e) => setSeo({ ...seo, seoDescription: e.target.value })}
              placeholder="Mitra strategis pelatihan SDM perbankan & LJK Indonesia. 12 Academy, program berbasis regulasi OJK & BI..."
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3 font-normal"
            />
          </label>

          {/* Live Google SERP Preview */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Pratinjau Google Search (SERP)
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#1a0dab] dark:text-[#8ab4f8]">
              {seo.seoTitle || "Pelatihan Perbankan & Jasa Keuangan 2027"} | Seraya Institute
            </p>
            <p className="text-[11px] text-[#006621] dark:text-[#81c995]">https://serayainstitute.id/</p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {seo.seoDescription ||
                "Mitra strategis pelatihan SDM perbankan & LJK Indonesia. Program pelatihan berbasis regulasi OJK & BI."}
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                savePayload(
                  { seo },
                  "Metadata SEO Beranda berhasil diperbarui dan langsung berlaku."
                )
              }
              className="min-h-[42px] rounded-xl bg-[var(--navy)] px-6 text-xs font-bold text-white"
            >
              {saving ? "Menyimpan..." : "Simpan SEO Beranda"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
