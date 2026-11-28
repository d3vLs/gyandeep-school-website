"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ContactPhone } from "@/components/ContactPhone";
import { schoolData } from "@/data/school";

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export function HeroSlider({ slides: customSlides }: { slides?: HeroSlide[] }) {
  const slides =
    customSlides && customSlides.length > 0
      ? customSlides
      : schoolData.images.sliders;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-slate-900">
      {slides.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={idx === 0}
            loading={idx === 0 ? "eager" : "lazy"}
            fetchPriority={idx === 0 ? "high" : "auto"}
            sizes="100vw"
            className={`object-cover transition-transform duration-[6000ms] ease-out ${
              idx === current ? "scale-105" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-slate-900/30" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-medium mb-4">
            Ghallour • Tehsil Jwalamukhi • Distt. Kangra (H.P.)
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            {schoolData.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-7">
            {slides[current]?.caption || schoolData.tagline} — providing
            value-based education, discipline, and holistic growth for students
            across the Jwalamukhi &amp; Kangra region.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-amber-700 text-white font-semibold shadow-lg btn-interactive"
            >
              <span>Admissions Enquiry</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur text-white font-semibold border border-white/25 btn-interactive"
            >
              <span>Explore Our School</span>
            </Link>
            <ContactPhone
              className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-xl text-amber-200 hover:text-white text-sm font-medium transition-colors"
              iconClassName="w-4 h-4"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 text-white items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === current ? "w-8 bg-amber-400" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
