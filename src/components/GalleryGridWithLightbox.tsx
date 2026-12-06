"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Calendar } from "lucide-react";
import type { GalleryImageDTO } from "@/types";

const ALBUMS = [
  "All",
  "Workshops",
  "Webinars",
  "Seminars",
  "Conferences",
  "Community Activities",
] as const;

export function GalleryGridWithLightbox({
  images,
}: {
  images: GalleryImageDTO[];
}) {
  const [selectedAlbum, setSelectedAlbum] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredImages =
    selectedAlbum === "All"
      ? images
      : images.filter((img) => img.album === selectedAlbum);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setActiveIndex(null);
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", handleBackdropClick);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("click", handleBackdropClick);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  // Keyboard navigation inside open lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, showPrev, showNext]);

  const activeImage =
    activeIndex !== null ? filteredImages[activeIndex] ?? null : null;

  return (
    <div>
      {/* Album Filter Tabs */}
      <div
        role="tablist"
        aria-label="Gallery albums"
        className="mb-10 flex flex-wrap gap-2"
      >
        {ALBUMS.map((album) => {
          const active = selectedAlbum === album;
          return (
            <button
              key={album}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedAlbum(album);
                setActiveIndex(null);
              }}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-[#087A35] text-white shadow-sm"
                  : "border border-[#087A35]/15 bg-white text-[#064421] hover:bg-[#EAF4EC]"
              }`}
            >
              {album}
            </button>
          );
        })}
      </div>

      {filteredImages.length === 0 ? (
        <div className="rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] px-6 py-16 text-center">
          <p className="text-base font-medium text-[#111111]">
            No photographs in this album yet.
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Check back soon as we archive more community moments.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredImages.map((img, index) => (
            <figure
              key={img._id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`View ${img.title} in lightbox`}
                className="block w-full cursor-zoom-in text-left focus-visible:outline-3 focus-visible:outline-[#087A35]"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={img.imageUrl}
                    alt={img.title}
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={75}
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/30 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                    <p className="text-sm font-semibold text-white">
                      {img.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#EAF4EC]">
                      {img.album}
                      {img.eventTitle ? ` · ${img.eventTitle}` : ""}
                    </p>
                  </div>
                </div>
              </button>
            </figure>
          ))}
        </div>
      )}

      {/* Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92vh] w-[94vw] max-w-5xl rounded-2xl border border-white/15 bg-[#111111] p-0 text-white shadow-2xl"
      >
        {activeImage && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <h1 id="lightbox-title" className="text-base font-semibold text-white">
                  {activeImage.title}
                </h1>
                <p className="mt-0.5 flex items-center gap-2 text-xs text-white/70">
                  <span>{activeImage.album}</span>
                  {activeImage.eventTitle && <span>· {activeImage.eventTitle}</span>}
                  <span className="inline-flex items-center gap-1">
                    · <Calendar className="h-3 w-3" aria-hidden="true" />
                    {new Date(activeImage.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-[50vh] max-h-[75vh] items-center justify-center bg-black p-4">
              <Image
                src={activeImage.imageUrl}
                alt={activeImage.title}
                width={1400}
                height={1000}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white border border-white/20 transition-colors hover:bg-[#087A35] cursor-pointer"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white border border-white/20 transition-colors hover:bg-[#087A35] cursor-pointer"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
