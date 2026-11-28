export interface MediaAsset {
  url: string;
  publicId?: string;
}

export type EventCategory =
  | "Webinar"
  | "Workshop"
  | "Seminar"
  | "Conference"
  | "Community Activity";

export type PublicationStatus = "published" | "draft";

export interface EventDTO {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: MediaAsset;
  category: EventCategory;
  date: string;
  location: string;
  isOnline: boolean;
  registrationUrl?: string;
  galleryImages: MediaAsset[];
  status: PublicationStatus;
  createdAt: string;
  updatedAt: string;
}

export type BlogCategory =
  | "Bioinformatics"
  | "Genomics"
  | "Computational Biology"
  | "Community Stories"
  | "Tutorials"
  | "News";

export interface BlogDTO {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: MediaAsset;
  category: BlogCategory;
  author: string;
  status: PublicationStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type GalleryAlbum =
  | "Workshops"
  | "Webinars"
  | "Seminars"
  | "Conferences"
  | "Community Activities";

export interface GalleryImageDTO {
  _id: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  title: string;
  eventId?: string;
  eventTitle?: string;
  album: GalleryAlbum;
  createdAt: string;
}

export interface AnnouncementDTO {
  _id: string;
  title: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
}

export interface ContactMessageDTO {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface SiteSettingsDTO {
  _id?: string;
  contactEmail: string;
  joinCommunityUrl: string;
  footerDescription: string;
  organizationTagline: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    facebook?: string;
    youtube?: string;
    github?: string;
  };
  updatedAt?: string;
}

export interface DashboardStats {
  totalEvents: number;
  upcomingEvents: number;
  publishedBlogs: number;
  galleryImages: number;
  unreadMessages: number;
}
