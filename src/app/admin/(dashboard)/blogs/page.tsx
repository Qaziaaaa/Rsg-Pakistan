"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link2,
} from "lucide-react";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { BlogCategory, BlogDTO, PublicationStatus } from "@/types";

const CATEGORIES: BlogCategory[] = [
  "Bioinformatics",
  "Genomics",
  "Computational Biology",
  "Community Stories",
  "Tutorials",
  "News",
];

const FORMAT_TOOLS = [
  { label: "Heading", icon: Heading2, before: "<h2>", after: "</h2>\n", fallback: "Section Title" },
  { label: "Subheading", icon: Heading3, before: "<h3>", after: "</h3>\n", fallback: "Subheading" },
  { label: "Bold", icon: Bold, before: "<strong>", after: "</strong>", fallback: "bold text" },
  { label: "Italic", icon: Italic, before: "<em>", after: "</em>", fallback: "emphasized text" },
  {
    label: "Bullet List",
    icon: List,
    before: "<ul>\n  <li>",
    after: "</li>\n  <li>Second item</li>\n</ul>\n",
    fallback: "First item",
  },
  {
    label: "Numbered List",
    icon: ListOrdered,
    before: "<ol>\n  <li>",
    after: "</li>\n  <li>Step two</li>\n</ol>\n",
    fallback: "Step one",
  },
  { label: "Link", icon: Link2, before: '<a href="https://">', after: "</a>", fallback: "link text" },
] as const;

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
  const [previewMode, setPreviewMode] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PublicationStatus>("all");
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogDTO | null>(null);
  const [deleting, setDeleting] = useState(false);

  const contentRef = useRef<HTMLTextAreaElement | null>(null);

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

  const insertFormat = (before: string, after: string, fallbackText: string) => {
    const el = contentRef.current;
    if (!el) {
      setForm((prev) => ({
        ...prev,
        content: `${prev.content}${before}${fallbackText}${after}`,
      }));
      return;
    }
    const start = el.selectionStart ?? form.content.length;
    const end = el.selectionEnd ?? form.content.length;
    const selected = form.content.slice(start, end) || fallbackText;
    const nextContent =
      form.content.slice(0, start) +
      before +
      selected +
      after +
      form.content.slice(end);
    setForm((prev) => ({ ...prev, content: nextContent }));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(
        start + before.length,
        start + before.length + selected.length
      );
    });
  };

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
    setPreviewMode(false);
    setShowForm(true);
    setBanner(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleStatus = async (blog: BlogDTO) => {
    const nextStatus: PublicationStatus =
      blog.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/blogs/${blog._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setBlogs((prev) =>
        prev.map((b) =>
          b._id === blog._id ? { ...b, status: nextStatus } : b
        )
      );
      setBanner({
        type: "success",
        text:
          nextStatus === "published"
            ? `"${blog.title}" is now published.`
            : `"${blog.title}" saved as draft.`,
      });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/blogs/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b._id !== deleteTarget._id));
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
    if (!form.featuredImage.url) {
      setBanner({
        type: "error",
        text: "Please upload or paste a featured image before saving.",
      });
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
        setBanner({
          type: "error",
          text: data.error || "Failed to save article.",
        });
        return;
      }
      setShowForm(false);
      setBanner({
        type: "success",
        text: editingId
          ? "Article updated successfully."
          : "Article saved successfully.",
      });
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadBlogs();
    } finally {
      setSaving(false);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const matchesStatus =
      statusFilter === "all" ? true : blog.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.category.toLowerCase().includes(q) ||
      blog.author.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">
            Manage Blogs &amp; Articles
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Write articles with the visual formatting bar, preview them live,
            or save drafts for later.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_FORM);
            setPreviewMode(false);
            setShowForm((prev) => !prev);
            setBanner(null);
          }}
          className="btn-clay-primary px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showForm ? "Close Editor" : "Write Article"}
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
                placeholder="e.g., Getting Started with Sequence Alignment"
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
                <option value="draft">Draft (Save for later)</option>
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
              Short Summary (shown on blog cards) *
            </label>
            <textarea
              rows={2}
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Write 1–2 sentences summarizing what readers will learn..."
              className="form-control mt-1.5 w-full rounded-xl border border-[#6B7280]/40 bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          {/* Visual Formatting Toolbar + Live Preview */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-sm font-semibold text-[#111111]">
                Article Content *
              </label>
              <div className="inline-flex rounded-xl border border-[#087A35]/15 bg-[#F7F9F7] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewMode(false)}
                  className={`rounded-lg px-3 py-1.5 cursor-pointer ${
                    !previewMode
                      ? "bg-[#087A35] text-white"
                      : "text-[#064421] hover:bg-[#EAF4EC]"
                  }`}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode(true)}
                  className={`rounded-lg px-3 py-1.5 cursor-pointer ${
                    previewMode
                      ? "bg-[#087A35] text-white"
                      : "text-[#064421] hover:bg-[#EAF4EC]"
                  }`}
                >
                  Preview
                </button>
              </div>
            </div>

            {!previewMode && (
              <div className="mt-2 flex flex-wrap gap-1.5 rounded-t-xl border border-b-0 border-[#6B7280]/30 bg-[#F7F9F7] px-3 py-2">
                {FORMAT_TOOLS.map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={() => insertFormat(tool.before, tool.after, tool.fallback)}
                    title={tool.label}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#087A35]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#064421] hover:bg-[#EAF4EC] cursor-pointer"
                  >
                    <tool.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{tool.label}</span>
                  </button>
                ))}
              </div>
            )}

            {previewMode ? (
              <div className="mt-2 min-h-[240px] rounded-xl border border-[#087A35]/20 bg-[#F7F9F7] p-6">
                {form.content.trim() ? (
                  <div
                    className="space-y-4 font-serif text-base leading-relaxed text-[#111111]/90 [&_h2]:mt-5 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:font-sans [&_h3]:text-lg [&_h3]:font-bold [&_a]:text-[#087A35] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6"
                    dangerouslySetInnerHTML={{ __html: form.content }}
                  />
                ) : (
                  <p className="text-sm text-[#6B7280]">
                    Nothing to preview yet. Switch to Write to add your article
                    content.
                  </p>
                )}
              </div>
            ) : (
              <textarea
                ref={contentRef}
                rows={10}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="form-control w-full rounded-b-xl border border-[#6B7280]/30 bg-white px-3.5 py-3 text-sm leading-relaxed"
                placeholder="Start writing your article, or use the formatting buttons above to add headings, bold text, lists, and links..."
              />
            )}
          </div>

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

      {/* Search & Status Filter */}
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
            placeholder="Search articles by title, category, or author..."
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

      <div className="overflow-hidden rounded-2xl border border-[#087A35]/12 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-[#EAF4EC]/50" />
            ))}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#6B7280]">
            {blogs.length === 0
              ? 'No articles created yet. Click "Write Article" to get started.'
              : "No articles match your current search or filter."}
          </p>
        ) : (
          <div className="divide-y divide-[#EAF4EC]">
            {filteredBlogs.map((blog) => (
              <div
                key={blog._id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4 min-w-0">
                  {blog.featuredImage?.url && (
                    <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#087A35]/15 bg-[#EAF4EC] sm:block">
                      <Image
                        src={blog.featuredImage.url}
                        alt={blog.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#EAF4EC] px-2 py-0.5 text-xs font-semibold text-[#064421]">
                        {blog.category}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${
                          blog.status === "published"
                            ? "bg-[#087A35] text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {blog.status}
                      </span>
                    </div>
                    <h3 className="truncate text-base font-bold text-[#111111]">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      By {blog.author} · {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  {blog.status === "published" && (
                    <Link
                      href={`/blogs/${blog.slug}`}
                      target="_blank"
                      className="btn-clay-secondary px-3 py-2 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleStatus(blog)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    {blog.status === "published" ? (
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
                    onClick={() => handleEdit(blog)}
                    className="btn-clay-secondary px-3 py-2 text-xs"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(blog)}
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
        title="Delete Article?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
