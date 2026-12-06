import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getBlogBySlug } from "@/lib/data";
import { sanitizeBlogHtml } from "@/lib/sanitize";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return { title: "Article Not Found" };
  }
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      images: blog.featuredImage?.url ? [blog.featuredImage.url] : [],
    },
  };
}

async function BlogDetailContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const dateSource = blog.publishedAt || blog.createdAt;
  const formattedDate = new Date(dateSource).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const isHtml = /<[a-z][\s\S]*>/i.test(blog.content);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#087A35] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Articles
      </Link>

      <div className="mt-6">
        <span className="rounded-lg bg-[#EAF4EC] px-3 py-1 text-xs font-bold text-[#064421]">
          {blog.category}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:leading-tight">
        {blog.title}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-[#EAF4EC] pb-6 text-sm text-[#6B7280]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
          <User className="h-4 w-4 text-[#087A35]" aria-hidden="true" />
          {blog.author}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-4 w-4 text-[#087A35]" aria-hidden="true" />
          {formattedDate}
        </span>
      </div>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#087A35]/12 bg-[#EAF4EC]">
        <Image
          src={blog.featuredImage.url}
          alt={blog.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      {isHtml ? (
        <div
          className="mt-10 space-y-5 font-serif text-lg leading-relaxed text-[#111111]/90 [&_h2]:mt-8 [&_h2]:font-sans [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#111111] [&_h3]:mt-6 [&_h3]:font-sans [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#064421] [&_a]:text-[#087A35] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_code]:rounded [&_code]:bg-[#EAF4EC] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm"
          dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(blog.content) }}
        />
      ) : (
        <div className="mt-10 space-y-5 font-serif text-lg leading-relaxed text-[#111111]/90 whitespace-pre-line">
          {blog.content}
        </div>
      )}
    </article>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-2xl bg-[#EAF4EC]/50" />
        </div>
      }
    >
      <BlogDetailContent paramsPromise={params} />
    </Suspense>
  );
}
