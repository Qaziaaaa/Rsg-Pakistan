"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  CheckCircle2,
  EyeOff,
  Pencil,
  X,
  AlertCircle,
  Megaphone,
} from "lucide-react";
import type { AnnouncementDTO } from "@/types";

export default function AdminAnnouncementsPage() {
  const [items, setItems] = useState<AnnouncementDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/announcements?all=true");
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Failed to load announcements.",
        });
        return;
      }
      if (data.announcements) setItems(data.announcements);
    } catch {
      setStatus({
        type: "error",
        text: "Network error while loading announcements.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/announcements?all=true")
      .then(async (res) => {
        const data = await res.json();
        if (!active) return;
        if (!res.ok) {
          setStatus({
            type: "error",
            text: data.error || "Failed to load announcements.",
          });
          return;
        }
        if (data.announcements) setItems(data.announcements);
      })
      .catch(() => {
        if (active) {
          setStatus({
            type: "error",
            text: "Network error while loading announcements.",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setIsPublished(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const isEditing = Boolean(editingId);
      const res = await fetch(
        isEditing ? `/api/announcements/${editingId}` : "/api/announcements",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content, isPublished }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Failed to save announcement.",
        });
        return;
      }
      resetForm();
      setStatus({
        type: "success",
        text: isEditing
          ? "Announcement updated successfully."
          : "Announcement created successfully.",
      });
      await load();
    } catch {
      setStatus({
        type: "error",
        text: "Network error while saving announcement.",
      });
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: AnnouncementDTO) => {
    setEditingId(item._id);
    setTitle(item.title);
    setContent(item.content);
    setIsPublished(item.isPublished);
    setStatus(null);
  };

  const togglePublish = async (item: AnnouncementDTO) => {
    setStatus(null);
    try {
      const res = await fetch(`/api/announcements/${item._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !item.isPublished }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Failed to update visibility.",
        });
        return;
      }
      setItems((prev) =>
        prev.map((a) =>
          a._id === item._id ? { ...a, isPublished: !a.isPublished } : a
        )
      );
      setStatus({
        type: "success",
        text: !item.isPublished
          ? "Announcement published to homepage banner."
          : "Announcement hidden from homepage banner.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while updating announcement.",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this announcement?")) return;
    setStatus(null);
    try {
      const res = await fetch(`/api/announcements/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        setStatus({
          type: "error",
          text: data.error || "Failed to delete announcement.",
        });
        return;
      }
      if (editingId === id) resetForm();
      setItems((prev) => prev.filter((a) => a._id !== id));
      setStatus({
        type: "success",
        text: "Announcement deleted.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while deleting announcement.",
      });
    }
  };

  const activeBanner = items.find((item) => item.isPublished);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">Announcements</h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Publish short community notices. The latest published announcement is
          displayed as the homepage top banner.
        </p>
      </div>

      {activeBanner && (
        <div className="rounded-2xl border border-[#087A35]/20 bg-[#EAF4EC]/75 p-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#087A35] uppercase">
            <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
            Live Homepage Banner Preview
          </div>
          <p className="mt-1.5 text-sm text-[#064421]">
            <span className="font-bold">{activeBanner.title}:</span>{" "}
            <span className="text-[#111111]/85">{activeBanner.content}</span>
          </p>
        </div>
      )}

      {status && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-xl border p-3.5 text-sm font-medium ${
            status.type === "success"
              ? "border-[#087A35]/30 bg-[#EAF4EC] text-[#064421]"
              : "border-[#b91c1c]/30 bg-[#fef2f2] text-[#b91c1c]"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087A35]" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#111111]">
            {editingId ? "Edit Announcement" : "New Announcement"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-[#6B7280] hover:bg-gray-50 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel Edit
            </button>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#111111]">
            Title *
          </label>
          <input
            type="text"
            required
            minLength={3}
            maxLength={160}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            placeholder="e.g., Upcoming Webinar Registration Open"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#111111]">
            Message *
          </label>
          <textarea
            rows={2}
            required
            minLength={5}
            maxLength={600}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            placeholder="Short announcement text..."
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="ann-pub"
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-[#087A35]"
          />
          <label htmlFor="ann-pub" className="text-sm font-medium text-[#111111]">
            Publish immediately on homepage banner
          </label>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="btn-clay-primary px-5 py-2.5 text-sm disabled:opacity-60"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Announcement"
              : "Create Announcement"}
        </button>
      </form>

      <div className="rounded-2xl border border-[#087A35]/12 bg-white shadow-xs divide-y divide-[#EAF4EC]">
        {loading ? (
          <p className="p-6 text-sm text-[#6B7280]">Loading announcements...</p>
        ) : items.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#6B7280]">
            No announcements yet.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-[#111111]">{item.title}</h3>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                      item.isPublished
                        ? "bg-[#EAF4EC] text-[#064421]"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.isPublished ? "Published" : "Hidden"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#6B7280]">{item.content}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="btn-clay-secondary px-3 py-2 text-xs"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => togglePublish(item)}
                  className="btn-clay-secondary px-3 py-2 text-xs"
                >
                  {item.isPublished ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Hide
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Publish
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#b91c1c]/20 bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c] hover:bg-[#fee2e2] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
