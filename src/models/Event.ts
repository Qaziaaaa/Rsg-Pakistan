import mongoose, { Schema, Model } from "mongoose";

export interface IEvent {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  description: string;
  coverImage: {
    url: string;
    publicId?: string;
  };
  category: "Webinar" | "Workshop" | "Seminar" | "Conference" | "Community Activity";
  date: Date;
  location: string;
  isOnline: boolean;
  registrationUrl?: string;
  galleryImages: Array<{
    url: string;
    publicId?: string;
  }>;
  status: "published" | "draft";
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, required: true },
    coverImage: {
      url: { type: String, required: true },
      publicId: { type: String, default: "" },
    },
    category: {
      type: String,
      enum: ["Webinar", "Workshop", "Seminar", "Conference", "Community Activity"],
      default: "Webinar",
    },
    date: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    isOnline: { type: Boolean, default: true },
    registrationUrl: { type: String, default: "" },
    galleryImages: [
      {
        url: { type: String, required: true },
        publicId: { type: String, default: "" },
      },
    ],
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
    },
  },
  { timestamps: true }
);

EventSchema.index({ status: 1, date: -1 });
EventSchema.index({ category: 1, status: 1 });

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);
