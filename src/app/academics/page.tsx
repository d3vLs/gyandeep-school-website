import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Clock, Calendar, FileCheck2, Users, Bell } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoticeArchiveList } from "@/components/NoticeArchiveList";
import { schoolData } from "@/data/school";
import { getPublicNotices } from "@/lib/supabase";

async function LiveNoticesArchive() {
  await connection();
  const notices = await getPublicNotices(50);
  return <NoticeArchiveList notices={notices} />;
}

export const metadata: Metadata = {
  title: "Academics",
  description:
    "School timings, visiting hours, holiday list, and affiliation details for Gyan Deep Public School, Ghallour.",
};

export default function AcademicsPage() {
  return (
    <div>
      <PageHeader
        badge="Academics"
        title="Academics, Timings & Affiliation"
        subtitle="Academic schedules, parent visiting hours, holiday calendar, and school affiliation information."
      />

      {/* School Timings & Visiting Hours */}
      <section id="timings" className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <Clock className="w-6 h-6 text-[var(--primary)]" />
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                School Timings
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  {schoolData.timings.regular.label}
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {schoolData.timings.regular.hours}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Morning Assembly: {schoolData.timings.regular.assembly}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  Office Hours
                </p>
                <p className="text-xl font-bold text-slate-900 mt-1">
                  {schoolData.timings.officeHours}
                </p>
              </div>
            </div>
          </div>

          <div id="visiting" className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <Users className="w-6 h-6 text-[var(--accent)]" />
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Visiting Hours
              </h2>
            </div>
            <div className="space-y-3">
              {schoolData.timings.visitingHours.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Holiday List */}
      <section id="holidays" className="py-14 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <Calendar className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Annual Holiday List
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Occasion</th>
                  <th className="px-5 py-3.5 font-semibold">Date</th>
                  <th className="px-5 py-3.5 font-semibold">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schoolData.holidays.map((h) => (
                  <tr key={h.occasion}>
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {h.occasion}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{h.date}</td>
                    <td className="px-5 py-3.5 text-slate-500">{h.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Affiliation & Mandatory Disclosure */}
      <section id="affiliation" className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <FileCheck2 className="w-6 h-6 text-[var(--primary)]" />
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                Recognition &amp; Mandatory Disclosure
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Official school recognition and board details for{" "}
              {schoolData.name}, {schoolData.contact.addressLine1},{" "}
              {schoolData.contact.addressLine2}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500 uppercase font-semibold">
                  School Name
                </p>
                <p className="font-semibold text-slate-900 mt-1">
                  {schoolData.name}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500 uppercase font-semibold">
                  Board Affiliation
                </p>
                <p className="font-semibold text-slate-900 mt-1">
                  {schoolData.board}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500 uppercase font-semibold">
                  Recognition Number
                </p>
                <p className="font-semibold text-slate-900 mt-1">
                  {schoolData.recognitionNo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Notice Board & Updates Archive */}
      <section id="notices" className="py-14 bg-slate-100/80 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <Bell className="w-6 h-6 text-[var(--accent)]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Notice Board &amp; Updates
            </h2>
          </div>
          <Suspense
            fallback={
              <div className="text-sm text-slate-500 py-4">
                Loading notices...
              </div>
            }
          >
            <LiveNoticesArchive />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
