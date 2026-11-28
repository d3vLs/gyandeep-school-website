import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { PageHeader } from "@/components/PageHeader";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { getPublicGalleryPhotos } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of Gyan Deep Public School, Ghallour, Jwalamukhi, Kangra.",
};

async function LiveGallery() {
  await connection();
  const records = await getPublicGalleryPhotos();
  const photos = records.map((r) => ({
    src: r.image_url,
    alt: r.caption,
    caption: r.caption,
    category: r.category,
  }));

  return (
    <Reveal>
      <GalleryGrid photos={photos} />
    </Reveal>
  );
}

export default function GalleryPage() {
  return (
    <div>
      <PageHeader
        badge="Photo Gallery"
        title="Campus & Activities Gallery"
        subtitle="Memories, campus views, school trips, and student life at Gyan Deep Public School, Ghallour. Click any photo to enlarge."
      />

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="text-center py-12 text-sm text-slate-500">
                Loading gallery photos...
              </div>
            }
          >
            <LiveGallery />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
