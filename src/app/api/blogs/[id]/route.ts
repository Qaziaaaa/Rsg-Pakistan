import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Blog } from "@/models/Blog";
import { getAdminSession } from "@/lib/auth";
import { blogSchema, slugify } from "@/lib/validation";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const blog = await Blog.findById(id).lean();
    if (!blog) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }
    if (blog.status !== "published") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
      }
    }
    return NextResponse.json({ blog }, { status: 200 });
  } catch (error) {
    console.error("GET /api/blogs/[id] error:", error);
    return NextResponse.json({ error: "Failed to load blog post." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = blogSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog data." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Blog.findById(id).lean();
    if (!existing) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.slug) {
      updatePayload.slug = slugify(parsed.data.slug);
    }
    if (parsed.data.status === "published" && !existing.publishedAt) {
      updatePayload.publishedAt = new Date();
    }

    const updated = await Blog.findByIdAndUpdate(id, updatePayload, {
      new: true,
    }).lean();

    return NextResponse.json({ blog: updated }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/blogs/[id] error:", error);
    return NextResponse.json({ error: "Failed to update blog post." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Blog.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/blogs/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete blog post." }, { status: 500 });
  }
}
