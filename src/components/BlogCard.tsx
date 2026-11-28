import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import type { BlogDTO } from "@/types";

export function BlogCard({ blog }: { blog: BlogDTO }) {
  const dateSource = blog.publishedAt || blog.createdAt;
  const formattedDate = new Date(dateSource).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="clay-card group flex flex-col overflow-hidden rounded-2xl border border-[#087A35]/12 bg-white">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF4EC]">
        <Image
          src={blog.featuredImage.url}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#064421] shadow-sm">
          {blog.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#087A35]" aria-hidden="true" />
            {formattedDate}
          </span>
          <span>{blog.author}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-[#111111] transition-colors group-hover:text-[#087A35]">
          <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#6B7280]">
          {blog.excerpt}
        </p>

        <div className="mt-5 pt-4 border-t border-[#EAF4EC]">
          <Link
            href={`/blogs/${blog.slug}`}
            className="btn-clay-secondary w-full px-4 py-2.5 text-sm"
          >
            Read Article
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
