import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { GalleryImage } from "@/models/GalleryImage";
import { getAdminSession } from "@/lib/auth";
import { galleryImageSchema } from "@/lib/validation";
import { SAMPLE_GALLERY } from "@/lib/sample-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.max(1, Math.min(60, Number(searchParams.get("limit") || 24)));
  const album = searchParams.get("album") || undefined;

  if (!isDatabaseConfigured()) {
    const filtered = album && album !== "All"
      ? SAMPLE_GALLERY.filter((g) => g.album === album)
      : SAMPLE_GALLERY;
    const start = (page - 1) * limit;
    return NextResponse.json({
      images: filtered.slice(start, start + limit),
      total: filtered.length,
      page,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
    });
  }

  try {
    await connectDB();
    const query: Record<string, unknown> = {};
    if (album && album !== "All") {
      query.album = album;
    }

    const [images, total] = await Promise.all([
      GalleryImage.find(query)
        .populate("eventId", "title")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      GalleryImage.countDocuments(query),
    ]);

    return NextResponse.json(
      {
        images,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/gallery error:", error);
    return NextResponse.json(
      { error: "Failed to load gallery images." },
      { status: 500 }
    );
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
    const parsed = galleryImageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid gallery image data." },
        { status: 400 }
      );
    }

    await connectDB();
    const eventObjectId =
      parsed.data.eventId && mongoose.Types.ObjectId.isValid(parsed.data.eventId)
        ? new mongoose.Types.ObjectId(parsed.data.eventId)
        : undefined;

    const created = await GalleryImage.create({
      imageUrl: parsed.data.imageUrl,
      cloudinaryPublicId: parsed.data.cloudinaryPublicId,
      title: parsed.data.title,
      album: parsed.data.album,
      eventId: eventObjectId,
    });

    revalidateTag("gallery", { expire: 0 });
    return NextResponse.json({ image: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/gallery error:", error);
    return NextResponse.json(
      { error: "Failed to save gallery image." },
      { status: 500 }
    );
  }
}
