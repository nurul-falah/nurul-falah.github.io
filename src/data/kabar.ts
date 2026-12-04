/**
 * Kabar kegiatan jamaah Masjid Nurul Falah.
 * Dated entries are newest first. Add a new dated entry at the top.
 * Copy is Bahasa Indonesia and is translated through the i18n catalog.
 */

export interface KabarTanggal {
  id: string;
  kind: "tanggal";
  /** Calendar date, YYYY-MM-DD. */
  date: string;
  /** Indonesian date line, as verified. */
  dateLabel: string;
  title: string;
  body: string;
}

export interface KabarRutin {
  id: string;
  kind: "rutin";
  dateLabel: string;
  title: string;
  body: string;
}

export type KabarEntry = KabarTanggal | KabarRutin;

export const kabarKegiatan: readonly KabarEntry[] = [
  {
    id: "2026-12-04-gotong-royong",
    kind: "tanggal",
    date: "2026-12-04",
    dateLabel: "Jumat, 4 Desember 2026",
    title: "Gotong royong lanjutan pembongkaran bangunan lama",
    body: "Pembongkaran bangunan lama masjid dilanjutkan, dibantu dua alat berat. Warga kompak bergotong royong.",
  },
  {
    id: "2026-11-28-bakti-lanjutan",
    kind: "tanggal",
    date: "2026-11-28",
    dateLabel: "Sabtu, 28 November 2026",
    title: "Bakti lanjutan, bangunan lama mulai dirobohkan",
    body: "Bangunan lama mulai dirobohkan untuk persiapan pembangunan masjid baru.",
  },
  {
    id: "2026-11-27-kerja-bakti",
    kind: "tanggal",
    date: "2026-11-27",
    dateLabel: "Jumat, 27 November 2026",
    title: "Kerja bakti besar pembongkaran bangunan lama",
    body: "Sekitar 45 warga hadir, dan perwakilan semua RT ikut serta. Terima kasih atas infak dan konsumsi dari jamaah.",
  },
  {
    id: "rutin-mengaji-pengajian",
    kind: "rutin",
    dateLabel: "Kegiatan rutin",
    title: "Mengaji santri dan pengajian ibu-ibu",
    body: "Santri mengaji di masjid kini sekitar 60 anak, sebelumnya 53. Pengajian ibu-ibu tetap diadakan di masjid setiap Jumat pagi.",
  },
];
