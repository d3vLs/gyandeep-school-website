"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ArrowLeft,
  FolderOpen,
  Images,
} from "lucide-react";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  category?: string;
}

const PAGE_SIZE = 12;

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  // null = show Category Album Cards; string = show photos inside that category
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const albums = useMemo(() => {
    const map = new Map<string, GalleryPhoto[]>();
    for (const photo of photos) {
      const cat = photo.category || "Campus";
      const list = map.get(cat) || [];
      list.push(photo);
      map.set(cat, list);
    }
    return Array.from(map.entries()).map(([category, items]) => ({
      category,
      count: items.length,
      cover: items[0],
      items,
    }));
  }, [photos]);

  const activePhotos = useMemo(() => {
    if (!selectedCategory) return [];
    return photos.filter((p) => (p.category || "Campus") === selectedCategory);
  }, [photos, selectedCategory]);

  const displayedPhotos = activePhotos.slice(0, visibleCount);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) =>
          i === null ? 0 : (i + 1) % displayedPhotos.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null
            ? 0
            : (i - 1 + displayedPhotos.length) % displayedPhotos.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, displayedPhotos.length]);

  // 1. Category Album Cards View
  if (selectedCategory === null) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => (
          <button
            key={album.category}
            type="button"
            onClick={() => {
              setSelectedCategory(album.category);
              setVisibleCount(PAGE_SIZE);
              setActiveIndex(null);
            }}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          >
            <div className="relative h-64 w-full overflow-hidden bg-slate-100">
              <Image
                src={album.cover.src}
                alt={album.category}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 mb-0.5">
                    <FolderOpen className="w-3.5 h-3.5" />
                    Album
                  </span>
                  <h3 className="font-serif text-xl font-bold leading-tight">
                    {album.category}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold shrink-0">
                  <Images className="w-3.5 h-3.5" />
                  {album.count} {album.count === 1 ? "Photo" : "Photos"}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  // 2. Photos Inside Selected Category
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory(null);
            setActiveIndex(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-[var(--primary)] text-slate-800 text-sm font-semibold btn-interactive cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Categories</span>
        </button>
        <div className="text-sm text-slate-600">
          <span className="font-serif text-lg font-bold text-slate-900 mr-2">
            {selectedCategory}
          </span>
          ({activePhotos.length} {activePhotos.length === 1 ? "photo" : "photos"})
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedPhotos.map((photo, idx) => (
          <div
            key={`${photo.src}-${idx}`}
            onClick={() => {
              if (window.innerWidth >= 1024) {
                setActiveIndex(idx);
              }
            }}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover lg:cursor-pointer"
          >
            <div className="relative h-64 w-full overflow-hidden bg-slate-100">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover lg:group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="hidden lg:flex absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/25 transition-colors duration-300 items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-semibold shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                  View Photo
                </span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-medium text-slate-800 lg:group-hover:text-[var(--primary)] transition-colors">
                {photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < activePhotos.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
            className="px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-[var(--primary)] text-slate-800 font-semibold text-sm btn-interactive cursor-pointer"
          >
            Load More Photos ({activePhotos.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeIndex !== null && displayedPhotos[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + displayedPhotos.length) %
                  displayedPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
          >
            <div className="relative w-full h-[60vh] sm:h-[72vh]">
              <Image
                src={displayedPhotos[activeIndex].src}
                alt={displayedPhotos[activeIndex].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-slate-950/80 text-white flex items-center justify-between gap-4">
              <p className="text-sm font-medium">
                {displayedPhotos[activeIndex].caption}
              </p>
              <span className="text-xs text-slate-400 shrink-0">
                {activeIndex + 1} / {displayedPhotos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % displayedPhotos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}
