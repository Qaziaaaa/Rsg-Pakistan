import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Event } from "@/models/Event";
import { getAdminSession } from "@/lib/auth";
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
    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.date) {
      updatePayload.date = new Date(parsed.data.date);
    }
    if (parsed.data.slug) {
      updatePayload.slug = slugify(parsed.data.slug);
    }

    const updated = await Event.findByIdAndUpdate(id, updatePayload, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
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
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/events/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete event." }, { status: 500 });
  }
}
