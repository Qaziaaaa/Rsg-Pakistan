import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Event } from "@/models/Event";
import { getAdminSession } from "@/lib/auth";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";
import { eventSchema, slugify } from "@/lib/validation";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const event = await Event.findById(id).lean();
    if (!event) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }
    if (event.status !== "published") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Event not found." }, { status: 404 });
      }
    }
    return NextResponse.json({ event }, { status: 200 });
  } catch (error) {
    console.error("GET /api/events/[id] error:", error);
    return NextResponse.json({ error: "Failed to load event." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = eventSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid event data." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Event.findById(id).lean();
    if (!existing) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.date) {
      updatePayload.date = new Date(parsed.data.date);
    }
    if (parsed.data.slug) {
      const baseSlug = slugify(parsed.data.slug);
      let candidate = baseSlug;
      let suffix = 1;
      while (await Event.exists({ slug: candidate, _id: { $ne: id } })) {
        candidate = `${baseSlug}-${suffix++}`;
      }
      updatePayload.slug = candidate;
    }

    const updated = await Event.findByIdAndUpdate(id, updatePayload, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    revalidateTag("events", { expire: 0 });
    revalidateTag(`event:${existing.slug}`, { expire: 0 });
    if (updated.slug !== existing.slug) {
      revalidateTag(`event:${updated.slug}`, { expire: 0 });
    }

    return NextResponse.json({ event: updated }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/events/[id] error:", error);
    return NextResponse.json({ error: "Failed to update event." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Event.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }
    if (deleted.coverImage?.publicId) {
      await deleteImageFromCloudinary(deleted.coverImage.publicId).catch(() => {});
    }
    revalidateTag("events", { expire: 0 });
    revalidateTag(`event:${deleted.slug}`, { expire: 0 });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/events/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete event." }, { status: 500 });
  }
}
