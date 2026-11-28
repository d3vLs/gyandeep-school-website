import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  CheckCircle2,
  Clock,
  Calendar,
  BookOpen,
  Monitor,
  FlaskConical,
  Trophy,
  Bus,
  ShieldCheck,
  ArrowRight,
  Bell,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { Reveal } from "@/components/Reveal";
import { schoolData, type FacilityItem } from "@/data/school";
import { getPublicGalleryPhotos, getPublicNotices } from "@/lib/supabase";

const iconMap: Record<FacilityItem["icon"], React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Monitor,
  FlaskConical,
  Trophy,
  Bus,
  ShieldCheck,
};

async function LiveNoticesList() {
  await connection();
  const notices = await getPublicNotices(3);
  return (
    <div className="space-y-4">
      {notices.map((notice) => (
        <div
          key={notice.id}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-[var(--primary)]">
              {notice.category}
            </span>
            <span className="text-xs text-slate-500">{notice.date}</span>
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">{notice.title}</h3>
          <p className="text-sm text-slate-600">{notice.summary}</p>
        </div>
      ))}
    </div>
  );
}

async function LiveHeroSlider() {
  await connection();
  const photos = await getPublicGalleryPhotos(4);
  const slides = photos.map((p) => ({
    src: p.image_url,
    alt: p.caption,
    caption: p.caption,
  }));
  return <HeroSlider slides={slides} />;
}

async function LiveGalleryPreview() {
  await connection();
  const photos = await getPublicGalleryPhotos(4);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {photos.map((img) => (
        <Link
          key={img.id}
          href="/gallery"
          className="group relative h-44 sm:h-52 rounded-xl overflow-hidden border border-slate-200 bg-slate-200"
        >
          <Image
            src={img.image_url}
            alt={img.caption}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero Carousel (Latest 4 Gallery Photos) */}
      <Suspense
        fallback={
          <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] bg-gradient-to-r from-slate-950 via-[var(--primary)] to-slate-900 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-medium mb-4">
                  Ghallour • Tehsil Jwalamukhi • Distt. Kangra (H.P.)
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  {schoolData.name}
                </h1>
              </div>
            </div>
          </section>
        }
      >
        <LiveHeroSlider />
      </Suspense>

      {/* Quick Stats Strip */}
      <section className="bg-[var(--primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
            {schoolData.stats.map((stat) => (
              <div key={stat.label} className="sm:border-l sm:border-emerald-700/70 sm:pl-5 first:border-l-0 first:pl-0">
                <p className="text-xl sm:text-2xl font-bold text-amber-300">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome & About Section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 relative">
              <div className="relative h-[320px] sm:h-[420px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                <Image
                  src={schoolData.images.about}
                  alt="Gyan Deep Public School Campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-lg border border-slate-100 p-4 max-w-xs card-hover">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Kangra District, H.P.
                </p>
                <p className="font-serif text-base font-bold text-slate-900 mt-0.5">
                  Serving Ghallour &amp; Jwalamukhi Families
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={100} className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
                About Our School
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-5">
                {schoolData.welcome.heading}
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed mb-6">
                {schoolData.welcome.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Salient Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                {schoolData.welcome.salientFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white text-sm font-semibold btn-interactive"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/about#director"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 hover:border-[var(--primary)] text-slate-800 text-sm font-semibold btn-interactive"
                >
                  <span>MD&apos;s Desk</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Notices & School Timings */}
      <section className="py-14 sm:py-16 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Notice Board */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-[var(--accent)] flex items-center justify-center">
                    <Bell className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-slate-900">
                    Notice Board &amp; Updates
                  </h2>
                </div>
                <Link
                  href="/academics#notices"
                  className="text-xs font-semibold text-[var(--primary)] hover:underline"
                >
                  View All Notices →
                </Link>
              </div>

              <Suspense
                fallback={
                  <div className="text-sm text-slate-500 py-6">
                    Loading latest notices...
                  </div>
                }
              >
                <LiveNoticesList />
              </Suspense>
            </div>

            {/* Timings & Visiting Hours */}
            <div className="lg:col-span-5 bg-[var(--primary)] text-white rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-9 h-9 rounded-lg bg-white/15 text-amber-300 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold">
                    School Timings
                  </h2>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                    <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                      {schoolData.timings.regular.label}
                    </p>
                    <p className="text-2xl font-bold mt-1">
                      {schoolData.timings.regular.hours}
                    </p>
                    <p className="text-xs text-emerald-100/85 mt-1">
                      Morning Assembly: {schoolData.timings.regular.assembly}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                    <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                      Office Hours
                    </p>
                    <p className="text-lg font-bold mt-1">
                      {schoolData.timings.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm text-emerald-100">
                  <Calendar className="w-4 h-4 text-amber-300" />
                  Visiting Hours &amp; Holidays
                </span>
                <Link
                  href="/academics"
                  className="text-sm font-semibold text-amber-300 hover:text-amber-200"
                >
                  View Schedule →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
              Campus Life
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Facilities &amp; Student Support
            </h2>
            <p className="text-slate-600">
              Everything students need to learn comfortably, stay active, and
              grow in a safe environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolData.facilities.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="group h-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm card-hover">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white group-hover:scale-110 flex items-center justify-center mb-4 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-14 sm:py-16 bg-slate-100/80 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-1">
                Campus Moments
              </span>
              <h2 className="font-serif text-3xl font-bold text-slate-900">
                School Photo Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-44 sm:h-52 rounded-xl bg-slate-200 animate-pulse"
                  />
                ))}
              </div>
            }
          >
            <LiveGalleryPreview />
          </Suspense>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[var(--primary)] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold mb-3">
            Admissions Open for Session {schoolData.admissions.session}
          </h2>
          <p className="text-emerald-100 max-w-2xl mx-auto mb-7">
            Have questions about admissions, fee structure, or transport routes
            around Ghallour &amp; Jwalamukhi? Reach out to our office today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-amber-700 text-white font-semibold transition-colors"
            >
              Submit Admission Enquiry
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-white text-[var(--primary)] hover:bg-slate-100 font-semibold transition-colors"
            >
              Contact School Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
