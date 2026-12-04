import React from "react";
import { Calendar, HeartHandshake, Newspaper, Users } from "lucide-react";
import { kabarKegiatan, type KabarEntry } from "@/data/kabar";
import { useI18n } from "@/i18n/LanguageProvider";

export interface KabarKegiatanSectionProps {
  onNavigate?: (path: string) => void;
}

function DateBadge({ entry }: { entry: KabarEntry }) {
  const { tx } = useI18n();
  const rutin = entry.kind === "rutin";
  const label = tx(entry.dateLabel);

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-snug ${
        rutin
          ? "border-amber-200 bg-amber-50 text-amber-800"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      {rutin ? (
        <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {entry.kind === "tanggal" ? (
        <time dateTime={entry.date} className="min-w-0 break-words">
          {label}
        </time>
      ) : (
        <span className="min-w-0 break-words">{label}</span>
      )}
    </span>
  );
}

export function KabarKegiatanSection({ onNavigate }: KabarKegiatanSectionProps) {
  const { tx } = useI18n();

  const openWakaf = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate("/wakaf-pembangunan");
  };

  return (
    <section
      id="kabar-kegiatan"
      aria-labelledby="kabar-kegiatan-judul"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 text-start sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#059669]">
            <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
            {tx("Kabar Jamaah")}
          </span>
          <h2
            id="kabar-kegiatan-judul"
            className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            {tx("Kabar Kegiatan")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {tx("Cerita singkat kegiatan warga di Masjid Nurul Falah. Kabar terbaru ada di atas.")}
          </p>
        </div>

        <ol className="space-y-4">
          {kabarKegiatan.map((entry, index) => (
            <li key={entry.id}>
              <article className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <DateBadge entry={entry} />
                  {index === 0 && (
                    <span className="inline-flex rounded-full bg-[#059669] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                      {tx("Terbaru")}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 sm:text-lg">
                  {tx(entry.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {tx(entry.body)}
                </p>
              </article>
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
              onClick={openWakaf}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#047857] sm:w-auto"
            >
              {tx("Lihat Wakaf Pembangunan")}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
