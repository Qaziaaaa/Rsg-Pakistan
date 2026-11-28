import { Suspense } from "react";
import type { Metadata } from "next";
import { getGalleryImages } from "@/lib/data";
import { GalleryGridWithLightbox } from "@/components/GalleryGridWithLightbox";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual archive of workshops, webinars, seminars, conferences, and community activities from iCB Regional Student Group Pakistan.",
};

async function GalleryContent() {
  const { images } = await getGalleryImages({ limit: 48 });
  return <GalleryGridWithLightbox images={images} />;
}

export default function GalleryPage() {
  return (
    <div>
      <section className="bg-molecular-pattern border-b border-[#087A35]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase">
            Visual Archive
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Moments That Bring Us Together.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            A glimpse into our workshops, webinars, seminars, conferences, and
            community activities.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
              ))}
            </div>
          }
        >
          <GalleryContent />
        </Suspense>
      </div>
    </div>
  );
}
