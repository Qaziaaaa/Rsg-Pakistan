"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import type { EventDTO, GalleryAlbum, GalleryImageDTO } from "@/types";

const ALBUMS: GalleryAlbum[] = [
  "Workshops",
  "Webinars",
  "Seminars",
  "Conferences",
  "Community Activities",
];

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImageDTO[]>([]);
  const [events, setEvents] = useState<EventDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [album, setAlbum] = useState<GalleryAlbum>("Workshops");
  const [titlePrefix, setTitlePrefix] = useState("Community Activity Photo");
  const [eventId, setEventId] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [galRes, evtRes] = await Promise.all([
        fetch("/api/gallery?limit=60"),
        fetch("/api/events?all=true&limit=50"),
      ]);
      const galData = await galRes.json();
      const evtData = await evtRes.json();
      if (galData.images) setImages(galData.images);
      if (evtData.events) setEvents(evtData.events);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.all([
      fetch("/api/gallery?limit=60").then((res) => res.json()),
      fetch("/api/events?all=true&limit=50").then((res) => res.json()),
    ])
      .then(([galData, evtData]) => {
        if (galData.images) setImages(galData.images);
        if (evtData.events) setEvents(evtData.events);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleMultiUpload = async (
    assets: Array<{ url: string; publicId: string }>
  ) => {
    setFeedback(null);
    for (let i = 0; i < assets.length; i++) {
      const asset = assets[i];
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrl: asset.url,
          cloudinaryPublicId: asset.publicId,
          title:
            assets.length > 1
              ? `${titlePrefix.trim() || album} #${i + 1}`
              : titlePrefix.trim() || album,
          album,
          eventId: eventId || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setFeedback(err.error || "Failed to save gallery image.");
      }
    }
    await loadData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this photograph from the gallery?")) return;
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setImages((prev) => prev.filter((img) => img._id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">Manage Gallery</h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Upload multiple photographs, organize them into albums, and associate
          them with events.
        </p>
      </div>

      <div className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-5">
        <h2 className="text-lg font-bold text-[#111111]">Upload Photographs</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Image Title / Prefix
            </label>
            <input
              type="text"
              value={titlePrefix}
              onChange={(e) => setTitlePrefix(e.target.value)}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Album
            </label>
            <select
              value={album}
              onChange={(e) => setAlbum(e.target.value as GalleryAlbum)}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            >
              {ALBUMS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Associate with Event (optional)
            </label>
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            >
              <option value="">None</option>
              {events.map((ev) => (
                <option key={ev._id} value={ev._id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <CloudinaryUploadField
          label="Select One or Multiple Images (JPEG, PNG, WebP, AVIF up to 5MB)"
          folder="gallery"
          multiple
          onMultiUpload={handleMultiUpload}
        />

        {feedback && (
          <p className="text-sm font-medium text-[#b91c1c]">{feedback}</p>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="rounded-2xl border border-[#087A35]/12 bg-white p-6 shadow-xs">
        <h2 className="mb-4 text-lg font-bold text-[#111111]">
          Uploaded Photographs ({images.length})
        </h2>

        {loading ? (
          <p className="text-sm text-[#6B7280]">Loading gallery...</p>
        ) : images.length === 0 ? (
          <p className="text-sm text-[#6B7280]">No photographs uploaded yet.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <div
                key={img._id}
                className="overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7]"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={img.imageUrl}
                    alt={img.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111111]">
                      {img.title}
                    </p>
                    <p className="text-xs text-[#087A35]">{img.album}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(img._id)}
                    aria-label={`Delete ${img.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fef2f2] text-[#b91c1c] hover:bg-[#fee2e2] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
