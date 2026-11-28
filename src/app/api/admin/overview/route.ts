import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { Event } from "@/models/Event";
import { Blog } from "@/models/Blog";
import { GalleryImage } from "@/models/GalleryImage";
import { ContactMessage } from "@/models/ContactMessage";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      stats: {
        totalEvents: 0,
        upcomingEvents: 0,
        publishedBlogs: 0,
        galleryImages: 0,
        unreadMessages: 0,
      },
      recentEvents: [],
      recentBlogs: [],
      databaseConfigured: false,
    });
  }

  try {
    await connectDB();
    const now = new Date();
    const [
      totalEvents,
      upcomingEvents,
      publishedBlogs,
      galleryImages,
      unreadMessages,
      recentEvents,
      recentBlogs,
    ] = await Promise.all([
      Event.countDocuments(),
      Event.countDocuments({ status: "published", date: { $gte: now } }),
      Blog.countDocuments({ status: "published" }),
      GalleryImage.countDocuments(),
      ContactMessage.countDocuments({ isRead: false }),
      Event.find().sort({ createdAt: -1 }).limit(4).lean(),
      Blog.find().sort({ createdAt: -1 }).limit(4).lean(),
    ]);

    return NextResponse.json({
      stats: {
        totalEvents,
        upcomingEvents,
        publishedBlogs,
        galleryImages,
        unreadMessages,
      },
      recentEvents,
      recentBlogs,
      databaseConfigured: true,
    });
  } catch (error) {
    console.error("GET /api/admin/overview error:", error);
    return NextResponse.json(
      { error: "Failed to load dashboard overview." },
      { status: 500 }
    );
  }
}
