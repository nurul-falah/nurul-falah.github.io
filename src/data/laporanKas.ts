/**
 * Laporan kas mingguan shown on the Laporan Kas page (/laporan-kas).
 * Newest report first. To add a new week, add an entry at the top and remove
 * the temporary template entry if it is still present.
 * Copy figures exactly from the official report. Never enter donor names,
 * personal names, phone numbers, or bank account numbers here.
 */

/** Amount in rupiah. null means the figure has not been provided yet. */
export type JumlahRupiah = number | null;

export interface LaporanKasMingguan {
  id: string;
  /** First day of the reporting period, YYYY-MM-DD. */
  periodeMulai: string | null;
  /** Last day of the reporting period, YYYY-MM-DD. */
  periodeSelesai: string | null;
  kasDkm: {
    saldoAwal: JumlahRupiah;
    pemasukan: JumlahRupiah;
    pengeluaran: JumlahRupiah;
    saldoAkhir: JumlahRupiah;
  };
  kasPembangunan: {
    saldoAwal: JumlahRupiah;
    donasiMasuk: JumlahRupiah;
    belanjaMaterial: JumlahRupiah;
    upahKonsumsi: JumlahRupiah;
    saldoAkhir: JumlahRupiah;
  };
  /** Optional Indonesian note explaining the construction figures. */
  catatanPembangunan?: string;
  /** One-line progress update in Indonesian, with optional English and Arabic translations. */
  progres: {
    id: string;
    en?: string;
    ar?: string;
  } | null;
}

export const laporanKas: readonly LaporanKasMingguan[] = [
  {
    // Sabtu setelah Jumat sebelumnya sampai Jumat 1 Januari 2027.
    // Sumber: jurnal kas DKM dan dua catatan kas pembangunan (jurnal bangunan dan teras/majlis).
    // Transaksi nol berarti tidak ada transaksi yang tercatat pada periode ini.
    id: "2026-12-26",
    periodeMulai: "2026-12-26",
    periodeSelesai: "2027-01-01",
    kasDkm: {
      saldoAwal: 1894773,
      pemasukan: 0,
      pengeluaran: 426000,
      saldoAkhir: 1468773,
    },
    kasPembangunan: {
      saldoAwal: 57712500,
      donasiMasuk: 0,
      belanjaMaterial: 0,
      upahKonsumsi: 0,
      saldoAkhir: 57712500,
    },
    catatanPembangunan:
      "Gabungan kas tunai renovasi masjid dan kas teras/majlis. Donasi berupa material senilai Rp20.000.000 tidak dihitung sebagai saldo kas. Jurnal renovasi utama terakhir mencatat transaksi pada 11 September 2026, dan kas teras/majlis pada 25 Desember 2026.",
    progres: null,
  },
];
