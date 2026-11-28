import mongoose, { Schema, Model } from "mongoose";

export interface IAnnouncement {
  _id: mongoose.Types.ObjectId;
  title: string;
  content: string;
  isPublished: boolean;
  createdAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

AnnouncementSchema.index({ isPublished: 1, createdAt: -1 });

export const Announcement: Model<IAnnouncement> =
  mongoose.models.Announcement ||
  mongoose.model<IAnnouncement>("Announcement", AnnouncementSchema);
