import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { Event } from "@/models/Event";
import { getAdminSession } from "@/lib/auth";
import { eventSchema, slugify } from "@/lib/validation";
import { SAMPLE_EVENTS } from "@/lib/sample-data";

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
      ? SAMPLE_EVENTS.filter((e) => e.category === category)
      : SAMPLE_EVENTS;
    const start = (page - 1) * limit;
    return NextResponse.json({
      events: filtered.slice(start, start + limit),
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

    const [events, total] = await Promise.all([
      Event.find(query)
        .select("-galleryImages")
        .sort({ date: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Event.countDocuments(query),
    ]);

    return NextResponse.json(
      {
        events,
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
    console.error("GET /api/events error:", error);
    return NextResponse.json({ error: "Failed to load events." }, { status: 500 });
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
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid event data." },
        { status: 400 }
      );
    }

    await connectDB();
    const baseSlug = parsed.data.slug || slugify(parsed.data.title);
    let slug = baseSlug;
    let suffix = 1;
    while (await Event.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const created = await Event.create({
      ...parsed.data,
      slug,
      date: new Date(parsed.data.date),
    });

    revalidateTag("events", { expire: 0 });
    return NextResponse.json({ event: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/events error:", error);
    return NextResponse.json({ error: "Failed to create event." }, { status: 500 });
  }
}
