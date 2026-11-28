import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Award } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { schoolData } from "@/data/school";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gyan Deep Public School, Ghallour — our mission, vision, director's message, facilities, faculty, and PTA.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="About Us"
        title="About Gyan Deep Public School"
        subtitle="Committed to nurturing academic excellence, strong values, and holistic development in Vill. Ghallour, Tehsil Jwalamukhi."
      />

      {/* Introduction */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
              {schoolData.welcome.heading}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              {schoolData.welcome.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <Image
                src={schoolData.images.about}
                alt="Gyan Deep Public School Campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="py-14 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0}>
            <div className="h-full bg-white rounded-2xl p-8 border border-slate-200 shadow-sm card-hover">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[var(--primary)] flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-3">
                {schoolData.mission.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {schoolData.mission.text}
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full bg-white rounded-2xl p-8 border border-slate-200 shadow-sm card-hover">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-[var(--accent)] flex items-center justify-center mb-4">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-3">
                {schoolData.vision.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {schoolData.vision.text}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Director's Desk */}
      <section id="director" className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
              Leadership Message
            </span>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-1">
              Managing Director&apos;s Desk (MD)
            </h2>
            <p className="text-sm font-medium text-[var(--primary)] mb-6">
              {schoolData.directorDesk.name} — {schoolData.directorDesk.designation}
            </p>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              {schoolData.directorDesk.message.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-14 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8 text-center">
            Campus Facilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolData.facilities.map((fac, idx) => (
              <Reveal key={fac.title} delay={idx * 60}>
                <div className="h-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm card-hover">
                  <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
                    {fac.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section id="staff" className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Award className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Faculty &amp; Staff
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Designation</th>
                  <th className="px-4 py-3 font-semibold">Qualification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schoolData.staff.map((member, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {member.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{member.role}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {member.qualification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
