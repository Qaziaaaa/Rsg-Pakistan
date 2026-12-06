import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { GalleryImage } from "@/models/GalleryImage";
import { getAdminSession } from "@/lib/auth";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";
import { galleryImageSchema } from "@/lib/validation";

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
    return NextResponse.json({ error: "Invalid image ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = galleryImageSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.eventId === "") {
      updatePayload.eventId = null;
    } else if (
      parsed.data.eventId &&
      mongoose.Types.ObjectId.isValid(parsed.data.eventId)
    ) {
      updatePayload.eventId = new mongoose.Types.ObjectId(parsed.data.eventId);
    }

    const updated = await GalleryImage.findByIdAndUpdate(id, updatePayload, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
    revalidateTag("gallery", { expire: 0 });
    return NextResponse.json({ image: updated }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/gallery/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update gallery image." },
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
    return NextResponse.json({ error: "Invalid image ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await GalleryImage.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
    if (deleted.cloudinaryPublicId && !deleted.cloudinaryPublicId.startsWith("sample-")) {
      await deleteImageFromCloudinary(deleted.cloudinaryPublicId).catch(() => {});
    }
    revalidateTag("gallery", { expire: 0 });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/gallery/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete gallery image." },
      { status: 500 }
    );
  }
}
