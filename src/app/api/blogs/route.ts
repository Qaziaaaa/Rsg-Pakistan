import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { Blog } from "@/models/Blog";
import { getAdminSession } from "@/lib/auth";
import { blogSchema, slugify } from "@/lib/validation";
import { SAMPLE_BLOGS } from "@/lib/sample-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.max(1, Math.min(50, Number(searchParams.get("limit") || 12)));
  const category = searchParams.get("category") || undefined;
  const includeDrafts = searchParams.get("all") === "true";

  if (includeDrafts) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  if (!isDatabaseConfigured()) {
    const filtered = category && category !== "All"
      ? SAMPLE_BLOGS.filter((b) => b.category === category)
      : SAMPLE_BLOGS;
    const start = (page - 1) * limit;
    return NextResponse.json({
      blogs: filtered.slice(start, start + limit),
      total: filtered.length,
      page,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
    });
  }

  try {
    await connectDB();
    const query: Record<string, unknown> = includeDrafts ? {} : { status: "published" };
    if (category && category !== "All") {
      query.category = category;
    }

    const [blogs, total] = await Promise.all([
      Blog.find(query)
        .select(includeDrafts ? "" : "-content")
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Blog.countDocuments(query),
    ]);

    return NextResponse.json(
      {
        blogs,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      {
        headers: includeDrafts
          ? { "Cache-Control": "private, no-store" }
          : { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
      }
    );
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return NextResponse.json({ error: "Failed to load blogs." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = blogSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog data." },
        { status: 400 }
      );
    }

    await connectDB();
    const baseSlug = parsed.data.slug || slugify(parsed.data.title);
    let slug = baseSlug;
    let suffix = 1;
    while (await Blog.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const publishedAt =
      parsed.data.status === "published"
        ? parsed.data.publishedAt
          ? new Date(parsed.data.publishedAt)
          : new Date()
        : undefined;

    const created = await Blog.create({
      ...parsed.data,
      slug,
      publishedAt,
    });

    revalidateTag("blogs", { expire: 0 });
    return NextResponse.json({ blog: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return NextResponse.json({ error: "Failed to create blog post." }, { status: 500 });
  }
}
