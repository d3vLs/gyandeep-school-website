"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, MapPin, Menu, X, ChevronDown, GraduationCap } from "lucide-react";
import { ContactPhone } from "@/components/ContactPhone";
import { schoolData } from "@/data/school";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-[var(--primary)] text-white/95 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <ContactPhone
              className="hover:text-amber-300 transition-colors"
              iconClassName="w-3.5 h-3.5 text-amber-400"
            />
            <a
              href={schoolData.contact.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{schoolData.contact.email}</span>
            </a>
          </div>
          <a
            href={schoolData.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-white/85 hover:text-amber-300 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {schoolData.contact.addressLine1}, {schoolData.contact.addressLine2}
            </span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[var(--primary)] text-amber-300 flex items-center justify-center shadow-sm group-hover:bg-[var(--primary-light)] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-300">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="block font-serif text-base sm:text-xl font-bold text-slate-900 leading-tight">
                {schoolData.name}
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-[var(--primary)] tracking-wide">
                Ghallour, Jwalamukhi • Kangra (H.P.)
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {schoolData.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[var(--primary)] bg-emerald-50"
                          : "text-slate-700 hover:text-[var(--primary)] hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </Link>
                    {openDropdown === item.label && (
                      <div className="absolute left-0 top-full pt-1 w-56 animate-fade-in-down">
                        <div className="bg-white rounded-xl shadow-lg border border-slate-100 py-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-[var(--primary)] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[var(--primary)] bg-emerald-50"
                      : "text-slate-700 hover:text-[var(--primary)] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admissions"
              className="ml-3 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-amber-700 text-white text-sm font-semibold shadow-sm btn-interactive"
            >
              Admissions Open
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden relative z-50 inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 touch-manipulation select-none cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[60] lg:hidden bg-white flex flex-col overscroll-contain"
        >
          {/* Drawer Header */}
          <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 h-16 border-b border-slate-200 bg-white">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[var(--primary)] text-amber-300 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-serif text-base font-bold text-slate-900">
                {schoolData.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 touch-manipulation cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Links */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-1">
            {schoolData.navigation.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-emerald-50 hover:text-[var(--primary)]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-5 space-y-1 pb-1">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-1.5 text-sm text-slate-600 hover:text-[var(--primary)]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pinned Bottom CTA */}
          <div className="shrink-0 border-t border-slate-200 bg-white p-4">
            <Link
              href="/admissions"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-xl bg-[var(--accent)] hover:bg-amber-700 text-white font-semibold shadow-sm transition-colors"
            >
              Apply / Admission Enquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
