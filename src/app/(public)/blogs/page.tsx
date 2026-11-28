import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedBlogs } from "@/lib/data";
import { BlogCard } from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blogs & News",
  description:
    "Read educational articles, scientific perspectives, tutorials, and community updates from iCB Regional Student Group Pakistan.",
};

const CATEGORIES = [
  "All",
  "Bioinformatics",
  "Genomics",
  "Computational Biology",
  "Community Stories",
  "Tutorials",
  "News",
];

async function BlogsContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ category?: string; page?: string }>;
}) {
  const params = await searchParamsPromise;
  const activeCategory = params.category || "All";
  const page = Math.max(1, Number(params.page || 1));

  const { blogs, total } = await getPublishedBlogs({
    category: activeCategory,
    page,
    limit: 9,
  });

  const totalPages = Math.max(1, Math.ceil(total / 9));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-wrap gap-2" role="navigation" aria-label="Blog categories">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat;
          const href =
            cat === "All" ? "/blogs" : `/blogs?category=${encodeURIComponent(cat)}`;
          return (
            <Link
              key={cat}
              href={href}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? "bg-[#087A35] text-white shadow-xs"
                  : "border border-[#087A35]/15 bg-white text-[#064421] hover:bg-[#EAF4EC]"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {blogs.length === 0 ? (
        <div className="rounded-2xl border border-[#087A35]/12 bg-[#F7F9F7] px-6 py-16 text-center">
          <p className="text-base font-semibold text-[#111111]">
            No published articles in this category yet.
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Check back soon for new perspectives and tutorials.
          </p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={`/blogs?page=${page - 1}${activeCategory !== "All" ? `&category=${encodeURIComponent(activeCategory)}` : ""}`}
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
              href={`/blogs?page=${page + 1}${activeCategory !== "All" ? `&category=${encodeURIComponent(activeCategory)}` : ""}`}
              className="btn-clay-secondary px-4 py-2 text-sm"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  return (
    <div>
      <section className="bg-molecular-pattern border-b border-[#087A35]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#087A35]/20 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-[#087A35] uppercase">
            Editorial &amp; Resources
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Knowledge Worth Sharing.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Stay informed with educational articles, scientific perspectives,
            community updates, and stories that explore the evolving world of
            bioinformatics.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-7 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
              ))}
            </div>
          </div>
        }
      >
        <BlogsContent searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
