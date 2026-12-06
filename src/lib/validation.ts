import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(120, "Full name cannot exceed 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(180, "Subject cannot exceed 180 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(4000, "Message cannot exceed 4000 characters."),
  website: z.string().max(200).optional(), // Honeypot field (handled silently in API route)
});

const mediaAssetSchema = z.object({
  url: z.string().trim().min(1, "Image URL is required."),
  publicId: z.string().optional().default(""),
});

export const eventSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens.")
    .optional(),
  description: z.string().trim().min(10, "Description must be at least 10 characters."),
  coverImage: mediaAssetSchema,
  category: z.enum([
    "Webinar",
    "Workshop",
    "Seminar",
    "Conference",
    "Community Activity",
  ]),
  date: z.string().refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Please provide a valid date and time.",
  }),
  location: z.string().trim().min(2, "Location or platform is required.").max(200),
  isOnline: z.boolean().default(true),
  registrationUrl: z.string().trim().max(500).optional().default(""),
  galleryImages: z.array(mediaAssetSchema).optional().default([]),
  status: z.enum(["published", "draft"]).default("draft"),
});

export const blogSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(200),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(200)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens.")
    .optional(),
  excerpt: z.string().trim().min(10, "Excerpt must be at least 10 characters.").max(400),
  content: z.string().trim().min(20, "Content must be at least 20 characters."),
  featuredImage: mediaAssetSchema,
  category: z.enum([
    "Bioinformatics",
    "Genomics",
    "Computational Biology",
    "Community Stories",
    "Tutorials",
    "News",
  ]),
  author: z.string().trim().min(2, "Author name is required.").max(120),
  status: z.enum(["published", "draft"]).default("draft"),
  publishedAt: z.string().optional(),
});

export const galleryImageSchema = z.object({
  imageUrl: z.string().trim().min(1, "Image URL is required."),
  cloudinaryPublicId: z.string().trim().min(1, "Cloudinary public ID is required."),
  title: z.string().trim().min(2, "Image title is required.").max(160),
  eventId: z.string().optional().or(z.literal("")),
  album: z.enum([
    "Workshops",
    "Webinars",
    "Seminars",
    "Conferences",
    "Community Activities",
  ]),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(160),
  content: z.string().trim().min(5, "Content must be at least 5 characters.").max(600),
  isPublished: z.boolean().default(true),
});

export const settingsSchema = z.object({
  contactEmail: z.string().trim().email("Please enter a valid contact email."),
  joinCommunityUrl: z.string().trim().min(1, "Join community destination is required.").max(500),
  footerDescription: z.string().trim().min(10).max(500),
  organizationTagline: z.string().trim().min(3).max(160),
  socialLinks: z.object({
    linkedin: z.string().trim().max(300).optional().default(""),
    instagram: z.string().trim().max(300).optional().default(""),
    twitter: z.string().trim().max(300).optional().default(""),
    facebook: z.string().trim().max(300).optional().default(""),
    youtube: z.string().trim().max(300).optional().default(""),
    github: z.string().trim().max(300).optional().default(""),
  }),
});

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
