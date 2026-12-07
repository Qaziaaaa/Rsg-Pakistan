"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Trash2,
  Pencil,
  Check,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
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
  const [filterAlbum, setFilterAlbum] = useState<"All" | GalleryAlbum>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAlbum, setEditAlbum] = useState<GalleryAlbum>("Workshops");
  const [editEventId, setEditEventId] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryImageDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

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
    setBanner(null);
    let savedCount = 0;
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
        setBanner({
          type: "error",
          text: err.error || "Failed to save gallery image.",
        });
      } else {
        savedCount++;
      }
    }
    if (savedCount > 0) {
      setBanner({
        type: "success",
        text: `Added ${savedCount} ${savedCount === 1 ? "photograph" : "photographs"} to ${album}.`,
      });
    }
    await loadData();
  };

  const startEdit = (img: GalleryImageDTO) => {
    setEditingId(img._id);
    setEditTitle(img.title);
    setEditAlbum(img.album);
    setEditEventId(
      typeof img.eventId === "string" ? img.eventId : ""
    );
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          album: editAlbum,
          eventId: editEventId || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBanner({
          type: "error",
          text: data.error || "Failed to update photo details.",
        });
        return;
      }
      setEditingId(null);
      setBanner({
        type: "success",
        text: "Photo details updated.",
      });
      await loadData();
    } finally {
      setSavingEdit(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/gallery/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setImages((prev) => prev.filter((img) => img._id !== deleteTarget._id));
        setBanner({
          type: "success",
          text: `"${deleteTarget.title}" removed from gallery.`,
        });
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const filteredImages =
    filterAlbum === "All"
      ? images
      : images.filter((img) => img.album === filterAlbum);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">
          Manage Photo Gallery
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Upload one or multiple photos at once, organize them into albums, or
          edit titles anytime.
        </p>
      </div>

      {banner && (
        <div
          role="status"
          className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-sm font-medium ${
            banner.type === "success"
              ? "border-[#087A35]/30 bg-[#EAF4EC] text-[#064421]"
              : "border-[#b91c1c]/30 bg-[#fef2f2] text-[#b91c1c]"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087A35]" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      <div className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-5">
        <h2 className="text-lg font-bold text-[#111111]">Upload Photographs</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Photo Title / Label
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
              Link to an Event (optional)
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
          label="Choose One or Multiple Photos (JPEG, PNG, WebP, AVIF up to 5MB each)"
          folder="gallery"
          multiple
          onMultiUpload={handleMultiUpload}
        />
      </div>

      {/* Gallery Grid */}
      <div className="rounded-2xl border border-[#087A35]/12 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-lg font-bold text-[#111111]">
            Uploaded Photographs ({filteredImages.length})
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {(["All", ...ALBUMS] as const).map((alb) => (
              <button
                key={alb}
                type="button"
                onClick={() => setFilterAlbum(alb)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  filterAlbum === alb
                    ? "bg-[#087A35] text-white"
                    : "border border-[#087A35]/15 bg-[#F7F9F7] text-[#064421] hover:bg-[#EAF4EC]"
                }`}
              >
                {alb}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
            ))}
          </div>
        ) : filteredImages.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#6B7280]">
            No photographs in this album yet.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredImages.map((img) => {
              const isEditing = editingId === img._id;
              return (
                <div
                  key={img._id}
                  className="overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7]"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={img.imageUrl}
                      alt={img.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  {isEditing ? (
                    <div className="space-y-2.5 p-3.5 bg-white border-t border-[#087A35]/12">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Photo title"
                        className="w-full rounded-lg border border-[#6B7280]/40 bg-[#F7F9F7] px-2.5 py-1.5 text-xs font-medium"
                      />
                      <select
                        value={editAlbum}
                        onChange={(e) =>
                          setEditAlbum(e.target.value as GalleryAlbum)
                        }
                        className="w-full rounded-lg border border-[#6B7280]/40 bg-[#F7F9F7] px-2.5 py-1.5 text-xs"
                      >
                        {ALBUMS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                      <select
                        value={editEventId}
                        onChange={(e) => setEditEventId(e.target.value)}
                        className="w-full rounded-lg border border-[#6B7280]/40 bg-[#F7F9F7] px-2.5 py-1.5 text-xs"
                      >
                        <option value="">No linked event</option>
                        {events.map((ev) => (
                          <option key={ev._id} value={ev._id}>
                            {ev.title}
                          </option>
                        ))}
                      </select>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={savingEdit}
                          onClick={() => saveEdit(img._id)}
                          className="btn-clay-primary flex-1 py-1.5 text-xs"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {savingEdit ? "Saving..." : "Save"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="btn-clay-secondary px-2.5 py-1.5 text-xs"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2 p-3.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#111111]">
                          {img.title}
                        </p>
                        <p className="truncate text-xs text-[#087A35]">
                          {img.album}
                          {img.eventTitle ? ` · ${img.eventTitle}` : ""}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEdit(img)}
                          aria-label={`Edit ${img.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#087A35]/15 bg-white text-[#064421] hover:bg-[#EAF4EC] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(img)}
                          aria-label={`Delete ${img.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#fef2f2] text-[#b91c1c] hover:bg-[#fee2e2] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Photograph?"
        message={`Remove "${deleteTarget?.title}" from the gallery?`}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
