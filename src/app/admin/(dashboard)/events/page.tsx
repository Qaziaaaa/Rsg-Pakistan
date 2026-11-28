"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Calendar, MapPin } from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import type { EventCategory, EventDTO, PublicationStatus } from "@/types";

const CATEGORIES: EventCategory[] = [
  "Webinar",
  "Workshop",
  "Seminar",
  "Conference",
  "Community Activity",
];

const EMPTY_FORM = {
  title: "",
  description: "",
  category: "Webinar" as EventCategory,
  date: "",
  location: "Online (Zoom)",
  isOnline: true,
  registrationUrl: "",
  status: "published" as PublicationStatus,
  coverImage: { url: "", publicId: "" },
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events?all=true&limit=50");
      const data = await res.json();
      if (data.events) setEvents(data.events);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch("/api/events?all=true&limit=50")
      .then((res) => res.json())
      .then((data) => {
        if (data.events) setEvents(data.events);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleEdit = (ev: EventDTO) => {
    setEditingId(ev._id);
    setForm({
      title: ev.title,
      description: ev.description,
      category: ev.category,
      date: new Date(ev.date).toISOString().slice(0, 16),
      location: ev.location,
      isOnline: ev.isOnline,
      registrationUrl: ev.registrationUrl || "",
      status: ev.status,
      coverImage: {
        url: ev.coverImage?.url || "",
        publicId: ev.coverImage?.publicId || "",
      },
    });
    setShowForm(true);
    setFeedback(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this event? This action cannot be undone.")) return;
    const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEvents((prev) => prev.filter((e) => e._id !== id));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!form.coverImage.url) {
      setFeedback("Please upload or provide a cover image URL.");
      return;
    }
    setSaving(true);

    try {
      const url = editingId ? `/api/events/${editingId}` : "/api/events";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Failed to save event.");
        return;
      }

      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadEvents();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">Manage Events</h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Create, edit, publish, or archive webinars, workshops, and seminars.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_FORM);
            setShowForm((prev) => !prev);
            setFeedback(null);
          }}
          className="btn-clay-primary px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showForm ? "Close Form" : "Create Event"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-sm space-y-5"
        >
          <h2 className="text-lg font-bold text-[#111111]">
            {editingId ? "Edit Event" : "New Event"}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Event Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as EventCategory })
                }
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Date &amp; Time *
              </label>
              <input
                type="datetime-local"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Location or Online Platform *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Registration URL (optional)
              </label>
              <input
                type="url"
                value={form.registrationUrl}
                onChange={(e) =>
                  setForm({ ...form, registrationUrl: e.target.value })
                }
                placeholder="https://..."
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Publication Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as PublicationStatus,
                  })
                }
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              id="is-online"
              type="checkbox"
              checked={form.isOnline}
              onChange={(e) => setForm({ ...form, isOnline: e.target.checked })}
              className="h-4 w-4 accent-[#087A35]"
            />
            <label htmlFor="is-online" className="text-sm font-medium text-[#111111]">
              Online Event
            </label>
          </div>

          <CloudinaryUploadField
            label="Cover Image *"
            folder="events"
            value={form.coverImage}
            onChange={(asset) => setForm({ ...form, coverImage: asset })}
          />

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Event Description *
            </label>
            <textarea
              rows={5}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          {feedback && (
            <p className="text-sm font-medium text-[#b91c1c]">{feedback}</p>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="btn-clay-primary px-6 py-2.5 text-sm disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Event" : "Save Event"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-clay-secondary px-5 py-2.5 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Events List */}
      <div className="rounded-2xl border border-[#087A35]/12 bg-white shadow-xs overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-[#6B7280]">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#6B7280]">
            No events created yet. Click &ldquo;Create Event&rdquo; to add one.
          </p>
        ) : (
          <div className="divide-y divide-[#EAF4EC]">
            {events.map((ev) => (
              <div
                key={ev._id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#EAF4EC] px-2 py-0.5 text-xs font-semibold text-[#064421]">
                      {ev.category}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        ev.status === "published"
                          ? "bg-[#087A35] text-white"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#111111]">
                    {ev.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs text-[#6B7280]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#087A35]" />
                      {new Date(ev.date).toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#087A35]" />
                      {ev.location}
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(ev)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(ev._id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#b91c1c]/20 bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c] hover:bg-[#fee2e2] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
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
