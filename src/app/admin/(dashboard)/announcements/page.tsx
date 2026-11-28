"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, CheckCircle2, EyeOff } from "lucide-react";
import type { AnnouncementDTO } from "@/types";

export default function AdminAnnouncementsPage() {
  const [items, setItems] = useState<AnnouncementDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/announcements?all=true");
      const data = await res.json();
      if (data.announcements) setItems(data.announcements);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch("/api/announcements?all=true")
      .then((res) => res.json())
      .then((data) => {
        if (data.announcements) setItems(data.announcements);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, isPublished }),
      });
      if (res.ok) {
        setTitle("");
        setContent("");
        setIsPublished(true);
        await load();
      }
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (item: AnnouncementDTO) => {
    const res = await fetch(`/api/announcements/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((a) =>
          a._id === item._id ? { ...a, isPublished: !a.isPublished } : a
        )
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this announcement?")) return;
    const res = await fetch(`/api/announcements/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((a) => a._id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">Announcements</h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Publish short community notices that appear on the homepage banner.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-xs space-y-4"
      >
        <h2 className="text-lg font-bold text-[#111111]">New Announcement</h2>
        <div>
          <label className="block text-sm font-semibold text-[#111111]">
            Title *
          </label>
          <input
            type="text"
            required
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
            Publish immediately
          </label>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="btn-clay-primary px-5 py-2.5 text-sm disabled:opacity-60"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {saving ? "Publishing..." : "Create Announcement"}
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
                <div className="flex items-center gap-2">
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
              <div className="flex shrink-0 gap-2">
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
