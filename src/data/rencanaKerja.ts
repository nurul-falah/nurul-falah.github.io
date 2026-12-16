/**
 * Rencana kerja DKM shown on the Plan page (/plan).
 * These are plans, not running programmes: each item is rendered with a "Rencana" badge.
 */
export interface RencanaKerjaItem {
  id: string;
  title: string;
  desc: string;
  categories?: readonly string[];
  goal?: string;
}

export const rencanaKerja: readonly RencanaKerjaItem[] = [
  {
    id: "santri-kajian",
    title: "Santri Pulang Kampung Mengisi Kajian",
    desc: "Saat santri ada di kampung halaman, minta mereka untuk mengisi acara kajian mingguan bapak-bapak dan ibu-ibu.",
  },
  {
    id: "adzan-maghrib-anak",
    title: "Jadwal Adzan Maghrib Rutin untuk Anak-anak",
    desc: "Memberikan jadwal adzan Maghrib rutin kepada anak kecil.",
  },
  {
    id: "lomba-tahunan",
    title: "Lomba Rutin Tahunan",
    desc: "Mengadakan lomba rutin tahunan dengan lima kategori.",
    categories: ["Adzan", "Qori", "Ceramah", "Hafalan Surat Juz Amma", "Baca Kitab Gundul"],
    goal: "Salah satu tujuannya adalah menghidupkan siklus ekonomi para UMKM.",
  },
  {
    id: "kajian-keliling-mushola",
    title: "Kajian Bapak-bapak Keliling Mushola",
    desc: "Kajian mingguan bapak-bapak diadakan bergiliran di mushola-mushola sekitar, sebulan sekali, agar mushola lebih makmur.",
  },
];

export const RENCANA_STATUS = "Rencana";
export const RENCANA_CATEGORIES_LABEL = "Kategori lomba:";
