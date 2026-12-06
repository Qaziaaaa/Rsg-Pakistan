import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { SiteSettings } from "@/models/SiteSettings";
import { getAdminSession } from "@/lib/auth";
import { settingsSchema } from "@/lib/validation";
import { DEFAULT_SITE_SETTINGS } from "@/lib/sample-data";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ settings: DEFAULT_SITE_SETTINGS });
  }

  try {
    await connectDB();
    const settings = await SiteSettings.findOne({ key: "default" }).lean();
    return NextResponse.json(
      {
        settings: settings || DEFAULT_SITE_SETTINGS,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to load settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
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
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await SiteSettings.findOneAndUpdate(
      { key: "default" },
      { key: "default", ...parsed.data },
      { new: true, upsert: true }
    ).lean();

    revalidateTag("settings", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json({ settings: updated });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
