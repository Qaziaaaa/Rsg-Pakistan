"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Pencil,
  Trash2,
  Calendar,
  MapPin,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
} from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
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
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PublicationStatus>("all");
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EventDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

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
    setBanner(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleStatus = async (ev: EventDTO) => {
    const nextStatus: PublicationStatus =
      ev.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/events/${ev._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setEvents((prev) =>
        prev.map((item) =>
          item._id === ev._id ? { ...item, status: nextStatus } : item
        )
      );
      setBanner({
        type: "success",
        text:
          nextStatus === "published"
            ? `"${ev.title}" is now live on the website.`
            : `"${ev.title}" moved to drafts.`,
      });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/events/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
        setBanner({
          type: "success",
          text: `"${deleteTarget.title}" was deleted.`,
        });
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBanner(null);
    if (!form.coverImage.url) {
      setBanner({
        type: "error",
        text: "Please upload or paste a cover image before saving.",
      });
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
        setBanner({
          type: "error",
          text: data.error || "Failed to save event.",
        });
        return;
      }

      setShowForm(false);
      setBanner({
        type: "success",
        text: editingId
          ? "Event updated successfully."
          : "Event created successfully.",
      });
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadEvents();
    } finally {
      setSaving(false);
    }
  };

  const filteredEvents = events.filter((ev) => {
    const matchesStatus =
      statusFilter === "all" ? true : ev.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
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
            setBanner(null);
          }}
          className="btn-clay-primary px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showForm ? "Close Form" : "Create Event"}
        </button>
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
                placeholder="e.g., Introduction to Python for Genomics"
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
                Registration Link (optional)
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
                Visibility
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
                <option value="published">Published (Visible on site)</option>
                <option value="draft">Draft (Hidden from public)</option>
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
              This is an online event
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
              placeholder="Describe what participants will learn, speakers, and schedule..."
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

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

      {/* Search & Status Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#087A35]/12 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events by title, category, or venue..."
            className="w-full rounded-xl border border-[#6B7280]/30 bg-[#F7F9F7] py-2 pr-3 pl-10 text-sm text-[#111111] focus:border-[#087A35] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "published", "draft"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                statusFilter === st
                  ? "bg-[#087A35] text-white"
                  : "border border-[#087A35]/15 bg-[#F7F9F7] text-[#064421] hover:bg-[#EAF4EC]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="overflow-hidden rounded-2xl border border-[#087A35]/12 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-[#EAF4EC]/50" />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#6B7280]">
            {events.length === 0
              ? 'No events created yet. Click "Create Event" to add one.'
              : "No events match your current search or filter."}
          </p>
        ) : (
          <div className="divide-y divide-[#EAF4EC]">
            {filteredEvents.map((ev) => (
              <div
                key={ev._id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {ev.coverImage?.url && (
                    <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#087A35]/15 bg-[#EAF4EC] sm:block">
                      <Image
                        src={ev.coverImage.url}
                        alt={ev.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#EAF4EC] px-2 py-0.5 text-xs font-semibold text-[#064421]">
                        {ev.category}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${
                          ev.status === "published"
                            ? "bg-[#087A35] text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {ev.status}
                      </span>
                    </div>
                    <h3 className="truncate text-base font-bold text-[#111111]">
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
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  {ev.status === "published" && (
                    <Link
                      href={`/events/${ev.slug}`}
                      target="_blank"
                      className="btn-clay-secondary px-3 py-2 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleStatus(ev)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    {ev.status === "published" ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Publish
                      </>
                    )}
                  </button>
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
                    onClick={() => setDeleteTarget(ev)}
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

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Event?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
