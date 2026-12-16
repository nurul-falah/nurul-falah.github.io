import React from "react";
import { ArrowLeft, HeartHandshake, Newspaper } from "lucide-react";
import { kabarKegiatan } from "@/data/kabar";
import { KabarEntryCard } from "@/components/home/KabarKegiatanSection";
import { useI18n } from "@/i18n/LanguageProvider";

export interface NewsPageProps {
  onNavigate: (path: string) => void;
}

/** News page (/news): every Kabar Kegiatan entry, newest first. */
export function NewsPage({ onNavigate }: NewsPageProps) {
  const { tx } = useI18n();

  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-slate-50 text-start text-slate-800">
      <header className="relative overflow-hidden bg-pattern px-4 pb-14 pt-8 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#064e3b]/90 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <a
            href="/"
            onClick={(event) => go(event, "/")}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-100 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            <span>{tx("Kembali ke Beranda")}</span>
          </a>

          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            {tx("Masjid Nurul Falah Sukatani")}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">{tx("Berita")}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-emerald-100 sm:text-lg">
            {tx("Cerita singkat kegiatan warga di Masjid Nurul Falah. Kabar terbaru ada di atas.")}
          </p>
        </div>
      </header>

      <section
        aria-labelledby="news-kabar-judul"
        className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mb-6 flex items-center gap-2 sm:mb-8">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#047857]">
            <Newspaper className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 id="news-kabar-judul" className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {tx("Kabar Kegiatan")}
          </h2>
        </div>

        <ol className="space-y-4">
          {kabarKegiatan.map((entry, index) => (
            <li key={entry.id}>
              <KabarEntryCard entry={entry} newest={index === 0} />
            </li>
          ))}
        </ol>

        <aside className="mt-6 min-w-0 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#047857]">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  {tx("Ikut gotong royong berikutnya")}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {tx(
                    "Jamaah, mari bergabung pada gotong royong berikutnya dan mendukung pembangunan masjid.",
                  )}
                </p>
              </div>
            </div>
            <a
              href="/wakaf-pembangunan"
              onClick={(event) => go(event, "/wakaf-pembangunan")}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#047857] sm:w-auto"
            >
              {tx("Lihat Wakaf Pembangunan")}
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default NewsPage;
