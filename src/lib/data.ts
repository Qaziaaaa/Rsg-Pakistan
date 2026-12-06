import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { Event } from "@/models/Event";
import { Blog } from "@/models/Blog";
import { GalleryImage } from "@/models/GalleryImage";
import { Announcement } from "@/models/Announcement";
import { SiteSettings } from "@/models/SiteSettings";
import {
  DEFAULT_SITE_SETTINGS,
  SAMPLE_ANNOUNCEMENTS,
  SAMPLE_BLOGS,
  SAMPLE_EVENTS,
  SAMPLE_GALLERY,
} from "@/lib/sample-data";
import type {
  AnnouncementDTO,
  BlogDTO,
  EventDTO,
  GalleryImageDTO,
  SiteSettingsDTO,
} from "@/types";

function serializeDoc<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function getSiteSettings(): Promise<SiteSettingsDTO> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");

  if (!isDatabaseConfigured()) {
    return DEFAULT_SITE_SETTINGS;
  }
  try {
    await connectDB();
    const doc = await SiteSettings.findOne({ key: "default" }).lean();
    if (!doc) return DEFAULT_SITE_SETTINGS;
    return serializeDoc<SiteSettingsDTO>(doc);
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedAnnouncements(): Promise<AnnouncementDTO[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("announcements");

  if (!isDatabaseConfigured()) {
    return SAMPLE_ANNOUNCEMENTS;
  }
  try {
    await connectDB();
    const docs = await Announcement.find({ isPublished: true })
      .select("title content isPublished createdAt")
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    return serializeDoc<AnnouncementDTO[]>(docs);
  } catch {
    return [];
  }
}

export async function getPublishedEvents(options?: {
  page?: number;
  limit?: number;
  category?: string;
}): Promise<{ events: EventDTO[]; total: number }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.max(1, Math.min(50, options?.limit ?? 20));
  const category = options?.category;

  if (!isDatabaseConfigured()) {
    const filtered =
      category && category !== "All"
        ? SAMPLE_EVENTS.filter((e) => e.category === category)
        : SAMPLE_EVENTS;
    const start = (page - 1) * limit;
    return {
      events: filtered.slice(start, start + limit),
      total: filtered.length,
    };
  }

  try {
    await connectDB();
    const query: Record<string, unknown> = { status: "published" };
    if (category && category !== "All") {
      query.category = category;
    }
    const [docs, total] = await Promise.all([
      Event.find(query)
        .select("-galleryImages")
        .sort({ date: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Event.countDocuments(query),
    ]);
    return {
      events: serializeDoc<EventDTO[]>(docs).map((e) => ({
        ...e,
        galleryImages: e.galleryImages ?? [],
      })),
      total,
    };
  } catch {
    return { events: [], total: 0 };
  }
}

export async function getUpcomingEvents(limit = 3): Promise<EventDTO[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const now = new Date();
  if (!isDatabaseConfigured()) {
    return SAMPLE_EVENTS.filter((e) => new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, limit);
  }

  try {
    await connectDB();
    const docs = await Event.find({
      status: "published",
      date: { $gte: now },
    })
      .select("-galleryImages")
      .sort({ date: 1 })
      .limit(limit)
      .lean();
    return serializeDoc<EventDTO[]>(docs).map((e) => ({
      ...e,
      galleryImages: e.galleryImages ?? [],
    }));
  } catch {
    return [];
  }
}

export async function getEventBySlug(slug: string): Promise<EventDTO | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events", `event:${slug}`);

  if (!isDatabaseConfigured()) {
    return SAMPLE_EVENTS.find((e) => e.slug === slug) ?? null;
  }

  try {
    await connectDB();
    const doc = await Event.findOne({ slug, status: "published" }).lean();
    return doc ? serializeDoc<EventDTO>(doc) : null;
  } catch {
    return null;
  }
}

export async function getPublishedBlogs(options?: {
  page?: number;
  limit?: number;
  category?: string;
}): Promise<{ blogs: BlogDTO[]; total: number }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blogs");

  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.max(1, Math.min(50, options?.limit ?? 12));
  const category = options?.category;

  if (!isDatabaseConfigured()) {
    const filtered =
      category && category !== "All"
        ? SAMPLE_BLOGS.filter((b) => b.category === category)
        : SAMPLE_BLOGS;
    const start = (page - 1) * limit;
    return {
      blogs: filtered.slice(start, start + limit),
      total: filtered.length,
    };
  }

  try {
    await connectDB();
    const query: Record<string, unknown> = { status: "published" };
    if (category && category !== "All") {
      query.category = category;
    }
    const [docs, total] = await Promise.all([
      Blog.find(query)
        .select("-content")
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Blog.countDocuments(query),
    ]);
    return {
      blogs: serializeDoc<BlogDTO[]>(docs).map((b) => ({
        ...b,
        content: b.content ?? "",
      })),
      total,
    };
  } catch {
    return { blogs: [], total: 0 };
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogDTO | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blogs", `blog:${slug}`);

  if (!isDatabaseConfigured()) {
    return SAMPLE_BLOGS.find((b) => b.slug === slug) ?? null;
  }

  try {
    await connectDB();
    const doc = await Blog.findOne({ slug, status: "published" }).lean();
    return doc ? serializeDoc<BlogDTO>(doc) : null;
  } catch {
    return null;
  }
}

export async function getGalleryImages(options?: {
  page?: number;
  limit?: number;
  album?: string;
}): Promise<{ images: GalleryImageDTO[]; total: number }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("gallery");

  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.max(1, Math.min(60, options?.limit ?? 24));
  const album = options?.album;

  if (!isDatabaseConfigured()) {
    const filtered =
      album && album !== "All"
        ? SAMPLE_GALLERY.filter((g) => g.album === album)
        : SAMPLE_GALLERY;
    const start = (page - 1) * limit;
    return {
      images: filtered.slice(start, start + limit),
      total: filtered.length,
    };
  }

  try {
    await connectDB();
    const query: Record<string, unknown> = {};
    if (album && album !== "All") {
      query.album = album;
    }
    const [docs, total] = await Promise.all([
      GalleryImage.find(query)
        .populate("eventId", "title")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      GalleryImage.countDocuments(query),
    ]);
    const serialized = docs.map((doc) => {
      const item = serializeDoc<
        Omit<GalleryImageDTO, "eventId"> & {
          eventId?: { _id: string; title: string } | string;
        }
      >(doc);
      if (item.eventId && typeof item.eventId === "object") {
        const populated = item.eventId;
        return {
          ...item,
          eventTitle: populated.title,
          eventId: populated._id,
        } as GalleryImageDTO;
      }
      return item as GalleryImageDTO;
    });
    return { images: serialized, total };
  } catch {
    return { images: [], total: 0 };
  }
}
