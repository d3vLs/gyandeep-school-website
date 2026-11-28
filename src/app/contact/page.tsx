import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactPhone } from "@/components/ContactPhone";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { schoolData } from "@/data/school";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Gyan Deep Public School, Vill. Ghallour, Tehsil Jwalamukhi, Distt. Kangra, Himachal Pradesh.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        badge="Contact Us"
        title="Get in Touch"
        subtitle="We welcome parents and visitors to reach out by phone, email, or in person at our Ghallour campus."
      />

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[var(--primary)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">School Address</h2>
                <a
                  href={schoolData.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-[var(--primary)] hover:underline mt-1 leading-relaxed inline-block"
                >
                  {schoolData.name}
                  <br />
                  {schoolData.contact.addressLine1}
                  <br />
                  {schoolData.contact.addressLine2}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[var(--primary)] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">Phone</h2>
                <div className="mt-1">
                  <ContactPhone
                    className="text-sm text-[var(--primary)] font-medium lg:hover:no-underline hover:underline"
                    iconClassName="hidden"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[var(--primary)] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">Email</h2>
                <a
                  href={schoolData.contact.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--primary)] font-medium hover:underline mt-1 inline-block"
                >
                  {schoolData.contact.email}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-[var(--accent)] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">Office Hours</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Monday – Saturday: 9:00 AM – 3:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Send a Message
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Have a question for the school office? Send us a message below.
              </p>
              <EnquiryForm mode="contact" />
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
            <iframe
              title="Gyan Deep Public School Location Map"
              src={schoolData.contact.mapEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
