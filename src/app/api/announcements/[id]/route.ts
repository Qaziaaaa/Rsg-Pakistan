import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Announcement } from "@/models/Announcement";
import { getAdminSession } from "@/lib/auth";
import { announcementSchema } from "@/lib/validation";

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
    return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = announcementSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid announcement." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await Announcement.findByIdAndUpdate(id, parsed.data, {
      new: true,
    }).lean();
    if (!updated) {
      return NextResponse.json(
        { error: "Announcement not found." },
        { status: 404 }
      );
    }
    revalidateTag("announcements", { expire: 0 });
    revalidatePath("/");
    return NextResponse.json({ announcement: updated });
  } catch (error) {
    console.error("PATCH /api/announcements/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update announcement." },
      { status: 500 }
    );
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
    return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Announcement.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { error: "Announcement not found." },
        { status: 404 }
      );
    }
    revalidateTag("announcements", { expire: 0 });
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/announcements/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete announcement." },
      { status: 500 }
    );
  }
}
