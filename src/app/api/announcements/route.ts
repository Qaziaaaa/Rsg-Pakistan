import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { Announcement } from "@/models/Announcement";
import { getAdminSession } from "@/lib/auth";
import { announcementSchema } from "@/lib/validation";
import { SAMPLE_ANNOUNCEMENTS } from "@/lib/sample-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "true";

  if (includeAll) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ announcements: SAMPLE_ANNOUNCEMENTS });
  }

  try {
    await connectDB();
    const query = includeAll ? {} : { isPublished: true };
    const announcements = await Announcement.find(query)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return NextResponse.json(
      { announcements },
      {
        headers: includeAll
          ? { "Cache-Control": "private, no-store" }
          : { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
      }
    );
  } catch (error) {
    console.error("GET /api/announcements error:", error);
    return NextResponse.json(
      { error: "Failed to load announcements." },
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
    const parsed = announcementSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid announcement." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await Announcement.create(parsed.data);
    revalidateTag("announcements", { expire: 0 });
    revalidatePath("/");
    return NextResponse.json({ announcement: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/announcements error:", error);
    return NextResponse.json(
      { error: "Failed to create announcement." },
      { status: 500 }
    );
  }
}
