import Link from "next/link";
import { Mail, MapPin, GraduationCap, ArrowUpRight } from "lucide-react";
import { ContactPhone } from "@/components/ContactPhone";
import { schoolData } from "@/data/school";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* School Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[var(--primary)] text-amber-300 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white leading-tight">
                  {schoolData.name}
                </h3>
                <p className="text-xs text-amber-400">Ghallour, Jwalamukhi</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              {schoolData.tagline}
            </p>
            <p className="text-xs text-slate-500">
              Board: {schoolData.board} • Recognition No.: {schoolData.recognitionNo}
            </p>
          </div>

          {/* Address & Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Our Address
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={schoolData.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-amber-300 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <span>
                    {schoolData.name}
                    <br />
                    {schoolData.contact.addressLine1}
                    <br />
                    {schoolData.contact.addressLine2}
                  </span>
                </a>
              </li>
              <li>
                <ContactPhone
                  className="gap-2.5 hover:text-amber-300 transition-colors"
                  iconClassName="w-4 h-4 text-amber-400 shrink-0"
                />
              </li>
              <li>
                <a
                  href={schoolData.contact.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-amber-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{schoolData.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About School & Mission", href: "/about" },
                { label: "Facilities & Campus", href: "/about#facilities" },
                { label: "School Timings & Holidays", href: "/academics" },
                { label: "Affiliation & Disclosure", href: "/academics#affiliation" },
                { label: "Admissions Enquiry", href: "/admissions" },
                { label: "Photo Gallery", href: "/gallery" },
                { label: "Contact & Directions", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 hover:text-amber-300 transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Notices */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Recent Notices
            </h4>
            <ul className="space-y-3 text-sm">
              {schoolData.notices.map((notice) => (
                <li key={notice.id} className="border-l-2 border-amber-500/70 pl-3">
                  <p className="font-medium text-slate-200 leading-snug">
                    {notice.title}
                  </p>
                  <span className="text-xs text-slate-400">{notice.date}</span>
                </li>
              ))}
            </ul>
            <a
              href={schoolData.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
            >
              <span>Open School Location on Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © 2026 {schoolData.name}, Ghallour. All rights
            reserved.
          </p>
          <p>Ghallour, Tehsil Jwalamukhi, Distt. Kangra (H.P.)</p>
        </div>
      </div>
    </footer>
  );
}
