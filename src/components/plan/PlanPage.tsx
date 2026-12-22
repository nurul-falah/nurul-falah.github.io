import React from "react";
import { ArrowLeft, BookOpenCheck, ClipboardList, Landmark, Trophy, Volume2 } from "lucide-react";
import { TaskRecapSection } from "@/components/home/TaskRecapSection";
import { RENCANA_CATEGORIES_LABEL, RENCANA_STATUS, rencanaKerja } from "@/data/rencanaKerja";
import { PLAN_PAGE_LABEL } from "@/i18n/planPageLabel";
import { useI18n } from "@/i18n/LanguageProvider";

export interface PlanPageProps {
  onNavigate: (path: string) => void;
}

const RENCANA_ICONS = {
  "santri-kajian": BookOpenCheck,
  "adzan-maghrib-anak": Volume2,
  "lomba-tahunan": Trophy,
  "kajian-keliling-mushola": Landmark,
} as Record<string, typeof Trophy>;

/** Plan page (/plan): the DKM rencana kerja, each item marked as a plan, then the Rekap Pelaksanaan Tugas. */
export function PlanPage({ onNavigate }: PlanPageProps) {
  const { tx, locale } = useI18n();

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
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">{PLAN_PAGE_LABEL[locale]}</h1>
        </div>
      </header>

      <div className="pt-14">
        <section id="rencana-kerja" className="scroll-mt-20 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-2xl mb-8">
            <span className="text-amber-800 font-semibold text-xs uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {tx(RENCANA_STATUS)}
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">{tx("Rencana Kerja")}</h2>
            <p className="text-slate-600 text-sm mt-1">{tx("Rencana kerja DKM yang belum mulai berjalan.")}</p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-6">
            {rencanaKerja.map((item) => {
              const Icon = RENCANA_ICONS[item.id] ?? ClipboardList;
              return (
                <li key={item.id} className="bg-white p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                      {tx(RENCANA_STATUS)}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{tx(item.title)}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{tx(item.desc)}</p>
                  {item.categories && (
                    <div className="mt-3">
                      <div className="text-xs font-semibold text-slate-700 mb-1.5">{tx(RENCANA_CATEGORIES_LABEL)}</div>
                      <ul className="flex flex-wrap gap-2">
                        {item.categories.map((category) => (
                          <li
                            key={category}
                            className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full"
                          >
                            {tx(category)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {item.goal && (
                    <p className="text-slate-600 text-sm leading-relaxed mt-3">{tx(item.goal)}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Rekap Pelaksanaan Tugas, moved here from the home page */}
        <TaskRecapSection defaultOpen />
      </div>
    </div>
  );
}

export default PlanPage;
