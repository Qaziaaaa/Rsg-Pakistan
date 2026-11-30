import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin";
import { Event } from "../models/Event";
import { Blog } from "../models/Blog";
import { GalleryImage } from "../models/GalleryImage";
import { Announcement } from "../models/Announcement";
import { SiteSettings } from "../models/SiteSettings";
import {
  DEFAULT_SITE_SETTINGS,
  SAMPLE_ANNOUNCEMENTS,
  SAMPLE_BLOGS,
  SAMPLE_EVENTS,
  SAMPLE_GALLERY,
} from "./sample-data";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("<username>")) {
    console.error("Please set a valid MONGODB_URI in your environment before running seed.");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  const adminEmail =
    process.env.ADMIN_SEED_EMAIL || "admin@icbrsgpakistan.org";
  const adminPassword =
    process.env.ADMIN_SEED_PASSWORD || "ChangeThisStrongPassword123!";
  const adminName = process.env.ADMIN_SEED_NAME || "ISCB-SC RSG Pakistan Administrator";

  const existingAdmin = await Admin.findOne({ email: adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({
      name: adminName,
      email: adminEmail.toLowerCase(),
      passwordHash,
      role: "superadmin",
    });
    console.log(`Created admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const existingSettings = await SiteSettings.findOne({ key: "default" });
  if (!existingSettings) {
    await SiteSettings.create({
      key: "default",
      ...DEFAULT_SITE_SETTINGS,
    });
    console.log("Created default SiteSettings.");
  }

  if ((await Event.countDocuments()) === 0) {
    await Event.insertMany(
      SAMPLE_EVENTS.map((e) => ({
        title: e.title,
        slug: e.slug,
        description: e.description,
        coverImage: e.coverImage,
        category: e.category,
        date: new Date(e.date),
        location: e.location,
        isOnline: e.isOnline,
        registrationUrl: e.registrationUrl,
        galleryImages: e.galleryImages,
        status: e.status,
      }))
    );
    console.log("Seeded sample events.");
  }

  if ((await Blog.countDocuments()) === 0) {
    await Blog.insertMany(
      SAMPLE_BLOGS.map((b) => ({
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt,
        content: b.content,
        featuredImage: b.featuredImage,
        category: b.category,
        author: b.author,
        status: b.status,
        publishedAt: b.publishedAt ? new Date(b.publishedAt) : new Date(),
      }))
    );
    console.log("Seeded sample blogs.");
  }

  if ((await GalleryImage.countDocuments()) === 0) {
    await GalleryImage.insertMany(
      SAMPLE_GALLERY.map((g) => ({
        imageUrl: g.imageUrl,
        cloudinaryPublicId: g.cloudinaryPublicId,
        title: g.title,
        album: g.album,
      }))
    );
    console.log("Seeded sample gallery images.");
  }

  if ((await Announcement.countDocuments()) === 0) {
    await Announcement.insertMany(
      SAMPLE_ANNOUNCEMENTS.map((a) => ({
        title: a.title,
        content: a.content,
        isPublished: a.isPublished,
      }))
    );
    console.log("Seeded sample announcement.");
  }

  await mongoose.disconnect();
  console.log("Database seed completed.");
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
