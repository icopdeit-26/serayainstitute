import { prisma } from "@/lib/db/prisma";
import { requireAdminPagePermission } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import {
  HomePageBuilderClient,
  type CatalogPickerOption,
  type HomeSlideEditable,
} from "@/components/admin/HomePageBuilderClient";

function parseCta(raw: unknown): { labelId: string; href: string } | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.labelId === "string" && typeof r.href === "string") {
    return { labelId: r.labelId, href: r.href };
  }
  return null;
}

const FLAGSHIP_IMAGE_MAP: Record<string, string> = {
  "FLG-01": "/brand/hero-banking-team.jpg",
  "FLG-02": "/brand/executive-workshop.jpg",
  "FLG-03": "/brand/cat-credit-audit.jpg",
  "FLG-04": "/brand/cat-credit-audit.jpg",
  "FLG-05": "/brand/executive-boardroom.jpg",
  "FLG-06": "/brand/cat-treasury-finance.jpg",
  "FLG-07": "/brand/cat-risk-grc.jpg",
  "FLG-08": "/brand/cat-risk-grc.jpg",
  "FLG-09": "/brand/theme-regulation-law.jpg",
  "FLG-10": "/brand/digital-banking-ai.jpg",
  "FLG-11": "/brand/cat-cyber-digital.jpg",
  "FLG-12": "/brand/theme-customer-service.jpg",
  "FLG-13": "/brand/bank-building-modern.jpg",
  "FLG-14": "/brand/executive-boardroom.jpg",
  "FLG-15": "/brand/hero-banking-team.jpg",
};

const ACADEMY_IMAGE_MAP: Record<string, string> = {
  SBG: "/brand/executive-workshop.jpg",
  CRM: "/brand/cat-credit-audit.jpg",
  GRC: "/brand/cat-risk-grc.jpg",
  AUD: "/brand/cat-risk-grc.jpg",
  TFM: "/brand/cat-treasury-finance.jpg",
  DTC: "/brand/digital-banking-ai.jpg",
  CYB: "/brand/cat-cyber-digital.jpg",
  ESG: "/brand/theme-regulation-law.jpg",
  CXS: "/brand/theme-customer-service.jpg",
  OPS: "/brand/bank-building-modern.jpg",
  LDS: "/brand/executive-boardroom.jpg",
  SYR: "/brand/banking-advisory.jpg",
};

export default async function AdminPagesPage() {
  const session = await requireAdminPagePermission("pages:read");

  const [homePage, slides, flagships, programs] = await Promise.all([
    prisma.page.findUnique({
      where: { slug: "home" },
      select: {
        titleId: true,
        seoTitle: true,
        seoDescription: true,
        blocks: {
          where: { deletedAt: null },
          orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
          select: { id: true, blockKey: true, blockType: true, titleId: true, sortOrder: true, isActive: true },
        },
      },
    }),
    prisma.heroSlide.findMany({
      where: { deletedAt: null },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: {
        id: true,
        badgeId: true,
        titleId: true,
        subtitleId: true,
        mediaUrl: true,
        accentHex: true,
        ctaPrimaryJson: true,
        ctaSecondaryJson: true,
        sortOrder: true,
        status: true,
      },
    }),
    prisma.flagship.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: { sortOrder: "asc" },
      select: {
        code: true,
        slug: true,
        titleId: true,
        taglineId: true,
        durationLabel: true,
        academy: { select: { shortName: true, colorHex: true } },
      },
    }),
    prisma.program.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      orderBy: [{ popularityScore: "desc" }, { code: "asc" }],
      take: 80,
      select: {
        code: true,
        slug: true,
        titleId: true,
        taglineId: true,
        days: true,
        academy: { select: { code: true, shortName: true, colorHex: true } },
      },
    }),
  ]);

  const initialSlides: HomeSlideEditable[] = slides.map((s, idx) => ({
    id: s.id,
    badgeId: s.badgeId ?? "",
    titleId: s.titleId,
    subtitleId: s.subtitleId,
    mediaUrl: s.mediaUrl ?? "",
    accentHex: s.accentHex ?? "#0B5FA5",
    ctaPrimaryJson: parseCta(s.ctaPrimaryJson) ?? { labelId: "Lihat Detail & Pesan", href: "/program" },
    ctaSecondaryJson: parseCta(s.ctaSecondaryJson),
    sortOrder: s.sortOrder || idx + 1,
    status: s.status,
  }));

  const catalogOptions: CatalogPickerOption[] = [
    ...flagships.map((f) => ({
      kind: "flagship" as const,
      code: f.code,
      slug: f.slug,
      titleId: f.titleId,
      taglineId: f.taglineId,
      badgeText: `Program Unggulan · ${f.code} · ${f.durationLabel}`,
      detailHref: `/flagship/${f.slug}#penawaran`,
      suggestedMediaUrl: FLAGSHIP_IMAGE_MAP[f.code] ?? "/brand/executive-workshop.jpg",
      accentHex: f.academy?.colorHex ?? "#0B5FA5",
    })),
    ...programs.map((p) => {
      const daysNum = Number(p.days);
      const duration = daysNum < 1 ? `${Math.round(daysNum * 8)} Jam` : `${daysNum} Hari`;
      return {
        kind: "program" as const,
        code: p.code,
        slug: p.slug,
        titleId: p.titleId,
        taglineId: p.taglineId,
        badgeText: `${p.academy.shortName} · ${p.code} · ${duration}`,
        detailHref: `/program/${p.slug}#penawaran`,
        suggestedMediaUrl: ACADEMY_IMAGE_MAP[p.academy.code] ?? "/brand/hero-banking-team.jpg",
        accentHex: p.academy.colorHex ?? "#0B5FA5",
      };
    }),
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-sans text-2xl font-bold text-[var(--text-primary)]">
          Beranda, Carousel Program Unggulan &amp; SEO
        </h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Perbarui slide Carousel Program Unggulan di halaman utama, tautkan langsung ke halaman detail &amp; transaksi penawaran, atur urutan blok Beranda, dan kelola SEO.
        </p>
      </div>
      <HomePageBuilderClient
        initialBlocks={homePage?.blocks ?? []}
        initialSeo={{
          titleId: homePage?.titleId ?? "Beranda",
          seoTitle: homePage?.seoTitle ?? "",
          seoDescription: homePage?.seoDescription ?? "",
        }}
        initialSlides={initialSlides}
        catalogOptions={catalogOptions}
        canEdit={hasPermission(session.roleCode, "pages:write")}
      />
    </div>
  );
}
