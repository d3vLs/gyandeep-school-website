import type { Metadata } from "next";
import { CheckCircle2, FileText } from "lucide-react";
import { ContactPhone } from "@/components/ContactPhone";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { schoolData } from "@/data/school";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admission process, required documents, and online admission enquiry for Gyan Deep Public School, Ghallour.",
};

export default function AdmissionsPage() {
  return (
    <div>
      <PageHeader
        badge={`Session ${schoolData.admissions.session}`}
        title="Admissions"
        subtitle={`Admissions open for ${schoolData.admissions.classes}. Submit an enquiry online or visit our school office in Ghallour.`}
      />

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Process & Documents */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
                Admission Process
              </h2>
              <ol className="space-y-3.5 text-sm text-slate-600">
                {schoolData.admissions.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  Documents Required
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {schoolData.admissions.documentsRequired.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
              <p className="text-sm font-semibold text-slate-900 mb-1">
                Need immediate help with admissions?
              </p>
              <p className="text-sm text-slate-600 mb-3">
                Call the school office directly during working hours.
              </p>
              <ContactPhone
                className="text-sm font-bold text-[var(--primary)] lg:hover:no-underline hover:underline"
                iconClassName="w-4 h-4"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Online Admission Enquiry
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Fill in the details below and our admission coordinator will get
                in touch with fee details and next steps.
              </p>
              <EnquiryForm mode="admission" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
