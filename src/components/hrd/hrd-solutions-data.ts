export type HrdPillarId =
  | "all"
  | "diagnosa"
  | "arsitektur"
  | "eksekusi"
  | "dampak";

export interface HrdPillarMeta {
  id: Exclude<HrdPillarId, "all">;
  numeral: string;
  label: string;
  shortLabel: string;
  range: string;
  summary: string;
  accentHex: string;
}

export interface HrdSolutionCardData {
  no: string;
  pillarId: Exclude<HrdPillarId, "all">;
  title: string;
  problem: string;
  approach: string;
  stages: string[];
  stakeholders: string;
  deliverables: string;
  businessValue: string;
  ctaHref: string;
  ctaLabel: string;
}

export const HRD_PILLARS: HrdPillarMeta[] = [
  {
    id: "diagnosa",
    numeral: "I",
    label: "Diagnosa & Perencanaan",
    shortLabel: "Diagnosa",
    range: "Solusi 01–03",
    summary: "Pemetaan TNA berbasis RBB, asesmen gap kompetensi, dan kalender 12 bulan.",
    accentHex: "#0B1F3A",
  },
  {
    id: "arsitektur",
    numeral: "II",
    label: "Efisiensi & Arsitektur",
    shortLabel: "Arsitektur",
    range: "Solusi 04–06",
    summary: "Optimasi anggaran 6–21%, 15 learning pathway, dan kamus kompetensi terpadu.",
    accentHex: "#1B4B8A",
  },
  {
    id: "eksekusi",
    numeral: "III",
    label: "Eksekusi & Kepatuhan",
    shortLabel: "Eksekusi",
    range: "Solusi 07–08",
    summary: "In-house training kustom 25 elemen dan kesiapan regulasi OJK/BI/PDP.",
    accentHex: "#0F766E",
  },
  {
    id: "dampak",
    numeral: "IV",
    label: "Kepemimpinan & Dampak",
    shortLabel: "Dampak",
    range: "Solusi 09–10",
    summary: "Pengembangan leadership berjenjang dan evaluasi Kirkpatrick L1–L4.",
    accentHex: "#A8843E",
  },
];
