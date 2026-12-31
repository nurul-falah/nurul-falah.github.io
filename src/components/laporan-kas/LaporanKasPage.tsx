import React from "react";
import { ArrowLeft, CalendarDays, HardHat, Info, Landmark, RefreshCw } from "lucide-react";
import { laporanKas, type JumlahRupiah, type LaporanKasMingguan } from "@/data/laporanKas";
import { useI18n } from "@/i18n/LanguageProvider";
import { catalog } from "@/i18n/catalog";
import type { Locale } from "@/i18n/types";

export interface LaporanKasPageProps {
  onNavigate: (path: string) => void;
}

const DATE_LOCALES: Record<Locale, string> = {
  id: "id-ID",
  en: "en-GB",
  ar: "ar",
};

interface Row {
  label: string;
  detail?: string;
  value: JumlahRupiah;
}

function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date + "T00:00:00Z"));
}

function useReportFormatting() {
  const { tx, locale } = useI18n();

  const period = (report: LaporanKasMingguan) => {
    const start = report.periodeMulai ? formatDate(report.periodeMulai, locale) : "[" + tx("tgl mulai") + "]";
    const end = report.periodeSelesai ? formatDate(report.periodeSelesai, locale) : "[" + tx("tgl akhir") + "]";
    return { start, end };
  };

  const amount = (value: JumlahRupiah) => {
    if (value === null) {
      return <span className="text-sm font-medium text-slate-500">{tx("Akan diperbarui")}</span>;
    }
    const formatted = new Intl.NumberFormat(DATE_LOCALES[locale], { maximumFractionDigits: 2 }).format(
      Math.abs(value),
    );
    return (
      <span dir="ltr" className="font-bold text-slate-900 tabular-nums">
        {(value < 0 ? "-" : "") + "Rp " + formatted}
      </span>
    );
  };

  return { tx, locale, period, amount };
}

function PeriodText({ report }: { report: LaporanKasMingguan }) {
  const { tx, period } = useReportFormatting();
  const { start, end } = period(report);
  return (
    <span>
      <span className="font-bold">{tx("Periode")}:</span>{" "}
      <bdi>{start}</bdi> – <bdi>{end}</bdi>
    </span>
  );
}

function FundCard({
  title,
  rows,
  closing,
  tone,
}: {
  title: string;
  rows: Row[];
  closing: JumlahRupiah;
  tone: "emerald" | "amber";
}) {
  const { tx, amount } = useReportFormatting();
  const Icon = tone === "emerald" ? Landmark : HardHat;
  const headingId = "laporan-kas-" + tone + "-" + React.useId();

  return (
    <section
      aria-labelledby={headingId}
      className={
        "flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm " +
        (tone === "emerald" ? "border-t-4 border-emerald-200 border-t-emerald-600" : "border-t-4 border-amber-200 border-t-amber-500")
      }
    >
      <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
        <div
          className={
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl " +
            (tone === "emerald" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800")
          }
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 id={headingId} className="text-xl font-extrabold text-slate-900">
          {tx(title)}
        </h3>
      </div>
      <dl className="flex flex-1 flex-col px-5 sm:px-6">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-4 border-b border-slate-100 py-4 last:border-b-0">
            <dt className="min-w-0 text-sm font-semibold text-slate-800 sm:text-base">
              {tx(row.label)}
              {row.detail && <span className="mt-1 block text-xs font-normal text-slate-500 sm:text-sm">{tx(row.detail)}</span>}
            </dt>
            <dd className="shrink-0 text-end">{amount(row.value)}</dd>
          </div>
        ))}
      </dl>
      <dl
        className={
          "flex items-center justify-between gap-4 border-t px-5 py-4 sm:px-6 " +
          (tone === "emerald" ? "border-emerald-100 bg-emerald-50" : "border-amber-100 bg-amber-50")
        }
      >
        <dt className="font-extrabold text-slate-900">{tx("Saldo akhir")}</dt>
        <dd className="text-end">{amount(closing)}</dd>
      </dl>
    </section>
  );
}

function WeeklyReport({ report }: { report: LaporanKasMingguan }) {
  const { tx, locale } = useI18n();
  const { kasDkm: dkm, kasPembangunan: pembangunan } = report;

  let progress: string | null = null;
  if (report.progres) {
    const translated = locale === "id" ? report.progres.id : report.progres[locale];
    progress = translated || (catalog[report.progres.id] ? tx(report.progres.id) : report.progres.id);
  }

  return (
    <div className="space-y-6">
      <p className="inline-flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
        <PeriodText report={report} />
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <FundCard
          title="A. Kas DKM"
          tone="emerald"
          rows={[
            { label: "Saldo awal", value: dkm.saldoAwal },
            { label: "Pemasukan", detail: "infaq Jumat, kotak amal, lainnya", value: dkm.pemasukan },
            { label: "Pengeluaran", detail: "listrik, air, kebersihan, lainnya", value: dkm.pengeluaran },
          ]}
          closing={dkm.saldoAkhir}
        />
        <FundCard
          title="B. Kas Pembangunan"
          tone="amber"
          rows={[
            { label: "Saldo awal", value: pembangunan.saldoAwal },
            { label: "Donasi masuk", value: pembangunan.donasiMasuk },
            { label: "Belanja material", value: pembangunan.belanjaMaterial },
            { label: "Upah & konsumsi", value: pembangunan.upahKonsumsi },
          ]}
          closing={pembangunan.saldoAkhir}
        />
      </div>

      {report.catatanPembangunan && (
        <p className="text-sm leading-relaxed text-slate-600">
          <span className="font-semibold">{tx("B. Kas Pembangunan")}:</span> {tx(report.catatanPembangunan)}
        </p>
      )}

      <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 shadow-sm break-words">
        <span className="font-bold text-slate-900">{tx("Progres minggu ini")}:</span>{" "}
        {progress ? <bdi>{progress}</bdi> : <span className="text-slate-500">{tx("Akan diperbarui")}</span>}
      </p>
    </div>
  );
}

/** Laporan Kas page (/laporan-kas): weekly reports for the separate DKM and construction funds. */
export function LaporanKasPage({ onNavigate }: LaporanKasPageProps) {
  const { tx } = useI18n();
  const [latest, ...previous] = laporanKas;

  const values = latest
    ? [...Object.values(latest.kasDkm), ...Object.values(latest.kasPembangunan)]
    : [];
  const isTemplate = !!latest && latest.periodeMulai === null && latest.periodeSelesai === null &&
    latest.progres === null && values.every((value) => value === null);

  return (
    <div className="bg-slate-50 text-start text-slate-800">
      <header className="relative overflow-hidden bg-pattern px-4 pb-10 pt-8 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#064e3b]/90 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("/");
            }}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-100 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            <span>{tx("Kembali ke Beranda")}</span>
          </a>

          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            {tx("Masjid Nurul Falah Sukatani")}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">{tx("Laporan Kas")}</h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-50 sm:text-base">
            {tx("Kas DKM dan kas pembangunan ditampilkan secara terpisah.")}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <h2 className="text-2xl font-extrabold text-slate-900">{tx("Laporan Kas Mingguan")}</h2>
        <p className="mb-6 mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800">
          <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{tx("Laporan ini diperbarui setiap minggu.")}</span>
        </p>

        {isTemplate && (
          <p className="mb-6 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{tx("Ini adalah templat laporan sementara. Angka laporan akan diisi setelah tersedia.")}</span>
          </p>
        )}

        {latest && <WeeklyReport report={latest} />}

        <p className="mt-6 text-sm leading-relaxed text-slate-600">
          {tx("Rincian lengkap tersedia di mading masjid atau dapat ditanyakan kepada bendahara.")}
        </p>

        {previous.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-2xl font-extrabold text-slate-900">{tx("Laporan minggu sebelumnya")}</h2>
            <div className="space-y-4">
              {previous.map((report) => (
                <details key={report.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <summary className="cursor-pointer text-sm text-slate-700">
                    <PeriodText report={report} />
                  </summary>
                  <div className="mt-5">
                    <WeeklyReport report={report} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default LaporanKasPage;
