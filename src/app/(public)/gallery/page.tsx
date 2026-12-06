import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryImages } from "@/lib/data";
import { GalleryGridWithLightbox } from "@/components/GalleryGridWithLightbox";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual archive of workshops, webinars, seminars, conferences, and community activities from ISCB-SC RSG Pakistan.",
};

const PAGE_SIZE = 18;

async function GalleryContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ album?: string; page?: string }>;
}) {
  const params = await searchParamsPromise;
  const activeAlbum = params.album || "All";
  const page = Math.max(1, Number(params.page || 1));

  const { images, total } = await getGalleryImages({
    album: activeAlbum,
    page,
    limit: PAGE_SIZE,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <GalleryGridWithLightbox images={images} />

      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={`/gallery?page=${page - 1}${activeAlbum !== "All" ? `&album=${encodeURIComponent(activeAlbum)}` : ""}`}
              className="btn-clay-secondary px-4 py-2 text-sm"
            >
              Previous
            </Link>
          )}
          <span className="text-sm font-medium text-[#6B7280]">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/gallery?page=${page + 1}${activeAlbum !== "All" ? `&album=${encodeURIComponent(activeAlbum)}` : ""}`}
              className="btn-clay-secondary px-4 py-2 text-sm"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </>
  );
}

export default function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ album?: string; page?: string }>;
}) {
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
          <GalleryContent searchParamsPromise={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
