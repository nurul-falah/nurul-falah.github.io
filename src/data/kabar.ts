/**
 * Kabar kegiatan jamaah Masjid Nurul Falah.
 * Dated entries are newest first. Add a new dated entry at the top.
 * Copy is Bahasa Indonesia and is translated through the i18n catalog.
 */

/** Optional photo shown at the top of a Kabar card. */
export interface KabarImage {
  /** Path under public/, e.g. "/images/berita/....webp". */
  src: string;
  /** Intrinsic pixel size, so the browser reserves space (no layout shift). */
  width: number;
  height: number;
  /** Indonesian alt text; translated through the i18n catalog. */
  alt: string;
}

export interface KabarTanggal {
  id: string;
  kind: "tanggal";
  /** Calendar date, YYYY-MM-DD. */
  date: string;
  /** Indonesian date line, as verified. */
  dateLabel: string;
  title: string;
  body: string;
  image?: KabarImage;
}

export interface KabarRutin {
  id: string;
  kind: "rutin";
  dateLabel: string;
  title: string;
  body: string;
  image?: KabarImage;
}

export type KabarEntry = KabarTanggal | KabarRutin;

export const kabarKegiatan: readonly KabarEntry[] = [
  {
    id: "2027-01-01-progres-teras-utara",
    kind: "tanggal",
    date: "2027-01-01",
    dateLabel: "Jumat, 1 Januari 2027",
    title: "Progres Teras Utara Masjid, 1 Januari 2027",
    body: "Alhamdulillah, rangka atap baja ringan teras utara Masjid Nurul Falah sudah berdiri penuh. Material berupa batu pecah dan karung pasir, serta kayu bekisting, sudah tersedia di lokasi. Mohon doa dan dukungan jamaah agar pembangunan masjid berjalan lancar hingga selesai.",
    image: {
      src: "/images/berita/2027-01-01-teras-utara-rangka-baja-ringan.webp",
      width: 1200,
      height: 1600,
      alt: "Rangka atap baja ringan teras utara Masjid Nurul Falah yang sudah berdiri, dengan batu pecah, karung pasir, dan kayu bekisting di bagian depan",
    },
  },
  {
    id: "2026-12-18-besi-cakar-ayam",
    kind: "tanggal",
    date: "2026-12-18",
    dateLabel: "Jumat, 18 Desember 2026",
    title: "Salah satu besi cakar ayam selesai dibuat",
    body: "Alhamdulillah, pembuatan salah satu besi cakar ayam sudah selesai. Besi cakar ayam tersebut siap dipasang pada Jumat, 25 Desember 2026.",
    image: {
      src: "/images/berita/2026-12-18-besi-cakar-ayam.webp",
      width: 1200,
      height: 1600,
      alt: "Besi cakar ayam yang sudah selesai dibuat di atas papan kayu, dengan bangunan hijau Masjid Nurul Falah di belakangnya",
    },
  },
  {
    id: "2026-12-18-pembersihan-teras-puing",
    kind: "tanggal",
    date: "2026-12-18",
    dateLabel: "Jumat, 18 Desember 2026",
    title: "Pembersihan area teras masjid dan pengangkutan puing tuntas",
    body: "Alhamdulillah, hari ini pembersihan area teras masjid yang sudah dibongkar dan pengangkutan puing telah dituntaskan. Terima kasih kepada seluruh jamaah atas dukungan dan doanya.",
    image: {
      src: "/images/berita/2026-12-18-pembersihan-teras-puing.webp",
      width: 1200,
      height: 1600,
      alt: "Area teras Masjid Nurul Falah yang sudah dibongkar dengan rangka baja di atasnya dan puing di bagian depan",
    },
  },
  {
    id: "2026-12-16-progres-pembangunan",
    kind: "tanggal",
    date: "2026-12-16",
    dateLabel: "Rabu, 16 Desember 2026",
    title: "Rangka atap baja ringan sudah terpasang",
    body: "Alhamdulillah, rangka atap baja ringan Masjid Nurul Falah telah terpasang pada 12 Desember 2026. Pemasangan tiang ditargetkan selesai pada 17 Desember 2026. Terima kasih kepada seluruh jamaah atas dukungan dan doanya. Mohon doa dan partisipasi jamaah agar pembangunan masjid berjalan lancar hingga selesai.",
    image: {
      src: "/images/berita/2026-12-16-rangka-atap.webp",
      width: 1200,
      height: 900,
      alt: "Rangka atap baja ringan terpasang di samping Masjid Nurul Falah",
    },
  },
  {
    id: "2026-12-04-gotong-royong",
    kind: "tanggal",
    date: "2026-12-04",
    dateLabel: "Jumat, 4 Desember 2026",
    title: "Gotong royong lanjutan pembongkaran bangunan lama",
    body: "Gotong royong lanjutan pembongkaran bangunan lama Masjid Nurul Falah, dibantu dua alat berat. Setelah pembongkaran, struktur baru mulai terlihat dengan perancah (scaffolding) yang sudah terpasang. Jamaah dan warga juga ikut menyumbang konsumsi bagi para pekerja. Alhamdulillah, banyak jamaah sudah ikut berinfak melalui transfer untuk membantu biaya rangka baja ringan. Jazakumullahu khairan kepada semua yang telah membantu, baik tenaga, konsumsi, maupun infak.",
    image: {
      src: "/images/berita/2026-12-04-setelah-bongkar.webp",
      width: 899,
      height: 1599,
      alt: "Puing pembongkaran bangunan lama dan perancah di samping Masjid Nurul Falah",
    },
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
