import mongoose, { Schema, Model } from "mongoose";

export interface ISiteSettings {
  _id: mongoose.Types.ObjectId;
  key: string;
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
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    contactEmail: {
      type: String,
      required: true,
      default: "contact@icbrsgpakistan.org",
    },
    joinCommunityUrl: {
      type: String,
      default: "/contact",
    },
    footerDescription: {
      type: String,
      default:
        "iCB Regional Student Group Pakistan is a student-focused bioinformatics community dedicated to learning, scientific engagement, and collaboration.",
    },
    organizationTagline: {
      type: String,
      default: "iCB REGIONAL STUDENT GROUP | PAKISTAN",
    },
    socialLinks: {
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
      facebook: { type: String, default: "" },
      youtube: { type: String, default: "" },
      github: { type: String, default: "" },
    },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
