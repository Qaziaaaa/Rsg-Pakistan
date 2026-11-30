"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import type { BlogCategory, BlogDTO, PublicationStatus } from "@/types";

const CATEGORIES: BlogCategory[] = [
  "Bioinformatics",
  "Genomics",
  "Computational Biology",
  "Community Stories",
  "Tutorials",
  "News",
];

const EMPTY_FORM = {
  title: "",
  excerpt: "",
  content: "",
  category: "Bioinformatics" as BlogCategory,
  author: "ISCB-SC RSG Pakistan Editorial",
  status: "published" as PublicationStatus,
  featuredImage: { url: "", publicId: "" },
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/blogs?all=true&limit=50");
      const data = await res.json();
      if (data.blogs) setBlogs(data.blogs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch("/api/blogs?all=true&limit=50")
      .then((res) => res.json())
      .then((data) => {
        if (data.blogs) setBlogs(data.blogs);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleEdit = (blog: BlogDTO) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      author: blog.author,
      status: blog.status,
      featuredImage: {
        url: blog.featuredImage?.url || "",
        publicId: blog.featuredImage?.publicId || "",
      },
    });
    setShowForm(true);
    setFeedback(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;
    const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!form.featuredImage.url) {
      setFeedback("Please upload or provide a featured image URL.");
      return;
    }
    setSaving(true);
    try {
      const url = editingId ? `/api/blogs/${editingId}` : "/api/blogs";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Failed to save article.");
        return;
      }
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadBlogs();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">Manage Blogs</h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Write, edit, save drafts, and publish community articles and tutorials.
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
          {showForm ? "Close Editor" : "Write Article"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#087A35]/15 bg-white p-6 shadow-sm space-y-5"
        >
          <h2 className="text-lg font-bold text-[#111111]">
            {editingId ? "Edit Article" : "New Article"}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Title *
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
                  setForm({ ...form, category: e.target.value as BlogCategory })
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
                Author *
              </label>
              <input
                type="text"
                required
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111111]">
                Status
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

          <CloudinaryUploadField
            label="Featured Image *"
            folder="blogs"
            value={form.featuredImage}
            onChange={(asset) => setForm({ ...form, featuredImage: asset })}
          />

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Short Excerpt *
            </label>
            <textarea
              rows={2}
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111]">
              Article Content (supports HTML headings, paragraphs, lists, links) *
            </label>
            <textarea
              rows={10}
              required
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 font-mono text-sm"
              placeholder="<h2>Section Heading</h2><p>Your article content...</p>"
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
              {saving ? "Saving..." : editingId ? "Update Article" : "Save Article"}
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

      <div className="rounded-2xl border border-[#087A35]/12 bg-white shadow-xs overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-[#6B7280]">Loading articles...</p>
        ) : blogs.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#6B7280]">
            No articles created yet.
          </p>
        ) : (
          <div className="divide-y divide-[#EAF4EC]">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#EAF4EC] px-2 py-0.5 text-xs font-semibold text-[#064421]">
                      {blog.category}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        blog.status === "published"
                          ? "bg-[#087A35] text-white"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {blog.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#111111]">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    By {blog.author} · {new Date(blog.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(blog)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(blog._id)}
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
